#!/usr/bin/env node

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../../..");

const DEFAULT_EVENT_PATH =
	"/home/philipp/Desktop/dwca-monicet-v1.8.2/event.txt";
const DEFAULT_OCCURRENCE_PATH =
	"/home/philipp/Desktop/dwca-monicet-v1.8.2/occurrence.txt";
const DEFAULT_OUTPUT_PATH = path.join(
	projectRoot,
	"public/data/playground/monicet/monicet-map-data.json"
);

const BIN_SIZE_DEGREES = 0.2;

const MONTH_LABELS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

const COMMON_NAME_BY_SCIENTIFIC = {
	"Balaenoptera borealis": "Sei whale",
	"Balaenoptera physalus": "Fin whale",
	"Balaenoptera musculus": "Blue whale",
	"Caretta caretta": "Loggerhead sea turtle",
	"Delphinus delphis": "Common dolphin",
	"Globicephala macrorhynchus": "Short-finned pilot whale",
	"Grampus griseus": "Risso's dolphin",
	"Megaptera novaeangliae": "Humpback whale",
	"Mesoplodon mirus": "True's beaked whale",
	"Physeter macrocephalus": "Sperm whale",
	"Stenella coeruleoalba": "Striped dolphin",
	"Stenella frontalis": "Atlantic spotted dolphin",
	"Tursiops truncatus": "Common bottlenose dolphin",
	"Ziphius cavirostris": "Cuvier's beaked whale",
};

function parseTsv(filePath) {
	const raw = readFileSync(filePath, "utf8").trimEnd();
	const lines = raw.split(/\r?\n/);
	const headers = lines[0].split("\t");

	const rows = [];
	for (let i = 1; i < lines.length; i += 1) {
		if (!lines[i]) {
			continue;
		}
		const values = lines[i].split("\t");
		const row = {};
		for (let j = 0; j < headers.length; j += 1) {
			row[headers[j]] = values[j] ?? "";
		}
		rows.push(row);
	}

	return rows;
}

function parseEventDate(rawValue) {
	if (!rawValue) {
		return null;
	}
	const startValue = rawValue.split("/")[0];
	const date = new Date(startValue);
	if (Number.isNaN(date.getTime())) {
		return null;
	}
	return date;
}

function isSpeciesRank(scientificName) {
	if (!scientificName) {
		return false;
	}
	const parts = scientificName.trim().split(/\s+/);
	if (parts.length < 2) {
		return false;
	}
	return /^[A-Z][a-z-]+$/.test(parts[0]) && /^[a-z-]+$/.test(parts[1]);
}

function getCommonName(scientificName) {
	return COMMON_NAME_BY_SCIENTIFIC[scientificName] ?? scientificName;
}

function getCellGeometry(lat, lon, minLatGrid, minLonGrid, binSize) {
	const row = Math.floor((lat - minLatGrid) / binSize);
	const col = Math.floor((lon - minLonGrid) / binSize);
	const lat0 = minLatGrid + row * binSize;
	const lon0 = minLonGrid + col * binSize;
	const lat1 = lat0 + binSize;
	const lon1 = lon0 + binSize;
	const id = `${row}:${col}`;

	return {
		id,
		row,
		col,
		lat0,
		lon0,
		centerLat: lat0 + binSize / 2,
		centerLon: lon0 + binSize / 2,
		polygon: [
			[lon0, lat0],
			[lon1, lat0],
			[lon1, lat1],
			[lon0, lat1],
			[lon0, lat0],
		],
	};
}

function linearSlope(xs, ys) {
	if (!xs.length || xs.length !== ys.length) {
		return 0;
	}
	const n = xs.length;
	const sumX = xs.reduce((acc, v) => acc + v, 0);
	const sumY = ys.reduce((acc, v) => acc + v, 0);
	const sumXY = xs.reduce((acc, v, idx) => acc + v * ys[idx], 0);
	const sumXX = xs.reduce((acc, v) => acc + v * v, 0);
	const denominator = n * sumXX - sumX * sumX;
	if (denominator === 0) {
		return 0;
	}
	return (n * sumXY - sumX * sumY) / denominator;
}

