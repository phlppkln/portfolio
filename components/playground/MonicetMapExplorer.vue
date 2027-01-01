<template>
	<div class="monicet-explorer">
		<div class="toolbar">
			<div class="mode-switch" role="tablist" aria-label="Insight modes">
				<button
					v-for="option in modeOptions"
					:key="option.value"
					:class="['mode-btn', { active: mode === option.value }]"
					@click="mode = option.value"
				>
					{{ option.label }}
				</button>
			</div>

			<div class="controls-row">
				<div class="control" v-if="mode === 'species'">
					<label for="species-select">Species</label>
					<select id="species-select" v-model="selectedSpeciesId">
						<option
							v-for="species in speciesOptions"
							:key="species.id"
							:value="species.id"
						>
							{{ species.label }}
						</option>
					</select>
				</div>

				<div class="control" v-if="mode === 'seasonality'">
					<label for="month-select">Month</label>
					<select id="month-select" v-model.number="selectedMonth">
						<option
							v-for="month in monthOptions"
							:key="month.value"
							:value="month.value"
						>
							{{ month.label }}
						</option>
					</select>
				</div>

				<label class="checkbox" v-if="mode === 'decline'">
					<input type="checkbox" v-model="reliableOnly" />
					<span>Show only reliable cells</span>
				</label>
			</div>
		</div>

		<div v-if="loading" class="status">Preparing MONICET map...</div>
		<div v-else-if="error" class="status error">{{ error }}</div>

		<div v-else class="layout">
			<div class="map-shell">
				<div ref="mapContainer" class="map-container"></div>
				<div class="legend-shell">
					<div class="legend-title">{{ legendTitle }}</div>
					<div ref="legendContainer" class="legend-container"></div>
				</div>
				<div ref="tooltipRef" class="tooltip"></div>
			</div>

			<aside class="insight-panel">
				<h3>{{ panelTitle }}</h3>
				<p>{{ panelIntro }}</p>

				<div v-if="mode === 'decline'" class="insight-block">
					<div class="metric-row">
						<span>Reliable cells</span>
						<strong>{{ reliableCellCount }}</strong>
					</div>
					<div class="metric-row">
						<span>Median change</span>
						<strong>{{ medianDeclineLabel }}</strong>
					</div>

					<h4>Strongest declines</h4>
					<ul class="insight-list">
						<li v-for="cell in topDecliningCells" :key="cell.id">
							<div>{{ cell.label }}</div>
							<strong>{{ cell.change }}</strong>
						</li>
					</ul>
				</div>

				<div v-else-if="mode === 'species'" class="insight-block">
					<div class="metric-row">
						<span>Selected species</span>
						<strong>{{ selectedSpeciesLabel }}</strong>
					</div>
					<div class="metric-row">
						<span>Total encounters</span>
						<strong>{{ selectedSpeciesTotal }}</strong>
					</div>

					<h4>Hotspots</h4>
					<ul class="insight-list">
						<li
							v-for="hotspot in selectedSpeciesHotspots"
							:key="hotspot.id"
						>
							<div>{{ hotspot.label }}</div>
							<strong>{{ hotspot.count }} encounters</strong>
						</li>
					</ul>
				</div>

				<div v-else class="insight-block">
					<div class="metric-row">
						<span>Best month overall</span>
						<strong>{{ bestMonthLabel }}</strong>
					</div>
					<div class="metric-row">
						<span>Rate in selected month</span>
						<strong>{{ selectedMonthRateLabel }}</strong>
					</div>

					<h4>What to expect in {{ selectedMonthSummary?.label }}</h4>
					<ul class="insight-list">
						<li
							v-for="entry in selectedMonthSummary?.topSpecies ??
							[]"
							:key="entry.speciesId"
						>
							<div>{{ entry.commonName }}</div>
							<strong>{{ toPercent(entry.share) }}</strong>
						</li>
					</ul>
				</div>

				<div class="caveat">
					{{ mapData?.meta.caveats[0] }}
				</div>
			</aside>
		</div>
	</div>
</template>

