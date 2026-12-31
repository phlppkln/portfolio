<template>
	<div class="gaussian-blur-wrapper">
		<div v-if="loadError" class="loading">{{ loadError }}</div>
		<div v-else-if="loading" class="loading">Loading data…</div>
		<template v-else>
			<!-- Mode toggle -->
			<div class="mode-nav">
				<button
					:class="['mode-btn', { active: !imageMode }]"
					@click="setMode(false)"
				>
					Demo
				</button>
				<button
					:class="['mode-btn', { active: imageMode }]"
					@click="setMode(true)"
				>
					Image
				</button>
			</div>

			<!-- Image selector (image mode only) -->
			<div v-if="imageMode" class="variant-nav">
				<button
					v-for="(img, i) in IMAGES"
					:key="i"
					:class="['variant-btn', { active: i === activeImageIndex }]"
					@click="selectImage(i)"
				>
					{{ img.title }}
				</button>
			</div>

			<!-- Pattern selector (both modes) -->
			<div class="variant-nav">
				<button
					v-for="(def, i) in allDefs"
					:key="i"
					:class="['variant-btn', { active: i === activeIndex }]"
					@click="selectVariant(i)"
				>
					{{ def.title }}
				</button>
			</div>

			<!-- Controls (both modes) -->
			<div class="controls">
				<div class="slider-group">
					<label class="control-label">
						Blur σ
						<span class="sigma-val">{{ sigma.toFixed(1) }}</span>
					</label>
					<input
						type="range"
						min="0"
						:max="SIGMA_MAX"
						step="0.1"
						:value="sigma"
						class="sigma-slider"
						@input="onSliderInput"
					/>
				</div>
				<button
					:class="['auto-btn', { active: autoMode }]"
					@click="toggleAuto"
				>
					{{ autoMode ? "Stop" : "Auto" }}
				</button>
			</div>

			<!-- Canvas area -->
			<p v-if="imageError" class="loading">{{ imageError }}</p>
			<div ref="hmContainer" class="heatmap-block" />

			<!-- Attribution (image mode only) -->
			<p v-if="imageMode && currentImage" class="attribution">
				Image by
				<a
					:href="currentImage.authorUrl"
					target="_blank"
					rel="noopener noreferrer"
					>{{ currentImage.author }}</a
				>
				from
				<a
					:href="currentImage.sourceUrl"
					target="_blank"
					rel="noopener noreferrer"
					>Pixabay</a
				>
			</p>
		</template>
	</div>
</template>

<script setup lang="ts">
import * as d3 from "d3";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";

import { CHART_SURFACE_MUTED, CHART_TEXT_PRIMARY } from "@/utils/chartTokens";

// ── Types ──────────────────────────────────────────────────
type CellTriplet = [number, number, number];

export interface HeatmapDef {
	title: string;
	size: number;
	xLabelMap: Record<string, string>;
	yLabelMap: Record<string, string>;
	cells: CellTriplet[];
	maxVal: number;
}

interface ImageDef {
	title: string;
	path: string;
	author: string;
	authorUrl: string;
	sourceUrl: string;
}

// ── Constants ──────────────────────────────────────────────
const SIGMA_MAX = 10;
const AUTO_STEP = 0.1; // sigma units per tick
const AUTO_INTERVAL_MS = 50; // ~20 fps

const IMAGES: ImageDef[] = [
	{
		title: "Malaysian Tiger",
		path: "/img/playground/artisticoperations-malaysian-tiger-8363779_1920.jpg",
		author: "ArtisticOperations",
		authorUrl:
			"https://pixabay.com/users/artisticoperations-4161274/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=8363779",
		sourceUrl:
			"https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=8363779",
	},
	{
		title: "Mountains",
		path: "/img/playground/ronaldplett-mountains-9599130_1920.jpg",
		author: "RonaldPlett",
		authorUrl:
			"https://pixabay.com/users/ronaldplett-5139674/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9599130",
		sourceUrl:
			"https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9599130",
	},
	{
		title: "Indonesia",
		path: "/img/playground/fls3n_kab_cianjur-indonesia-10276956_1920.jpg",
		author: "FLS3N_KAB_CIANJUR",
		authorUrl:
			"https://pixabay.com/users/fls3n_kab_cianjur-55670022/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=10276956",
		sourceUrl:
			"https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=10276956",
	},
];