function getSortedSpeciesEntries(speciesCountMap) {
	return [...speciesCountMap.entries()].sort((a, b) => b[1] - a[1]);
}

function toRate(encounters, cruises) {
	if (!cruises) {
		return null;
	}
	return encounters / cruises;
}

function sumByYears(record, years) {
	let total = 0;
	for (const year of years) {
		total += record[year] ?? 0;
	}
	return total;
}

function buildData(eventRows, occurrenceRows) {
	const sampleEvents = new Map();
	const cruisesByYear = new Map();
	const cruisesByMonth = new Map();

	let minLat = Number.POSITIVE_INFINITY;
	let maxLat = Number.NEGATIVE_INFINITY;
	let minLon = Number.POSITIVE_INFINITY;
	let maxLon = Number.NEGATIVE_INFINITY;
	let earliestDate = null;
	let latestDate = null;

	for (const row of eventRows) {
		const eventType = row.type;
		const eventDate = parseEventDate(row.eventDate);
		if (!eventDate) {
			continue;
		}
		const year = eventDate.getUTCFullYear();
		const month = eventDate.getUTCMonth() + 1;

		if (eventType === "cruise") {
			cruisesByYear.set(year, (cruisesByYear.get(year) ?? 0) + 1);
			const monthKey = `${year}-${String(month).padStart(2, "0")}`;
			cruisesByMonth.set(
				monthKey,
				(cruisesByMonth.get(monthKey) ?? 0) + 1
			);
			continue;
		}

		if (eventType !== "sample") {
			continue;
		}

		const lat = Number.parseFloat(row.decimalLatitude);
		const lon = Number.parseFloat(row.decimalLongitude);
		if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
			continue;
		}

		if (!earliestDate || eventDate < earliestDate) {
			earliestDate = eventDate;
		}
		if (!latestDate || eventDate > latestDate) {
			latestDate = eventDate;
		}

		minLat = Math.min(minLat, lat);
		maxLat = Math.max(maxLat, lat);
		minLon = Math.min(minLon, lon);
		maxLon = Math.max(maxLon, lon);

		sampleEvents.set(row.eventID, {
			eventID: row.eventID,
			parentEventID: row.parentEventID,
			lat,
			lon,
			date: eventDate,
			year,
			month,
		});
	}

	if (!sampleEvents.size) {
		throw new Error("No sample events found in event.txt");
	}

	const minLatGrid = Math.floor(minLat / BIN_SIZE_DEGREES) * BIN_SIZE_DEGREES;
	const minLonGrid = Math.floor(minLon / BIN_SIZE_DEGREES) * BIN_SIZE_DEGREES;

	const uniqueEncounterSpecies = new Set();
	const cells = new Map();
	const speciesStats = new Map();
	const monthlyStats = Array.from({ length: 12 }, () => ({
		encounters: 0,
		speciesCounts: new Map(),
	}));

	let excludedNonSpeciesRows = 0;
	let rowsWithoutEvent = 0;

	for (const row of occurrenceRows) {
		const event = sampleEvents.get(row.eventID);
		if (!event) {
			rowsWithoutEvent += 1;
			continue;
		}

		if (!isSpeciesRank(row.scientificName)) {
			excludedNonSpeciesRows += 1;
			continue;
		}

		const dedupeKey = `${row.eventID}::${row.scientificNameID}`;
		if (uniqueEncounterSpecies.has(dedupeKey)) {
			continue;
		}
		uniqueEncounterSpecies.add(dedupeKey);

		const cellGeometry = getCellGeometry(
			event.lat,
			event.lon,
			minLatGrid,
			minLonGrid,
			BIN_SIZE_DEGREES
		);

		if (!cells.has(cellGeometry.id)) {
			cells.set(cellGeometry.id, {
				...cellGeometry,
				encounterCount: 0,
				yearlyEncounters: {},
				monthlyEncounters: Array.from({ length: 12 }, () => 0),
				speciesCounts: {},
			});
		}

		const cell = cells.get(cellGeometry.id);
		cell.encounterCount += 1;
		cell.yearlyEncounters[event.year] =
			(cell.yearlyEncounters[event.year] ?? 0) + 1;
		cell.monthlyEncounters[event.month - 1] += 1;
		cell.speciesCounts[row.scientificNameID] =
			(cell.speciesCounts[row.scientificNameID] ?? 0) + 1;

		if (!speciesStats.has(row.scientificNameID)) {
			speciesStats.set(row.scientificNameID, {
				scientificNameID: row.scientificNameID,
				scientificName: row.scientificName,
				commonName: getCommonName(row.scientificName),
				totalEncounters: 0,
				yearlyEncounters: {},
				monthlyEncounters: Array.from({ length: 12 }, () => 0),
				cellCounts: {},
			});
		}

		const species = speciesStats.get(row.scientificNameID);
		species.totalEncounters += 1;
		species.yearlyEncounters[event.year] =
			(species.yearlyEncounters[event.year] ?? 0) + 1;
		species.monthlyEncounters[event.month - 1] += 1;
		species.cellCounts[cellGeometry.id] =
			(species.cellCounts[cellGeometry.id] ?? 0) + 1;

		monthlyStats[event.month - 1].encounters += 1;
		const monthSpeciesCount = monthlyStats[event.month - 1].speciesCounts;
		monthSpeciesCount.set(
			row.scientificNameID,
			(monthSpeciesCount.get(row.scientificNameID) ?? 0) + 1
		);
	}

	const years = [...cruisesByYear.keys()].sort((a, b) => a - b);
	const splitIndex = Math.floor(years.length / 2);
	const earlyYears = years.slice(0, splitIndex);
	const lateYears = years.slice(splitIndex);

	const monthlyCruiseTotals = Array.from({ length: 12 }, () => 0);
	for (const [yearMonth, count] of cruisesByMonth.entries()) {
		const month = Number.parseInt(yearMonth.split("-")[1], 10);
		monthlyCruiseTotals[month - 1] += count;
	}

	const speciesLookup = {};
	for (const value of speciesStats.values()) {
		speciesLookup[value.scientificNameID] = {
			scientificName: value.scientificName,
			commonName: value.commonName,
		};
	}

	const gridCells = [...cells.values()].map((cell) => {
		const yearlyRates = years.map((year) => {
			const encounters = cell.yearlyEncounters[year] ?? 0;
			const cruises = cruisesByYear.get(year) ?? 0;
			return toRate(encounters, cruises) ?? 0;
		});

		const earlyEncounters = sumByYears(cell.yearlyEncounters, earlyYears);
		const lateEncounters = sumByYears(cell.yearlyEncounters, lateYears);
		const earlyCruises = earlyYears.reduce(
			(acc, year) => acc + (cruisesByYear.get(year) ?? 0),
			0
		);
		const lateCruises = lateYears.reduce(
			(acc, year) => acc + (cruisesByYear.get(year) ?? 0),
			0
		);

		const earlyRate = toRate(earlyEncounters, earlyCruises);
		const lateRate = toRate(lateEncounters, lateCruises);
		const declinePct =
			earlyRate && earlyRate > 0 && lateRate !== null
				? ((lateRate - earlyRate) / earlyRate) * 100
				: null;

		const yearsWithEncounters = years.filter(
			(year) => (cell.yearlyEncounters[year] ?? 0) > 0
		).length;
		const confidenceScore =
			Math.min(1, cell.encounterCount / 80) *
			Math.min(1, yearsWithEncounters / 4);
		const isReliable =
			cell.encounterCount >= 24 && yearsWithEncounters >= 3;

		const topSpecies = getSortedSpeciesEntries(
			new Map(Object.entries(cell.speciesCounts))
		)
			.slice(0, 3)
			.map(([speciesId, count]) => ({
				speciesId,
				count,
				scientificName:
					speciesLookup[speciesId]?.scientificName ?? speciesId,
				commonName: speciesLookup[speciesId]?.commonName ?? speciesId,
			}));

		return {
			id: cell.id,
			row: cell.row,
			col: cell.col,
			lat0: cell.lat0,
			lon0: cell.lon0,
			centerLat: cell.centerLat,
			centerLon: cell.centerLon,
			polygon: cell.polygon,
			encounterCount: cell.encounterCount,
			yearlyEncounters: cell.yearlyEncounters,
			monthlyEncounters: cell.monthlyEncounters,
			speciesCounts: cell.speciesCounts,
			earlyRate,
			lateRate,
			declinePct,
			trendSlope: linearSlope(years, yearlyRates),
			yearsWithEncounters,
			confidenceScore,
			isReliable,
			topSpecies,
		};
	});

	const speciesSummaries = [...speciesStats.values()]
		.sort((a, b) => b.totalEncounters - a.totalEncounters)
		.map((species) => ({
			speciesId: species.scientificNameID,
			scientificName: species.scientificName,
			commonName: species.commonName,
			totalEncounters: species.totalEncounters,
			yearlyEncounters: species.yearlyEncounters,
			monthlyEncounters: species.monthlyEncounters,
			cellCounts: species.cellCounts,
		}));

	const monthlySummaries = monthlyStats.map((monthData, monthIndex) => {
		const cruises = monthlyCruiseTotals[monthIndex];
		const encounters = monthData.encounters;
		const rate = toRate(encounters, cruises);
		const topSpecies = getSortedSpeciesEntries(monthData.speciesCounts)
			.slice(0, 5)
			.map(([speciesId, count]) => ({
				speciesId,
				count,
				share: encounters ? count / encounters : 0,
				scientificName:
					speciesLookup[speciesId]?.scientificName ?? speciesId,
				commonName: speciesLookup[speciesId]?.commonName ?? speciesId,
			}));

		return {
			month: monthIndex + 1,
			label: MONTH_LABELS[monthIndex],
			encounters,
			cruises,
			rate,
			topSpecies,
		};
	});

	const bestMonth = monthlySummaries.reduce((best, current) => {
		if (current.rate === null) {
			return best;
		}
		if (!best || current.rate > best.rate) {
			return current;
		}
		return best;
	}, null);

	const output = {
		meta: {
			source: "MONICET Darwin Core Archive",
			generatedAt: new Date().toISOString(),
			binSizeDegrees: BIN_SIZE_DEGREES,
			totalSampleEvents: sampleEvents.size,
			totalCruiseEvents: eventRows.filter((row) => row.type === "cruise")
				.length,
			totalOccurrenceRows: occurrenceRows.length,
			totalUniqueSpeciesEncounters: uniqueEncounterSpecies.size,
			excludedNonSpeciesRows,
			rowsWithoutMatchingEvent: rowsWithoutEvent,
			years,
			dateRange: {
				start: earliestDate ? earliestDate.toISOString() : null,
				end: latestDate ? latestDate.toISOString() : null,
			},
			bestMonthOverall: bestMonth
				? {
						month: bestMonth.month,
						label: bestMonth.label,
						rate: bestMonth.rate,
					}
				: null,
			thresholds: {
				reliableCellMinEncounters: 24,
				reliableCellMinYears: 3,
			},
			caveats: [
				"Decline is computed as encounter-rate trend, not direct population decline.",
				"Rates are normalized by total cruises per year/month from MONICET event records.",
				"Only species-rank records are included for map insights.",
			],
		},
		bounds: {
			minLat,
			maxLat,
			minLon,
			maxLon,
			minLatGrid,
			minLonGrid,
		},
		speciesLookup,
		monthlySummaries,
		speciesSummaries,
		gridCells,
	};

	return output;
}

function main() {
	const eventPath = process.argv[2] || DEFAULT_EVENT_PATH;
	const occurrencePath = process.argv[3] || DEFAULT_OCCURRENCE_PATH;
	const outputPath = process.argv[4] || DEFAULT_OUTPUT_PATH;

	const eventRows = parseTsv(eventPath);
	const occurrenceRows = parseTsv(occurrencePath);
	const output = buildData(eventRows, occurrenceRows);

	mkdirSync(path.dirname(outputPath), { recursive: true });
	writeFileSync(outputPath, JSON.stringify(output, null, 2), "utf8");

	console.log(`Wrote ${output.gridCells.length} grid cells to ${outputPath}`);
	console.log(
		`Unique species encounters: ${output.meta.totalUniqueSpeciesEncounters} across ${output.meta.years.length} years`
	);
}

main();
