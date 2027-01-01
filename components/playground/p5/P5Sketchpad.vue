<template>
	<div class="sketchpad">
		<div class="sketch-nav">
			<button
				v-for="s in sketches"
				:key="s.id"
				:class="['sketch-btn', { active: s.id === activeId }]"
				@click="select(s.id)"
			>
				{{ s.title }}
				<span v-if="edited[s.id]" class="edited-dot" title="edited"
					>•</span
				>
			</button>
		</div>

		<p class="sketch-blurb">{{ active.blurb }}</p>

		<div class="sketch-body">
			<div class="stage">
				<div ref="host" class="canvas-host" />
				<p v-if="error" class="error">{{ error }}</p>
			</div>

			<div class="editor">
				<div class="editor-bar">
					<span class="editor-hint">
						instance mode — the sketch is handed a p5 object called
						<code>p</code>
					</span>
					<div class="editor-actions">
						<button class="ghost" @click="reset">Reset</button>
						<button class="solid" @click="run">Run ⌃↵</button>
					</div>
				</div>
				<textarea
					v-model="code"
					class="code"
					spellcheck="false"
					autocapitalize="off"
					autocomplete="off"
					@keydown="onKeydown"
				/>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { sketches } from "./sketches";

interface P5Instance {
	remove: () => void;
	noLoop: () => void;
	[key: string]: unknown;
}

const HOOKS = [
	"setup",
	"draw",
	"mousePressed",
	"mouseDragged",
	"mouseReleased",
	"mouseMoved",
	"keyPressed",
	"keyReleased",
	"windowResized",
];

const host = ref<HTMLElement | null>(null);
const activeId = ref(sketches[0]!.id);
const active = computed(
	() => sketches.find((s) => s.id === activeId.value) ?? sketches[0]!
);
const code = ref(active.value.code);
const error = ref("");
const edited = reactive<Record<string, boolean>>({});

// p5 is loaded lazily and kept around between runs
let P5Ctor:
	| (new (sketch: (p: unknown) => void, node?: HTMLElement) => P5Instance)
	| null = null;
let instance: P5Instance | null = null;
let latestRun = 0;
let runningId = "";

const storageKey = (id: string) => `p5-lab:${id}`;

/**
 * Marks an edited sketch as running. It is cleared on every orderly stop, so
 * a leftover marker means the sketch froze the tab. Such a sketch must not
 * start by itself, or an endless loop would lock the visitor out for good.
 */
const runningKey = (id: string) => `p5-lab:running:${id}`;

function setRunning(id: string) {
	runningId = id;
	try {
		window.localStorage.setItem(runningKey(id), "1");
	} catch {
		/* without storage there are no saved edits to guard against */
	}
}

function clearRunning() {
	if (!runningId) return;
	try {
		window.localStorage.removeItem(runningKey(runningId));
	} catch {
		/* see setRunning */
	}
	runningId = "";
}

function frozeLastTime(id: string) {
	try {
		return window.localStorage.getItem(runningKey(id)) !== null;
	} catch {
		return false;
	}
}

function loadSaved(id: string): string | null {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage.getItem(storageKey(id));
	} catch {
		return null;
	}
}

function save(id: string, value: string) {
	try {
		const original = sketches.find((s) => s.id === id)?.code;
		if (value === original) {
			window.localStorage.removeItem(storageKey(id));
			edited[id] = false;
		} else {
			window.localStorage.setItem(storageKey(id), value);
			edited[id] = true;
		}
	} catch {
		/* private mode, quota — not worth interrupting the sketch for */
	}
}

function destroy() {
	try {
		instance?.remove();
	} catch {
		/* a sketch that blew up in setup may not be removable */
	}
	instance = null;
	clearRunning();
	if (host.value) host.value.innerHTML = "";
}

async function run() {
	if (!host.value) return;
	const request = ++latestRun;
	error.value = "";
	destroy();
	save(activeId.value, code.value);

	if (!P5Ctor) {
		// p5 v2 ships its own types alongside the installed @types/p5, so the
		// import is deliberately untyped here.
		const mod: any = await import("p5");
		P5Ctor = mod.default ?? mod;
	}
	// A newer run may have started while p5 was loading
	if (!P5Ctor || !host.value || request !== latestRun) return;
	if (code.value !== active.value.code) setRunning(activeId.value);

	try {
		const factory = new Function("p", code.value);
		instance = new P5Ctor((p: any) => {
			factory(p);
			let pressStartedInside = false;
			// A throw inside draw() would otherwise fire 60 times a second with
			// nothing on screen to explain it. Wrap each hook, report once, stop.
			for (const hook of HOOKS) {
				const fn = p[hook];
				if (typeof fn !== "function") continue;
				p[hook] = (...args: unknown[]) => {
					// p5 listens on window, so typing in the editor or
					// clicking elsewhere on the page would steer the sketch.
					const target = (args[0] as Event | undefined)?.target;
					if (hook.startsWith("key") && isFormField(target)) return;
					if (hook === "mousePressed") {
						pressStartedInside = isInHost(target);
					}
					if (
						[
							"mousePressed",
							"mouseDragged",
							"mouseReleased",
						].includes(hook) &&
						!pressStartedInside
					)
						return;
					try {
						return fn.apply(p, args);
					} catch (e) {
						error.value = `${hook}(): ${String(e)}`;
						p.noLoop();
					}
				};
			}
		}, host.value);
	} catch (e) {
		error.value = String(e);
	}
}