// ── State ──────────────────────────────────────────────────
const loading = ref(true);
const loadError = ref("");
const imageError = ref("");
const allDefs = ref<HeatmapDef[]>([]);
const activeIndex = ref(0);
const hmContainer = ref<HTMLElement | null>(null);
const sigma = ref(0);
const autoMode = ref(false);
const imageMode = ref(false);
const activeImageIndex = ref(0);
const currentImage = computed<ImageDef | undefined>(
	() => IMAGES[activeImageIndex.value]
);
let autoDir = 1;
let autoInterval: ReturnType<typeof setInterval> | null = null;
let latestRender = 0;
const imageCache = new Map<string, Promise<HTMLImageElement>>();

// ── Controls ───────────────────────────────────────────────
function selectVariant(i: number) {
	activeIndex.value = i;
}

function onSliderInput(e: Event) {
	sigma.value = Number((e.target as HTMLInputElement).value);
	render();
}

function toggleAuto() {
	autoMode.value = !autoMode.value;
	if (autoMode.value) {
		autoDir = sigma.value >= SIGMA_MAX ? -1 : 1;
		autoInterval = setInterval(() => {
			let next =
				Math.round((sigma.value + AUTO_STEP * autoDir) * 10) / 10;
			if (next >= SIGMA_MAX) {
				next = SIGMA_MAX;
				autoDir = -1;
			} else if (next <= 0) {
				next = 0;
				autoDir = 1;
			}
			sigma.value = next;
			render();
		}, AUTO_INTERVAL_MS);
	} else {
		if (autoInterval !== null) {
			clearInterval(autoInterval);
			autoInterval = null;
		}
	}
}

function selectImage(i: number) {
	activeImageIndex.value = i;
	render();
}

function setMode(img: boolean) {
	imageMode.value = img;
	render();
}

// ── Image loading ──────────────────────────────────────────
function loadImage(url: string): Promise<HTMLImageElement> {
	const cached = imageCache.get(url);
	if (cached) return cached;
	const pending = new Promise<HTMLImageElement>((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = () => {
			imageCache.delete(url); // allow another try
			reject(new Error(`Could not load ${url}`));
		};
		img.src = url;
	});
	imageCache.set(url, pending);
	return pending;
}

// ── Gaussian blur ──────────────────────────────────────────
function applyGaussianBlur(
	baseCells: CellTriplet[],
	size: number,
	s: number
): { cells: CellTriplet[]; maxVal: number } {
	const radius = Math.ceil(3 * s);
	const kernelLen = 2 * radius + 1;

	// Build normalised kernel as a plain number[] to avoid noUncheckedIndexedAccess issues
	const rawKernel: number[] = [];
	let kSum = 0;
	for (let i = 0; i < kernelLen; i++) {
		const x = i - radius;
		const kv = Math.exp(-(x * x) / (2 * s * s));
		rawKernel.push(kv);
		kSum += kv;
	}
	const kernel: number[] = rawKernel.map((kv) => kv / kSum);

	const grid = new Float32Array(size * size);
	for (const [ri, ci, val] of baseCells) {
		if (ri < size && ci < size) grid[ri * size + ci] = val;
	}

	// Horizontal pass
	const temp = new Float32Array(size * size);
	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			let v = 0;
			for (let k = 0; k < kernelLen; k++) {
				const nc = c + k - radius;
				if (nc >= 0 && nc < size)
					v += (grid[r * size + nc] ?? 0) * (kernel[k] ?? 0);
			}
			temp[r * size + c] = v;
		}
	}

	// Vertical pass
	const out = new Float32Array(size * size);
	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			let v = 0;
			for (let k = 0; k < kernelLen; k++) {
				const nr = r + k - radius;
				if (nr >= 0 && nr < size)
					v += (temp[nr * size + c] ?? 0) * (kernel[k] ?? 0);
			}
			out[r * size + c] = v;
		}
	}

	let newMax = 0;
	const result: CellTriplet[] = [];
	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			const v: number = out[r * size + c] ?? 0;
			if (v > 0.001) {
				if (v > newMax) newMax = v;
				result.push([r, c, v]);
			}
		}
	}
	return { cells: result, maxVal: newMax };
}

