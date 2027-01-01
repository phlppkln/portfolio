<template>
	<div class="d3-explorer">
		<div class="toolbar">
			<div class="control">
				<label for="d3-species-select">Species</label>
				<select id="d3-species-select" v-model="selectedSpeciesId">
					<option
						v-for="opt in speciesOptions"
						:key="opt.id"
						:value="opt.id"
					>
						{{ opt.label }}
					</option>
				</select>
			</div>

			<div class="mode-switch" role="tablist" aria-label="Map mode">
				<button
					:class="['mode-btn', { active: !showDominance }]"
					@click="showDominance = false"
				>
					Distribution
				</button>
				<button
					:class="['mode-btn', { active: showDominance }]"
					@click="showDominance = true"
				>
					Dominance
				</button>
			</div>
		</div>

		<div v-if="loading" class="status">Preparing species map…</div>
		<div v-else-if="error" class="status error">{{ error }}</div>

		<div v-else class="layout">
			<div class="map-shell">
				<div ref="mapContainer" class="map-container"></div>
				<div class="legend-shell">
					<template v-if="showDominance">
						<div class="legend-title">Habitat role</div>
						<div class="dominance-legend">
							<span
								v-for="cat in dominanceCategories"
								:key="cat.label"
								class="swatch-item"
							>
								<span
									class="swatch"
									:style="{ background: cat.color }"
								></span>
								{{ cat.label }}
							</span>
						</div>
					</template>
					<template v-else>
						<div class="legend-title">
							Encounters (selected species)
						</div>
						<div
							ref="legendContainer"
							class="legend-container"
						></div>
					</template>
				</div>
				<div ref="tooltipRef" class="tooltip"></div>
			</div>

			<aside class="species-panel">
				<div v-if="selectedSpeciesSummary" class="panel-content">
					<div class="species-name">
						<strong>{{ selectedSpeciesSummary.commonName }}</strong>
						<em>{{ selectedSpeciesSummary.scientificName }}</em>
					</div>

					<div class="metric-row">
						<span>Total encounters</span>
						<strong>{{
							selectedSpeciesSummary.totalEncounters.toLocaleString()
						}}</strong>
					</div>
					<div class="metric-row">
						<span>Grid cells with sightings</span>
						<strong>{{ spatialCoverage }}</strong>
					</div>
					<div class="metric-row">
						<span>Best month</span>
						<strong>{{ bestMonthLabel }}</strong>
					</div>

					<div class="chart-section">
						<div class="chart-label">Year-by-year encounters</div>
						<div ref="sparklineContainer" class="sparkline"></div>
					</div>

					<div class="chart-section">
						<div class="chart-label">Monthly pattern</div>
						<div class="monthly-bars">
							<div
								v-for="(
									count, i
								) in selectedSpeciesSummary.monthlyEncounters"
								:key="i"
								class="month-col"
								:title="`${monthLabels[i]}: ${count.toLocaleString()}`"
							>
								<div
									class="month-bar"
									:style="{
										height: `${maxMonthly > 0 ? Math.max(2, (count / maxMonthly) * 52) : 2}px`,
									}"
								></div>
								<div class="month-tick">
									{{
										i % 3 === 0
											? (monthLabels[i] ?? "").slice(0, 1)
											: ""
									}}
								</div>
							</div>
						</div>
					</div>

					<div v-if="showDominance" class="dominance-note">
						<strong>Dominant</strong> = this species is the
						most-sighted in that cell. <strong>Notable</strong> =
						top-3 but not #1. <strong>Occasional</strong> = present
						but rare.
					</div>
				</div>

				<div class="caveat">
					Encounter counts are absolute, not normalized by cruise
					effort. Species presence in a cell reflects the full
					2009–2020 archive.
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

import type { MonicetGridCell } from "@/components/playground/types/monicetInterfaces";
import {
	useMonicetData,
	type BasemapFeature,
	type BasemapFeatureCollection,
} from "@/composables/useMonicetData";
import {
	CHART_ORDINAL_TEAL_RAMP,
	CHART_SEQUENTIAL_TEAL,
} from "@/utils/chartTokens";