function isFormField(target: unknown) {
	return (
		target instanceof HTMLElement &&
		target.closest("input, textarea, select") !== null
	);
}

function isInHost(target: unknown) {
	return target instanceof Node && !!host.value?.contains(target);
}

/** Loads a sketch with its saved edits and starts it, unless it froze before. */
function open(id: string) {
	activeId.value = id;
	code.value = loadSaved(id) ?? active.value.code;
	if (code.value !== active.value.code && frozeLastTime(id)) {
		latestRun++;
		destroy();
		error.value =
			"Your edited sketch did not stop cleanly last time, so it was not started. Check it for endless loops, then press Run, or press Reset.";
		return;
	}
	run();
}

function select(id: string) {
	saveCurrent();
	open(id);
}

function saveCurrent() {
	save(activeId.value, code.value);
}

function onPageHide() {
	saveCurrent();
	clearRunning();
}

function reset() {
	code.value = active.value.code;
	// The marker of a frozen run is not tracked by runningId, so drop it here
	try {
		window.localStorage.removeItem(runningKey(activeId.value));
	} catch {
		/* see setRunning */
	}
	run();
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
		event.preventDefault();
		run();
		return;
	}
	if (event.key === "Tab") {
		event.preventDefault();
		const el = event.target as HTMLTextAreaElement;
		const at = el.selectionStart;
		code.value =
			code.value.slice(0, at) + "  " + code.value.slice(el.selectionEnd);
		requestAnimationFrame(() => el.setSelectionRange(at + 2, at + 2));
	}
}

onMounted(() => {
	for (const s of sketches) edited[s.id] = loadSaved(s.id) !== null;
	open(activeId.value);
	window.addEventListener("pagehide", onPageHide);
});

onBeforeUnmount(() => {
	window.removeEventListener("pagehide", onPageHide);
	saveCurrent();
	latestRun++;
	destroy();
});
</script>

<style scoped lang="scss">
.sketchpad {
	display: flex;
	flex-direction: column;
	gap: 0.9rem;
}

.sketch-nav {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.sketch-btn {
	position: relative;
	padding: 0.35rem 0.8rem;
	font-size: 0.82rem;
	font-family: "Space Grotesk", sans-serif;
	font-weight: 600;
	color: $text-secondary;
	background: $surface;
	border: 1px solid $border;
	border-radius: 999px;
	cursor: pointer;
	transition:
		color $transition-fast,
		border-color $transition-fast,
		background-color $transition-fast;

	&:hover {
		color: $primary;
		border-color: rgba($primary, 0.4);
	}

	&.active {
		color: $text-on-primary;
		background: $primary;
		border-color: $primary;
	}
}

.edited-dot {
	color: $secondary;
	font-size: 1.1rem;
	line-height: 0;
	vertical-align: middle;
}

.sketch-blurb {
	margin: 0;
	max-width: 70ch;
	color: $text-secondary;
	font-size: 0.9rem;
	line-height: 1.6;
}

.sketch-body {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	gap: 1rem;
	align-items: start;
}

.stage {
	background: $surface;
	border: 1px solid $border;
	border-radius: $radius-md;
	box-shadow: $shadow-sm;
	padding: 0.75rem;
	overflow: hidden;
}

.canvas-host :deep(canvas) {
	display: block;
	max-width: 100%;
	height: auto;
	border-radius: $radius-sm;
}

.error {
	margin: 0.6rem 0 0;
	padding: 0.5rem 0.7rem;
	font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
	font-size: 0.78rem;
	line-height: 1.5;
	color: $secondary;
	background: rgba($secondary, 0.07);
	border-radius: $radius-sm;
	white-space: pre-wrap;
}

.editor {
	display: flex;
	flex-direction: column;
	border: 1px solid $border;
	border-radius: $radius-md;
	background: $surface;
	box-shadow: $shadow-sm;
	overflow: hidden;
}

.editor-bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	padding: 0.5rem 0.7rem;
	border-bottom: 1px solid $border;
	background: $background-darker;
}

.editor-hint {
	font-size: 0.74rem;
	color: $text-secondary;

	code {
		font-size: 0.74rem;
		color: $primary;
	}
}

.editor-actions {
	display: flex;
	gap: 0.4rem;
	flex-shrink: 0;
}

.editor-actions button {
	padding: 0.25rem 0.7rem;
	font-size: 0.78rem;
	font-weight: 600;
	border-radius: $radius-sm;
	cursor: pointer;
	border: 1px solid $border;
	transition:
		background-color $transition-fast,
		color $transition-fast,
		border-color $transition-fast;
}

.ghost {
	background: $surface;
	color: $text-secondary;

	&:hover {
		color: $secondary;
		border-color: rgba($secondary, 0.4);
	}
}

.solid {
	background: $primary;
	border-color: $primary;
	color: $text-on-primary;

	&:hover {
		background: color.adjust($primary, $lightness: -6%);
	}
}

.code {
	flex: 1;
	min-height: 620px;
	padding: 0.8rem 0.9rem;
	border: 0;
	resize: vertical;
	font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
	font-size: 0.78rem;
	line-height: 1.6;
	tab-size: 2;
	color: $text-primary;
	background: $surface;

	&:focus {
		outline: 2px solid rgba($primary, 0.35);
		outline-offset: -2px;
	}
}

@media (max-width: 1100px) {
	.sketch-body {
		grid-template-columns: minmax(0, 1fr);
	}

	.code {
		min-height: 380px;
	}
}
</style>