<script setup lang="ts">
import * as d3 from "d3";
import {
	computed,
	nextTick,
	onBeforeUnmount,
	onMounted,
	ref,
	watch,
} from "vue";

import type {
	MonicetGridCell,
	MonicetInsightMode,
	MonicetMonthlySummary,
	MonicetSpeciesSummary,
} from "@/components/playground/types/monicetInterfaces";
import {
	useMonicetData,
	type BasemapFeature,
	type BasemapFeatureCollection,
} from "@/composables/useMonicetData";
import {
	CHART_DIVERGING_NEGATIVE,
	CHART_DIVERGING_NEUTRAL,
	CHART_DIVERGING_POSITIVE,
	CHART_SEQUENTIAL_TEAL,
} from "@/utils/chartTokens";

const { mapData, basemap, error, load } = useMonicetData();
const loading = ref(true);

const mode = ref<MonicetInsightMode>("decline");
const selectedSpeciesId = ref("");
const selectedMonth = ref(6);
const reliableOnly = ref(true);

const mapContainer = ref<HTMLElement | null>(null);
const legendContainer = ref<HTMLElement | null>(null);
const tooltipRef = ref<HTMLElement | null>(null);

const modeOptions = [
	{ value: "decline" as const, label: "Where Sightings Decline" },
	{ value: "species" as const, label: "Species By Location" },
	{ value: "seasonality" as const, label: "Best Time Of Year" },
];

const monthOptions = [
	{ value: 1, label: "January" },
	{ value: 2, label: "February" },
	{ value: 3, label: "March" },
	{ value: 4, label: "April" },
	{ value: 5, label: "May" },
	{ value: 6, label: "June" },
	{ value: 7, label: "July" },
	{ value: 8, label: "August" },
	{ value: 9, label: "September" },
	{ value: 10, label: "October" },
	{ value: 11, label: "November" },
	{ value: 12, label: "December" },
];

const speciesOptions = computed(() => {
	if (!mapData.value) {
		return [];
	}
	return mapData.value.speciesSummaries.map((species) => ({
		id: species.speciesId,
		label: `${species.commonName} (${species.scientificName})`,
	}));
});

const selectedSpeciesSummary = computed<MonicetSpeciesSummary | null>(() => {
	if (!mapData.value) {
		return null;
	}
	return (
		mapData.value.speciesSummaries.find(
			(species) => species.speciesId === selectedSpeciesId.value
		) ?? null
	);
});

const selectedMonthSummary = computed<MonicetMonthlySummary | null>(() => {
	if (!mapData.value) {
		return null;
	}
	return (
		mapData.value.monthlySummaries.find(
			(month) => month.month === selectedMonth.value
		) ?? null
	);
});

const cellLookup = computed(() => {
	const lookup = new Map<string, MonicetGridCell>();
	for (const cell of mapData.value?.gridCells ?? []) {
		lookup.set(cell.id, cell);
	}
	return lookup;
});

const reliableCellCount = computed(() => {
	return (
		mapData.value?.gridCells.filter((cell) => cell.isReliable).length ?? 0
	);
});

// Median, not mean: a cell with almost no early sightings can change by
// thousands of percent and would drag the mean along with it.
const medianDeclineLabel = computed(() => {
	const cells =
		mapData.value?.gridCells.filter(
			(cell) => cell.isReliable && cell.declinePct !== null
		) ?? [];
	if (!cells.length) {
		return "n/a";
	}
	return formatSignedPercent(
		d3.median(cells, (cell) => cell.declinePct ?? 0) ?? null
	);
});

const topDecliningCells = computed(() => {
	const cells = mapData.value?.gridCells ?? [];
	return cells
		.filter((cell) => cell.isReliable && cell.declinePct !== null)
		.sort((a, b) => (a.declinePct ?? 0) - (b.declinePct ?? 0))
		.slice(0, 6)
		.map((cell) => ({
			id: cell.id,
			label: formatCellLabel(cell),
			change: formatSignedPercent(cell.declinePct),
		}));
});

const selectedSpeciesLabel = computed(() => {
	if (!selectedSpeciesSummary.value) {
		return "n/a";
	}
	return selectedSpeciesSummary.value.commonName;
});