const { mapData, basemap, error, load } = useMonicetData();
const loading = ref(true);

const selectedSpeciesId = ref("");
const showDominance = ref(false);

const mapContainer = ref<HTMLElement | null>(null);
const legendContainer = ref<HTMLElement | null>(null);
const sparklineContainer = ref<HTMLElement | null>(null);
const tooltipRef = ref<HTMLElement | null>(null);

const monthLabels = [
	"Jan", "Feb", "Mar", "Apr", "May", "Jun",
	"Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Ordinal magnitude bucket ("dominant" = most present), so it takes one
// hue stepped light -> dark rather than four unrelated categorical hues —
// see utils/chartTokens.ts for the validated ramp.
type DominanceCategory = "absent" | "occasional" | "notable" | "dominant";

const dominanceLabels: Record<DominanceCategory, string> = {
	absent: "Absent",
	occasional: "Occasional",
	notable: "Notable",
	dominant: "Dominant",
};

const dominanceColorMap: Record<DominanceCategory, string> = {
	absent: CHART_ORDINAL_TEAL_RAMP[0],
	occasional: CHART_ORDINAL_TEAL_RAMP[1],
	notable: CHART_ORDINAL_TEAL_RAMP[2],
	dominant: CHART_ORDINAL_TEAL_RAMP[3],
};

const dominanceCategories = (
	["dominant", "notable", "occasional", "absent"] as DominanceCategory[]
).map((cat) => ({ label: dominanceLabels[cat], color: dominanceColorMap[cat] }));

// ─── Computed ────────────────────────────────────────────────────────────────

const speciesOptions = computed(() => {
	if (!mapData.value) return [];
	return mapData.value.speciesSummaries.map((s) => ({
		id: s.speciesId,
		label: `${s.commonName} (${s.scientificName})`,
	}));
});

const selectedSpeciesSummary = computed(() => {
	if (!mapData.value || !selectedSpeciesId.value) return null;
	return (
		mapData.value.speciesSummaries.find(
			(s) => s.speciesId === selectedSpeciesId.value
		) ?? null
	);
});

const maxMonthly = computed(() => {
	const m = selectedSpeciesSummary.value?.monthlyEncounters ?? [];
	return Math.max(1, ...m);
});

const spatialCoverage = computed(() => {
	if (!selectedSpeciesSummary.value) return 0;
	return Object.keys(selectedSpeciesSummary.value.cellCounts).length;
});

const bestMonthLabel = computed(() => {
	const m = selectedSpeciesSummary.value?.monthlyEncounters;
	if (!m) return "n/a";
	const idx = m.indexOf(Math.max(...m));
	return monthLabels[idx] ?? "n/a";
});

// ─── Map helpers ─────────────────────────────────────────────────────────────

function rewindRing(ring: [number, number][]): [number, number][] {
	return [...ring].reverse() as [number, number][];
}

function rewindFeature(feature: BasemapFeature): BasemapFeature {
	if (feature.geometry.type !== "Polygon") return feature;
	return {
		...feature,
		geometry: {
			...feature.geometry,
			coordinates: (
				feature.geometry.coordinates as [number, number][][]
			).map((ring) => rewindRing(ring)),
		},
	} as BasemapFeature;
}

function getCellDominance(cell: MonicetGridCell): string {
	const spId = selectedSpeciesId.value;
	if (!cell.speciesCounts[spId] || cell.speciesCounts[spId] === 0) {
		return "absent";
	}
	if (cell.topSpecies[0]?.speciesId === spId) return "dominant";
	const isNotable = cell.topSpecies.some((t) => t.speciesId === spId);
	return isNotable ? "notable" : "occasional";
}

function dominanceColor(cat: string): string {
	return dominanceColorMap[cat as DominanceCategory] ?? dominanceColorMap.absent;
}

function hideTooltip() {
	if (tooltipRef.value) tooltipRef.value.style.opacity = "0";
}

function showTooltip(event: MouseEvent, cell: MonicetGridCell) {
	if (!tooltipRef.value || !mapContainer.value) return;
	const bounds = mapContainer.value.getBoundingClientRect();
	const left = event.clientX - bounds.left + 14;
	const top  = event.clientY - bounds.top  + 14;

	const spId   = selectedSpeciesId.value;
	const count  = cell.speciesCounts[spId] ?? 0;
	const lat    = `${cell.centerLat.toFixed(2)}N`;
	const lon    = `${Math.abs(cell.centerLon).toFixed(2)}W`;
	const cat    = getCellDominance(cell);
	const catLabel = cat.charAt(0).toUpperCase() + cat.slice(1);

	tooltipRef.value.innerHTML = `
		<div class="tip-title">${lat}, ${lon}</div>
		<div class="tip-line">${count.toLocaleString()} encounters</div>
		<div class="tip-line">${catLabel} presence</div>
	`;
	tooltipRef.value.style.transform = `translate(${left}px,${top}px)`;
	tooltipRef.value.style.opacity   = "1";
}

// ─── Render map ──────────────────────────────────────────────────────────────

function renderMap() {
	if (!mapContainer.value || !mapData.value || !basemap.value) return;

	hideTooltip();
	d3.select(mapContainer.value).selectAll("*").remove();

	const rewound: BasemapFeatureCollection = {
		...basemap.value,
		features: basemap.value.features.map(rewindFeature),
	};

	const width  = mapContainer.value.clientWidth || 720;
	const height = Math.max(380, Math.round(width * 0.68));

	const svg = d3
		.select(mapContainer.value)
		.append("svg")
		.attr("viewBox", `0 0 ${width} ${height}`)
		.style("width", "100%")
		.style("height", "auto");

	svg.append("rect")
		.attr("width", width).attr("height", height)
		.attr("fill", "#f3f7f4");

	const projection = d3.geoMercator();
	const geoPath    = d3.geoPath(projection);
	projection.fitExtent([[24, 24], [width - 24, height - 24]], rewound as unknown as d3.GeoPermissibleObjects);

	// Graticule
	const graticule = d3.geoGraticule().step([0.5, 0.5]);
	svg.append("path")
		.datum(graticule())
		.attr("d", geoPath as never)
		.attr("fill", "none")
		.attr("stroke", "#d7dfd0")
		.attr("stroke-width", 0.6)
		.attr("opacity", 0.7);

	const envelopeFeatures = rewound.features.filter((f) => f.properties.kind === "envelope");
	const islandFeatures   = rewound.features.filter((f) => f.properties.kind === "island");

	// Map group — receives zoom transform
	const mapGroup = svg.append("g");

	mapGroup.append("g")
		.selectAll("path")
		.data(envelopeFeatures)
		.join("path")
		.attr("d", (f) => geoPath(f as unknown as d3.GeoPermissibleObjects) ?? "")
		.attr("fill", "#eef4e9")
		.attr("stroke", "#c7d5c0")
		.attr("stroke-width", 1);

	mapGroup.append("g")
		.selectAll("path")
		.data(islandFeatures)
		.join("path")
		.attr("d", (f) => geoPath(f as unknown as d3.GeoPermissibleObjects) ?? "")
		.attr("fill", "#d3be9b")
		.attr("stroke", "#a4895d")
		.attr("stroke-width", 0.9);

	// Grid cells
	const cells = mapData.value.gridCells;
	const spId  = selectedSpeciesId.value;

	let fillFn: (cell: MonicetGridCell) => string;

	if (showDominance.value) {
		fillFn = (cell) => dominanceColor(getCellDominance(cell));
	} else {
		const counts   = cells.map((c) => c.speciesCounts[spId] ?? 0);
		const maxCount = Math.max(1, d3.max(counts) ?? 1);
		const colorScale = d3
			.scaleSequential(d3.interpolateRgb(...CHART_SEQUENTIAL_TEAL))
			.domain([0, maxCount]);
		fillFn = (cell) => {
			const v = cell.speciesCounts[spId] ?? 0;
			return v > 0 ? colorScale(v) : "#e8eef2";
		};
		// Legend
		if (legendContainer.value) {
			d3.select(legendContainer.value).selectAll("*").remove();
			const lw = 260; const lh = 52; const gid = "d3-sp-legend";
			const lsvg = d3.select(legendContainer.value).append("svg")
				.attr("viewBox", `0 0 ${lw} ${lh}`)
				.style("width", "100%");
			const defs = lsvg.append("defs");
			const grad = defs.append("linearGradient").attr("id", gid)
				.attr("x1", "0%").attr("x2", "100%");
			for (let i = 0; i <= 100; i += 4) {
				grad.append("stop").attr("offset", `${i}%`)
					.attr("stop-color", colorScale((i / 100) * maxCount));
			}
			lsvg.append("rect").attr("x", 8).attr("y", 8)
				.attr("width", lw - 16).attr("height", 14)
				.attr("rx", 4).attr("fill", `url(#${gid})`)
				.attr("stroke", "#d5d5d5").attr("stroke-width", 0.6);
			lsvg.append("text").attr("x", 8).attr("y", 40).attr("class", "legend-label").text("0");
			lsvg.append("text").attr("x", lw - 8).attr("y", 40)
				.attr("class", "legend-label").attr("text-anchor", "end")
				.text(`${maxCount}`);
		}
	}

	mapGroup.append("g")
		.selectAll("path")
		.data(cells)
		.join("path")
		.attr("d", (cell) => {
			const f = { type: "Feature", geometry: { type: "Polygon", coordinates: [rewindRing(cell.polygon as [number, number][])] } };
			return geoPath(f as unknown as d3.GeoPermissibleObjects) ?? "";
		})
		.attr("fill", fillFn)
		.attr("stroke", "#fff")
		.attr("stroke-width", 0.7)
		.attr("opacity", 0.9)
		.on("mousemove", (event: MouseEvent, cell) => showTooltip(event, cell))
		.on("mouseleave", hideTooltip);

	// Island labels
	mapGroup.append("g")
		.selectAll("text")
		.data(islandFeatures)
		.join("text")
		.attr("x", (f) => geoPath.centroid(f as unknown as d3.GeoPermissibleObjects)[0])
		.attr("y", (f) => geoPath.centroid(f as unknown as d3.GeoPermissibleObjects)[1])
		.attr("font-size", 10)
		.attr("font-family", "'Space Grotesk', sans-serif")
		.attr("fill", "#645742")
		.attr("text-anchor", "middle")
		.attr("pointer-events", "none")
		.text((f) => f.properties.name ?? "");

	// Zoom
	const zoom = d3.zoom<SVGSVGElement, unknown>()
		.scaleExtent([1, 6])
		.translateExtent([[0, 0], [width, height]])
		.on("zoom", (event) => {
			mapGroup.attr("transform", event.transform);
		});

	(svg as d3.Selection<SVGSVGElement, unknown, null, undefined>).call(zoom);
}

// ─── Render sparkline ─────────────────────────────────────────────────────────

function renderSparkline() {
	if (!sparklineContainer.value || !selectedSpeciesSummary.value || !mapData.value) return;
	d3.select(sparklineContainer.value).selectAll("*").remove();

	const years  = mapData.value.meta.years;
	const data   = years.map((y) => ({
		year:  y,
		count: selectedSpeciesSummary.value!.yearlyEncounters[String(y)] ?? 0,
	}));

	const w  = sparklineContainer.value.clientWidth || 240;
	const h  = 68;
	const ml = 28; const mr = 6; const mt = 6; const mb = 16;

	const firstYear = years[0] ?? 2009;
	const lastYear  = years[years.length - 1] ?? 2020;
	const xScale = d3.scaleLinear()
		.domain([firstYear, lastYear])
		.range([ml, w - mr]);
	const yMax   = Math.max(1, d3.max(data, (d) => d.count) ?? 1);
	const yScale = d3.scaleLinear().domain([0, yMax * 1.1]).range([h - mb, mt]);

	const svg = d3.select(sparklineContainer.value).append("svg")
		.attr("viewBox", `0 0 ${w} ${h}`)
		.style("width", "100%").style("overflow", "visible");

	// Area fill
	const area = d3.area<{ year: number; count: number }>()
		.x((d) => xScale(d.year))
		.y0(yScale(0))
		.y1((d) => yScale(d.count))
		.curve(d3.curveMonotoneX);

	svg.append("path").datum(data)
		.attr("d", area)
		.attr("fill", "rgba(10,107,100,0.12)");

	// Line
	const line = d3.line<{ year: number; count: number }>()
		.x((d) => xScale(d.year))
		.y((d) => yScale(d.count))
		.curve(d3.curveMonotoneX);

	svg.append("path").datum(data)
		.attr("d", line)
		.attr("fill", "none")
		.attr("stroke", "#0a6b64")
		.attr("stroke-width", 1.6);

	// Dots
	svg.selectAll("circle").data(data).join("circle")
		.attr("cx", (d) => xScale(d.year))
		.attr("cy", (d) => yScale(d.count))
		.attr("r", 2.5)
		.attr("fill", "#0a6b64");

	// Y axis (just max label)
	svg.append("text")
		.attr("x", ml - 3).attr("y", mt + 4)
		.attr("text-anchor", "end")
		.attr("font-size", 8)
		.attr("fill", "#6b6b6b")
		.text(yMax.toLocaleString());

	svg.append("text")
		.attr("x", ml - 3).attr("y", h - mb)
		.attr("text-anchor", "end")
		.attr("font-size", 8)
		.attr("fill", "#6b6b6b")
		.text("0");

	// X axis year labels
	svg.append("text")
		.attr("x", xScale(firstYear)).attr("y", h)
		.attr("font-size", 8).attr("fill", "#6b6b6b")
		.text(String(firstYear));
	svg.append("text")
		.attr("x", xScale(lastYear)).attr("y", h)
		.attr("text-anchor", "end")
		.attr("font-size", 8).attr("fill", "#6b6b6b")
		.text(String(lastYear));
}

// ─── Lifecycle ───────────────────────────────────────────────────────────────

onMounted(async () => {
	await load();
	loading.value = false;
	if (mapData.value) {
		selectedSpeciesId.value = mapData.value.speciesSummaries[0]?.speciesId ?? "";
		await nextTick();
		renderMap();
		renderSparkline();
		window.addEventListener("resize", handleResize, { passive: true });
	}
});

onBeforeUnmount(() => {
	window.removeEventListener("resize", handleResize);
});

function handleResize() {
	renderMap();
	renderSparkline();
}

watch(selectedSpeciesId, async () => {
	if (loading.value) return;
	renderMap();
	await nextTick();
	renderSparkline();
});

// After the DOM update: the legend container is behind a v-if on this ref.
watch(
	showDominance,
	() => {
		if (loading.value) return;
		renderMap();
	},
	{ flush: "post" }
);
</script>

<style scoped lang="scss">
.d3-explorer {
	position: relative;
	padding: 1.2rem;
	border: 1px solid rgba($primary, 0.22);
	background:
		radial-gradient(
			circle at 80% 10%,
			rgba($primary, 0.1),
			transparent 36%
		),
		linear-gradient(150deg, #f3f8f5, #f8f4ee);
	border-radius: 12px;
}

.toolbar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1rem;
}

.mode-switch {
	display: flex;
	gap: 0.4rem;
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
	transition: all 0.18s ease;

	&:hover {
		border-color: $primary;
	}

	&.active {
		background: $primary;
		border-color: $primary;
		color: $text-on-primary;
	}
}

.control {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	label {
		font-size: 0.84rem;
		font-weight: 600;
		color: $text-primary;
		white-space: nowrap;
	}

	select {
		padding: 0.35rem 0.5rem;
		border-radius: 6px;
		border: 1px solid $border;
		font-size: 0.84rem;
		min-width: 200px;
		max-width: 320px;
		background-color: $surface;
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
	grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr);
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
	min-height: 380px;
}

.legend-shell {
	padding: 0.5rem 0.75rem 0.6rem;
	border-top: 1px solid rgba($primary, 0.16);
	background: rgba($surface, 0.92);
}

.legend-title {
	font-size: 0.78rem;
	font-weight: 700;
	letter-spacing: 0.02em;
	color: $text-primary;
	margin-bottom: 0.25rem;
}

.dominance-legend {
	display: flex;
	flex-wrap: wrap;
	gap: 0.6rem;
}

.swatch-item {
	display: flex;
	align-items: center;
	gap: 0.3rem;
	font-size: 0.76rem;
	color: $text-primary;
}

.swatch {
	width: 12px;
	height: 12px;
	border-radius: 2px;
	display: inline-block;
	border: 1px solid rgba(0, 0, 0, 0.12);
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
	max-width: 220px;
}

:deep(.tip-title) {
	font-weight: 700;
	margin-bottom: 0.2rem;
}

// ─── Species panel ────────────────────────────────────────────────────────────

.species-panel {
	background: rgba($surface, 0.92);
	border: 1px solid rgba($primary, 0.2);
	border-radius: 10px;
	padding: 0.9rem;
	display: flex;
	flex-direction: column;
	gap: 0.65rem;
	min-height: 380px;
}

.panel-content {
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
	flex: 1;
}

.species-name {
	display: flex;
	flex-direction: column;
	gap: 0.1rem;
	border-bottom: 1px solid rgba($border, 0.9);
	padding-bottom: 0.5rem;

	strong {
		font-size: 1rem;
		color: $primary;
	}

	em {
		font-size: 0.78rem;
		color: $text-secondary;
	}
}

.metric-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	font-size: 0.82rem;
	padding: 0.3rem 0.4rem;
	background: rgba($background-darker, 0.7);
	border-radius: 6px;
	border: 1px solid rgba($border, 0.8);

	strong {
		color: $primary;
	}
}