// ── Rendering ──────────────────────────────────────────────
function renderHeatmap(
	container: HTMLElement,
	def: HeatmapDef,
	sigmaVal: number
) {
	const { title, size, cells: baseCells, maxVal: baseMax } = def;

	const { cells, maxVal } =
		sigmaVal > 0.05
			? applyGaussianBlur(baseCells, size, sigmaVal)
			: { cells: baseCells, maxVal: baseMax };

	const CELL_PX = size <= 5 ? 90 : size <= 15 ? 38 : 6;

	d3.select(container).selectAll("*").remove();

	const wrapper = d3
		.select(container)
		.append("div")
		.style("background", "#ffffff")
		.style("border-radius", "8px")
		.style("box-shadow", "0 2px 12px rgba(0,0,0,0.10)")
		.style("overflow", "hidden")
		.node()!;

	d3.select(wrapper)
		.append("div")
		.style("padding", "12px 14px 8px")
		.style("font-family", "'Space Grotesk', sans-serif")
		.style("font-size", "15px")
		.style("font-weight", "700")
		.style("color", CHART_TEXT_PRIMARY)
		.text(title);

	const W = size * CELL_PX;
	const H = size * CELL_PX;

	const canvas = d3
		.select(wrapper)
		.append("canvas")
		.attr("width", W)
		.attr("height", H)
		.style("width", "100%")
		.style("height", "auto")
		.style("display", "block")
		.node()!;

	const ctx = canvas.getContext("2d")!;
	ctx.fillStyle = CHART_SURFACE_MUTED;
	ctx.fillRect(0, 0, W, H);

	// Color scale — same scheme as original
	const colorFn = (v: number) =>
		v === 0
			? CHART_SURFACE_MUTED
			: d3.interpolateBlues(0.15 + 0.85 * (v / maxVal));

	for (const [ri, ci, val] of cells) {
		if (ri >= size || ci >= size || val === 0) continue;
		ctx.fillStyle = colorFn(val);
		ctx.fillRect(ci * CELL_PX, ri * CELL_PX, CELL_PX, CELL_PX);
	}
}

// ── Image mode rendering ───────────────────────────────────
function renderImageCanvas(
	container: HTMLElement,
	def: HeatmapDef,
	sigmaVal: number,
	img: HTMLImageElement
) {
	const IMG_W = 960;
	const IMG_H = 640; // 3:2 to match 1920×1280 source

	d3.select(container).selectAll("*").remove();

	const wrapper = d3
		.select(container)
		.append("div")
		.style("background", "#ffffff")
		.style("border-radius", "8px")
		.style("box-shadow", "0 2px 12px rgba(0,0,0,0.10)")
		.style("overflow", "hidden")
		.node()!;

	d3.select(wrapper)
		.append("div")
		.style("padding", "12px 14px 8px")
		.style("font-family", "'Space Grotesk', sans-serif")
		.style("font-size", "15px")
		.style("font-weight", "700")
		.style("color", CHART_TEXT_PRIMARY)
		.text(def.title);

	const canvas = d3
		.select(wrapper)
		.append("canvas")
		.attr("width", IMG_W)
		.attr("height", IMG_H)
		.style("width", "100%")
		.style("height", "auto")
		.style("display", "block")
		.node()!;

	const ctx = canvas.getContext("2d")!;

	// Draw original image as the base layer
	ctx.drawImage(img, 0, 0, IMG_W, IMG_H);

	if (sigmaVal > 0.05) {
		const { size, cells: baseCells } = def;
		const cellW = IMG_W / size;
		const cellH = IMG_H / size;

		// Gaussian-blurred heatmap drives the mask shape and feathering
		const { cells: maskCells, maxVal: maskMax } = applyGaussianBlur(
			baseCells,
			size,
			sigmaVal
		);

		// Build an alpha mask from the blurred heatmap values
		const maskCanvas = document.createElement("canvas");
		maskCanvas.width = IMG_W;
		maskCanvas.height = IMG_H;
		const maskCtx = maskCanvas.getContext("2d")!;
		for (const [ri, ci, val] of maskCells) {
			if (ri >= size || ci >= size) continue;
			const alpha = val / maskMax;
			maskCtx.fillStyle = `rgba(0,0,0,${alpha.toFixed(3)})`;
			maskCtx.fillRect(
				Math.round(ci * cellW),
				Math.round(ri * cellH),
				Math.ceil(cellW),
				Math.ceil(cellH)
			);
		}

		// Blur the full image on an offscreen canvas (GPU-accelerated CSS filter)
		const pixelBlur = sigmaVal * cellW;
		const blurCanvas = document.createElement("canvas");
		blurCanvas.width = IMG_W;
		blurCanvas.height = IMG_H;
		const blurCtx = blurCanvas.getContext("2d")!;
		blurCtx.filter = `blur(${pixelBlur.toFixed(1)}px)`;
		blurCtx.drawImage(img, 0, 0, IMG_W, IMG_H);
		blurCtx.filter = "none";

		// Clip blurred image to the heatmap mask regions
		blurCtx.globalCompositeOperation = "destination-in";
		blurCtx.drawImage(maskCanvas, 0, 0);

		// Composite the masked blur on top of the original
		ctx.drawImage(blurCanvas, 0, 0);
	}
}