const selectedSpeciesTotal = computed(() => {
	if (!selectedSpeciesSummary.value) {
		return "0";
	}
	return selectedSpeciesSummary.value.totalEncounters.toLocaleString();
});

const selectedSpeciesHotspots = computed(() => {
	if (!selectedSpeciesSummary.value) {
		return [];
	}
	return Object.entries(selectedSpeciesSummary.value.cellCounts)
		.sort((a, b) => b[1] - a[1])
		.slice(0, 6)
		.map(([cellId, count]) => {
			const cell = cellLookup.value.get(cellId);
			return {
				id: cellId,
				label: cell ? formatCellLabel(cell) : cellId,
				count,
			};
		});
});

const bestMonthLabel = computed(() => {
	const best = mapData.value?.meta.bestMonthOverall;
	if (!best) {
		return "n/a";
	}
	return `${best.label} (${formatRate(best.rate)})`;
});

const selectedMonthRateLabel = computed(() => {
	return formatRate(selectedMonthSummary.value?.rate ?? null);
});

const panelTitle = computed(() => {
	if (mode.value === "decline") {
		return "Decline Insight";
	}
	if (mode.value === "species") {
		return "Species Distribution Insight";
	}
	return "Seasonality Insight";
});

const panelIntro = computed(() => {
	if (mode.value === "decline") {
		return "Cells are colored by change in encounter rate between early and late years. Negative values suggest fewer sightings per cruise in recent years.";
	}
	if (mode.value === "species") {
		return "Select a species to reveal where encounters concentrate. Darker cells indicate areas where this species appears more frequently.";
	}
	return "Select a month to explore where encounters concentrate and which species dominate sightings during that period.";
});

const legendTitle = computed(() => {
	if (mode.value === "decline") {
		return "Encounter-rate change (%)";
	}
	if (mode.value === "species") {
		return "Encounters in selected species";
	}
	return "Encounters in selected month";
});

function toPercent(value = 0) {
	return `${(value * 100).toFixed(1)}%`;
}

function formatRate(value: number | null) {
	if (value === null || Number.isNaN(value)) {
		return "n/a";
	}
	return `${value.toFixed(2)} encounters/cruise`;
}