.chart-section {
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}

.chart-label {
	font-size: 0.78rem;
	font-weight: 600;
	color: $text-secondary;
}

.sparkline {
	width: 100%;
	min-height: 68px;
}

.monthly-bars {
	display: flex;
	align-items: flex-end;
	gap: 2px;
	height: 68px;
	padding-bottom: 16px;
}

.month-col {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;
	height: 100%;
}

.month-bar {
	width: 100%;
	background: rgba($primary, 0.55);
	border-radius: 2px 2px 0 0;
	min-height: 2px;
	transition: height 0.2s ease;
}

.month-tick {
	font-size: 7px;
	color: $text-secondary;
	margin-top: 2px;
	line-height: 1;
}

.dominance-note {
	font-size: 0.76rem;
	color: $text-secondary;
	line-height: 1.45;
	background: rgba($background-darker, 0.5);
	border-radius: 6px;
	padding: 0.4rem 0.5rem;

	strong {
		color: $text-primary;
	}
}

.caveat {
	margin-top: auto;
	font-size: 0.74rem;
	color: $text-secondary;
	padding-top: 0.5rem;
	border-top: 1px dashed rgba($border, 0.9);
}

@media (max-width: 1024px) {
	.layout {
		grid-template-columns: 1fr;
	}
	.map-container {
		min-height: 320px;
	}
	.species-panel {
		min-height: auto;
	}
}

@media (max-width: 680px) {
	.d3-explorer {
		padding: 0.9rem;
	}
	.control select {
		min-width: 0;
		width: 100%;
	}
}
</style>