// ── Unified render ─────────────────────────────────────────
async function render() {
	// The latest call wins: while an image loads, a newer selection must not
	// be dropped or overwritten by the older one.
	const request = ++latestRender;
	const def = allDefs.value[activeIndex.value];
	if (!def || !hmContainer.value) return;
	imageError.value = "";

	if (!imageMode.value) {
		renderHeatmap(hmContainer.value, def, sigma.value);
		return;
	}

	const imgDef = currentImage.value;
	if (!imgDef) return;
	try {
		// Load before clearing the DOM so the old canvas stays visible
		const img = await loadImage(imgDef.path);
		if (request !== latestRender || !hmContainer.value) return;
		renderImageCanvas(hmContainer.value, def, sigma.value, img);
	} catch {
		if (request === latestRender) {
			imageError.value = `Could not load the image "${imgDef.title}".`;
		}
	}
}

// ── Data loading ───────────────────────────────────────────
onMounted(async () => {
	try {
		const res = await fetch("/data/playground/gaussian-blur.json");
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		allDefs.value = await res.json();
	} catch {
		loadError.value = "Could not load the data. Please reload the page.";
		return;
	}
	loading.value = false;
	await nextTick();
	render();
});

watch(activeIndex, render);

onUnmounted(() => {
	if (autoInterval !== null) clearInterval(autoInterval);
});
</script>

<style scoped>
.gaussian-blur-wrapper {
	width: 100%;
	font-family: "Space Grotesk", sans-serif;
}

.loading {
	padding: 2rem;
	color: #6b6b6b;
}

.variant-nav {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin-bottom: 1rem;
}

.variant-btn {
	padding: 0.35rem 0.85rem;
	border: 1px solid #e0e0e0;
	border-radius: 6px;
	background: #ffffff;
	color: #1a1a1a;
	font-size: 0.8rem;
	font-family: inherit;
	cursor: pointer;
	transition:
		background 0.15s,
		border-color 0.15s,
		color 0.15s;
}

.variant-btn:hover {
	border-color: #0a6b64;
	color: #0a6b64;
}

.variant-btn.active {
	background: #0a6b64;
	border-color: #0a6b64;
	color: #ffffff;
}

.controls {
	display: flex;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1rem;
}

.slider-group {
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
	flex: 1;
}

.control-label {
	font-size: 0.8rem;
	color: #6b6b6b;
	user-select: none;
}

.sigma-val {
	font-weight: 700;
	color: #1a1a1a;
	min-width: 2.5ch;
	display: inline-block;
}

.sigma-slider {
	width: 100%;
	accent-color: #0a6b64;
	cursor: pointer;
}

.auto-btn {
	padding: 0.35rem 0.85rem;
	border: 1px solid #e0e0e0;
	border-radius: 6px;
	background: #ffffff;
	color: #1a1a1a;
	font-size: 0.8rem;
	font-family: inherit;
	cursor: pointer;
	white-space: nowrap;
	transition:
		background 0.15s,
		border-color 0.15s,
		color 0.15s;
}

.auto-btn:hover {
	border-color: #0a6b64;
	color: #0a6b64;
}

.auto-btn.active {
	background: #0a6b64;
	border-color: #0a6b64;
	color: #ffffff;
}

.heatmap-block {
	width: 100%;
}

/* ── Mode toggle ── */
.mode-nav {
	display: flex;
	width: fit-content;
	border: 1px solid #e0e0e0;
	border-radius: 6px;
	overflow: hidden;
	margin-bottom: 1rem;
}

.mode-btn {
	padding: 0.4rem 1.1rem;
	border: none;
	background: #ffffff;
	color: #6b6b6b;
	font-size: 0.85rem;
	font-family: inherit;
	cursor: pointer;
	transition:
		background 0.15s,
		color 0.15s;
}

.mode-btn + .mode-btn {
	border-left: 1px solid #e0e0e0;
}

.mode-btn:hover:not(.active) {
	background: #f5f5f5;
	color: #1a1a1a;
}

.mode-btn.active {
	background: #0a6b64;
	color: #ffffff;
}

/* ── Attribution ── */
.attribution {
	margin-top: 0.5rem;
	font-size: 0.75rem;
	color: #6b6b6b;
}

.attribution a {
	color: #0a6b64;
	text-decoration: none;
}

.attribution a:hover {
	text-decoration: underline;
}
</style>