function formatSignedPercent(value: number | null) {
	if (value === null || Number.isNaN(value)) {
		return "n/a";
	}
	return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function formatCellLabel(cell: MonicetGridCell) {
	const lat = `${cell.centerLat.toFixed(2)}N`;
	const lon = `${Math.abs(cell.centerLon).toFixed(2)}W`;
	return `${lat}, ${lon}`;
}

function hideTooltip() {
	if (!tooltipRef.value) {
		return;
	}
	tooltipRef.value.style.opacity = "0";
}

function showTooltip(
	event: MouseEvent,
	cell: MonicetGridCell,
	value: number | null
) {
	if (!tooltipRef.value || !mapContainer.value || !mapData.value) {
		return;
	}

	const tooltip = tooltipRef.value;
	const bounds = mapContainer.value.getBoundingClientRect();
	const left = event.clientX - bounds.left + 14;
	const top = event.clientY - bounds.top + 14;

	let valueLabel = "";
	if (mode.value === "decline") {
		valueLabel = `Change: ${formatSignedPercent(value)}`;
	} else if (mode.value === "species") {
		valueLabel = `Encounters: ${(value ?? 0).toLocaleString()}`;
	} else {
		valueLabel = `${selectedMonthSummary.value?.label ?? "Month"}: ${(value ?? 0).toLocaleString()} encounters`;
	}

	const topSpecies = cell.topSpecies
		.map((entry) => `${entry.commonName} (${entry.count})`)
		.slice(0, 2)
		.join(" | ");

	tooltip.innerHTML = `
		<div class="tip-title">${formatCellLabel(cell)}</div>
		<div class="tip-line">${valueLabel}</div>
		<div class="tip-line">Total encounters: ${cell.encounterCount.toLocaleString()}</div>
		<div class="tip-line">Top species: ${topSpecies || "n/a"}</div>
	`;
	tooltip.style.transform = `translate(${left}px, ${top}px)`;
	tooltip.style.opacity = "1";
}

function renderLegend(
	colorForT: (t: number) => string,
	labels: { left: string; center: string; right: string }
) {
	if (!legendContainer.value) {
		return;
	}

	d3.select(legendContainer.value).selectAll("*").remove();

	const width = 260;
	const height = 52;
	const gradientId = `legend-${mode.value}`;

	const svg = d3
		.select(legendContainer.value)
		.append("svg")
		.attr("viewBox", `0 0 ${width} ${height}`)
		.attr("preserveAspectRatio", "xMinYMin meet")
		.style("width", "100%");

	const defs = svg.append("defs");
	const gradient = defs
		.append("linearGradient")
		.attr("id", gradientId)
		.attr("x1", "0%")
		.attr("x2", "100%")
		.attr("y1", "0%")
		.attr("y2", "0%");

	for (let i = 0; i <= 100; i += 4) {
		const t = i / 100;
		gradient
			.append("stop")
			.attr("offset", `${i}%`)
			.attr("stop-color", colorForT(t));
	}

	svg.append("rect")
		.attr("x", 8)
		.attr("y", 8)
		.attr("width", width - 16)
		.attr("height", 14)
		.attr("rx", 4)
		.attr("fill", `url(#${gradientId})`)
		.attr("stroke", "#d5d5d5")
		.attr("stroke-width", 0.6);

	svg.append("text")
		.attr("x", 8)
		.attr("y", 40)
		.attr("class", "legend-label")
		.text(labels.left);

	svg.append("text")
		.attr("x", width / 2)
		.attr("y", 40)
		.attr("class", "legend-label")
		.attr("text-anchor", "middle")
		.text(labels.center);

	svg.append("text")
		.attr("x", width - 8)
		.attr("y", 40)
		.attr("class", "legend-label")
		.attr("text-anchor", "end")
		.text(labels.right);
}

function renderMap() {
	if (!mapContainer.value || !mapData.value || !basemap.value) {
		return;
	}

	const rewindRing = (ring: [number, number][]) =>
		[...ring].reverse() as [number, number][];
	const rewindPolygon = (coordinates: [number, number][][]) =>
		coordinates.map((ring) => rewindRing(ring));
	const rewindFeature = (feature: BasemapFeature) => {
		if (feature.geometry.type !== "Polygon") {
			return feature;
		}
		return {
			...feature,
			geometry: {
				...feature.geometry,
				coordinates: rewindPolygon(
					feature.geometry.coordinates as [number, number][][]
				),
			},
		} as BasemapFeature;
	};
	const rewoundBasemap: BasemapFeatureCollection = {
		...basemap.value,
		features: basemap.value.features.map((feature) =>
			rewindFeature(feature)
		),
	};

	hideTooltip();
	d3.select(mapContainer.value).selectAll("*").remove();

	const width = mapContainer.value.clientWidth || 960;
	const height = Math.max(420, Math.round(width * 0.62));

	const svg = d3
		.select(mapContainer.value)
		.append("svg")
		.attr("viewBox", `0 0 ${width} ${height}`)
		.style("width", "100%")
		.style("height", "auto");

	svg.append("rect")
		.attr("x", 0)
		.attr("y", 0)
		.attr("width", width)
		.attr("height", height)
		.attr("fill", "#f8f3ea");

	const projection = d3.geoMercator();
	const geoPath = d3.geoPath(projection);
	projection.fitExtent(
		[
			[24, 24],
			[width - 24, height - 24],
		],
		rewoundBasemap as unknown as d3.GeoPermissibleObjects
	);

	const graticule = d3.geoGraticule().step([0.5, 0.5]);
	svg.append("path")
		.datum(graticule())
		.attr("d", geoPath as never)
		.attr("fill", "none")
		.attr("stroke", "#d7dfd0")
		.attr("stroke-width", 0.7)
		.attr("opacity", 0.8);

	const envelopeFeatures = rewoundBasemap.features.filter(
		(feature) => feature.properties.kind === "envelope"
	);
	const islandFeatures = rewoundBasemap.features.filter(
		(feature) => feature.properties.kind === "island"
	);

	svg.append("g")
		.selectAll("path")
		.data(envelopeFeatures)
		.join("path")
		.attr(
			"d",
			(feature) =>
				geoPath(feature as unknown as d3.GeoPermissibleObjects) ?? ""
		)
		.attr("fill", "#eef4e9")
		.attr("stroke", "#c7d5c0")
		.attr("stroke-width", 1);

	svg.append("g")
		.selectAll("path")
		.data(islandFeatures)
		.join("path")
		.attr(
			"d",
			(feature) =>
				geoPath(feature as unknown as d3.GeoPermissibleObjects) ?? ""
		)
		.attr("fill", "#d3be9b")
		.attr("stroke", "#a4895d")
		.attr("stroke-width", 0.9);

	// When "emphasise reliable" is on, hide unreliable cells entirely.
	// When off, include all cells — unreliable ones are rendered with
	// reduced opacity and a dashed stroke so the uncertainty is visible.
	const cells = mapData.value.gridCells.filter((cell) => {
		if (mode.value !== "decline") return true;
		if (reliableOnly.value) return cell.isReliable;
		return true;
	});

	let valueAccessor: (cell: MonicetGridCell) => number | null = () => 0;
	let colorForValue: (
		value: number | null,
		cell: MonicetGridCell
	) => string = () => "#e8eef2";

	if (mode.value === "decline") {
		valueAccessor = (cell) => cell.declinePct;
		// Fixed at ±100% (the largest possible decline) and clamped. Scaling
		// to the data's maximum let a few cells with near-zero early rates
		// stretch the domain to ±12809% and turned every decline gray.
		const maxAbs = 100;
		// RdYlGn (red -> yellow -> green) fails colorblind CVD separation
		// (deutan ΔE 4.0, below even the 6-floor) and puts a hue — yellow —
		// at the midpoint instead of neutral gray. This pair is brand red vs.
		// a re-stepped brand teal through a neutral gray midpoint; see
		// utils/chartTokens.ts for the validated ΔE numbers.
		const colorScale = d3
			.scaleDiverging(
				d3.piecewise(d3.interpolateRgb, [
					CHART_DIVERGING_NEGATIVE,
					CHART_DIVERGING_NEUTRAL,
					CHART_DIVERGING_POSITIVE,
				])
			)
			.domain([-maxAbs, 0, maxAbs])
			.clamp(true);

		colorForValue = (value) => {
			if (value === null) return CHART_DIVERGING_NEUTRAL;
			return colorScale(value);
		};

		renderLegend((t) => colorScale(-maxAbs + t * maxAbs * 2), {
			left: `-${maxAbs}%`,
			center: "0%",
			right: `≥ +${maxAbs}%`,
		});
	} else if (mode.value === "species") {
		valueAccessor = (cell) =>
			cell.speciesCounts[selectedSpeciesId.value] ?? 0;
		const values = cells.map(
			(cell) => cell.speciesCounts[selectedSpeciesId.value] ?? 0
		);
		const maxValue = Math.max(1, d3.max(values) ?? 1);
		const colorScale = d3
			.scaleSequential(d3.interpolateRgb(...CHART_SEQUENTIAL_TEAL))
			.domain([0, maxValue]);

		colorForValue = (value) => {
			if (value === null || value <= 0) {
				return "#ecf0f2";
			}
			return colorScale(value);
		};

		renderLegend((t) => colorScale(t * maxValue), {
			left: "0",
			center: `${Math.round(maxValue / 2)}`,
			right: `${maxValue}`,
		});
	} else {
		valueAccessor = (cell) =>
			cell.monthlyEncounters[selectedMonth.value - 1] ?? 0;
		const values = cells.map(
			(cell) => cell.monthlyEncounters[selectedMonth.value - 1] ?? 0
		);
		const maxValue = Math.max(1, d3.max(values) ?? 1);
		const colorScale = d3
			.scaleSequential(d3.interpolateRgb(...CHART_SEQUENTIAL_TEAL))
			.domain([0, maxValue]);

		colorForValue = (value) => {
			if (value === null || value <= 0) {
				return "#ecf0f2";
			}
			return colorScale(value);
		};

		renderLegend((t) => colorScale(t * maxValue), {
			left: "0",
			center: `${Math.round(maxValue / 2)}`,
			right: `${maxValue}`,
		});
	}

	svg.append("g")
		.selectAll("path")
		.data(cells)
		.join("path")
		.attr("d", (cell) => {
			const feature = {
				type: "Feature",
				geometry: {
					type: "Polygon",
					coordinates: [
						rewindRing(cell.polygon as [number, number][]),
					],
				},
			};
			return (
				geoPath(feature as unknown as d3.GeoPermissibleObjects) ?? ""
			);
		})
		.attr("fill", (cell) => colorForValue(valueAccessor(cell), cell))
		.attr("stroke", (cell) =>
			mode.value === "decline" && !reliableOnly.value && !cell.isReliable
				? "#bbb"
				: "#ffffff"
		)
		.attr("stroke-width", 0.8)
		.attr("stroke-dasharray", (cell) =>
			mode.value === "decline" && !reliableOnly.value && !cell.isReliable
				? "3,2"
				: null
		)
		.attr("opacity", (cell) =>
			mode.value === "decline" && !reliableOnly.value && !cell.isReliable
				? 0.28
				: 0.92
		)
		.on("mousemove", (event: MouseEvent, cell) => {
			showTooltip(event, cell, valueAccessor(cell));
		})
		.on("mouseleave", hideTooltip);

	svg.append("g")
		.selectAll("text")
		.data(islandFeatures)
		.join("text")
		.attr("x", (feature) => {
			const centroid = geoPath.centroid(
				feature as unknown as d3.GeoPermissibleObjects
			);
			return centroid[0];
		})
		.attr("y", (feature) => {
			const centroid = geoPath.centroid(
				feature as unknown as d3.GeoPermissibleObjects
			);
			return centroid[1];
		})
		.attr("font-size", 10)
		.attr("font-family", "'Space Grotesk', sans-serif")
		.attr("fill", "#645742")
		.attr("text-anchor", "middle")
		.attr("pointer-events", "none")
		.text((feature) => feature.properties.name ?? "");
}

onMounted(async () => {
	await load();
	loading.value = false;

	if (mapData.value) {
		selectedSpeciesId.value =
			mapData.value.speciesSummaries[0]?.speciesId ?? "";
		selectedMonth.value = mapData.value.meta.bestMonthOverall?.month ?? 6;
		await nextTick();
		renderMap();
		window.addEventListener("resize", renderMap, { passive: true });
	}
});

onBeforeUnmount(() => {
	window.removeEventListener("resize", renderMap);
});

watch([mode, selectedSpeciesId, selectedMonth, reliableOnly], () => {
	if (loading.value) {
		return;
	}
	renderMap();
});
</script>

<style scoped lang="scss">
.monicet-explorer {
	position: relative;
	padding: 1.2rem;
	border: 1px solid rgba($primary, 0.22);
	background:
		radial-gradient(
			circle at 15% 10%,
			rgba($secondary, 0.12),
			transparent 36%
		),
		radial-gradient(
			circle at 90% 0%,
			rgba($primary, 0.18),
			transparent 32%
		),
		linear-gradient(150deg, #f9f5ee, #f2f7f4 55%, #f8f3e8);
	border-radius: 12px;
}

.toolbar {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
	margin-bottom: 1rem;
}

.mode-switch {
	display: flex;
	flex-wrap: wrap;
	gap: 0.55rem;
}

.mode-btn {
	border: 1px solid rgba($primary, 0.35);
	background: rgba($surface, 0.92);
	color: $text-primary;
	font-family: "Space Grotesk", sans-serif;
	font-size: 0.85rem;
	padding: 0.4rem 0.75rem;
	border-radius: 999px;
	cursor: pointer;
	transition: all 0.2s ease;

	&:hover {
		border-color: $primary;
		transform: translateY(-1px);
	}

	&.active {
		background: $primary;
		border-color: $primary;
		color: $text-on-primary;
	}
}

.controls-row {
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
	align-items: center;
}

.control {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	label {
		font-size: 0.84rem;
		font-weight: 600;
		color: $text-primary;
	}

	select {
		padding: 0.35rem 0.5rem;
		border-radius: 6px;
		border: 1px solid $border;
		font-size: 0.84rem;
		min-width: 220px;
		background-color: $surface;
	}
}

.checkbox {
	display: flex;
	align-items: center;
	gap: 0.4rem;
	font-size: 0.84rem;
	color: $text-primary;

	input {
		accent-color: $primary;
	}
}

.status {
	padding: 2rem 0.5rem;
	font-size: 0.95rem;
	color: $text-secondary;

	&.error {
		color: $secondary;
	}
}

.layout {
	display: grid;
	grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
	gap: 1rem;
}

.map-shell {
	position: relative;
	border-radius: 10px;
	overflow: hidden;
	border: 1px solid rgba($primary, 0.2);
	background: rgba($surface, 0.7);
}

.map-container {
	min-height: 420px;
}

.legend-shell {
	padding: 0.5rem 0.75rem 0.65rem;
	border-top: 1px solid rgba($primary, 0.16);
	background: rgba($surface, 0.92);
}

.legend-title {
	font-size: 0.78rem;
	font-weight: 700;
	letter-spacing: 0.02em;
	color: $text-primary;
	margin-bottom: 0.2rem;
}

:deep(.legend-label) {
	font-size: 10px;
	font-family: "Space Grotesk", sans-serif;
	fill: $text-secondary;
}

.tooltip {
	position: absolute;
	left: 0;
	top: 0;
	pointer-events: none;
	opacity: 0;
	padding: 0.55rem 0.65rem;
	border-radius: 8px;
	background: rgba(26, 26, 26, 0.92);
	color: #fff;
	font-size: 0.75rem;
	line-height: 1.35;
	transform: translate(-999px, -999px);
	transition: opacity 0.08s linear;
	box-shadow: 0 8px 18px rgba(0, 0, 0, 0.24);
	max-width: 280px;
}

:deep(.tip-title) {
	font-weight: 700;
	margin-bottom: 0.25rem;
}

.insight-panel {
	background: rgba($surface, 0.92);
	border: 1px solid rgba($primary, 0.2);
	border-radius: 10px;
	padding: 0.9rem;
	display: flex;
	flex-direction: column;
	gap: 0.7rem;

	h3 {
		font-size: 1.03rem;
		margin: 0;
		color: $primary;
	}

	p {
		margin: 0;
		font-size: 0.86rem;
		line-height: 1.45;
		color: $text-primary;
	}

	h4 {
		font-size: 0.85rem;
		margin: 0.25rem 0 0;
		color: $text-primary;
	}
}

.insight-block {
	display: flex;
	flex-direction: column;
	gap: 0.45rem;
}

.metric-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	font-size: 0.82rem;
	padding: 0.36rem 0.45rem;
	background: rgba($background-darker, 0.82);
	border-radius: 6px;
	border: 1px solid rgba($border, 0.85);

	strong {
		color: $primary;
	}
}

.insight-list {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: 0.4rem;

	li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem;
		padding: 0.4rem 0.5rem;
		border-radius: 6px;
		background: rgba($background-darker, 0.58);
		font-size: 0.8rem;

		strong {
			color: $secondary;
			font-size: 0.8rem;
			white-space: nowrap;
		}
	}
}

.caveat {
	margin-top: auto;
	font-size: 0.74rem;
	color: $text-secondary;
	padding-top: 0.55rem;
	border-top: 1px dashed rgba($border, 0.9);
}

@media (max-width: 1024px) {
	.layout {
		grid-template-columns: 1fr;
	}

	.map-container {
		min-height: 360px;
	}
}

@media (max-width: 680px) {
	.monicet-explorer {
		padding: 0.9rem;
	}

	.mode-btn {
		font-size: 0.78rem;
	}

	.control {
		width: 100%;

		select {
			min-width: 0;
			width: 100%;
		}
	}

	.map-container {
		min-height: 300px;
	}
}
</style>
