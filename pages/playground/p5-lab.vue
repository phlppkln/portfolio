<template>
	<div class="container p5-lab-page">
		<h1>p5 Lab</h1>

		<p class="intro">
			A place to learn p5.js by editing it. Seven sketches, ordered as a
			path — canvas, loop, motion, noise, input, transforms — ending in
			<em>Consul, the Educated Monkey</em>, a 1916 tin toy that multiplies
			without doing any arithmetic at all. Every sketch on this page is
			editable: change a number, press <kbd>Ctrl</kbd>+<kbd>Enter</kbd>,
			watch what breaks. Edits are kept in your browser, and
			<em>Reset</em> always brings the original back.
		</p>

		<ClientOnly>
			<P5Sketchpad />
			<template #fallback>
				<div class="sketch-fallback">Loading the sketchpad…</div>
			</template>
		</ClientOnly>

		<!-- ── Consul ──────────────────────────────────────────────────── -->
		<section class="lab-section">
			<div class="section-header">
				<span class="dir-tag">Sketch 7</span>
				<h2>Consul, the Educated Monkey</h2>
			</div>
			<p class="section-reflection">
				William Henry Robertson — a former high-school maths teacher
				working at National Cash Register — filed two patents in 1915,
				one for a toy (granted 1916) and one for a calculating device
				(granted 1918). The result was a 14×15 cm tin monkey in a red
				suit, named after a chimpanzee who had been a vaudeville
				celebrity on the New York stage in 1909. You set his feet on two
				numbers between 1 and 12, and his hands point at the product.
			</p>
			<p class="section-reflection">
				Robertson described the trick himself:
				<em>
					"the product of any two numbers of the series lies on an
					imaginary line which is the perpendicular bisector of
					another such line connecting the two numbers."
				</em>
				Both legs are the same length, so the hip pin is always the apex
				of an isosceles triangle standing on the two feet. That fixes it
				at
				<code>x = (a + b) / 2</code> — the perpendicular bisector — at a
				height of <code>√(leg² − ((b − a)/2)²)</code>, which depends
				only on the difference. So the column encodes the sum, the row
				encodes the difference, and a sum plus a difference names
				exactly one pair of numbers. All 78 pairs land on 78 distinct
				spots, and someone simply printed the answers there. The monkey
				doesn't calculate. He points, and the plate does the rest.
			</p>
			<p class="section-reflection">
				Press <kbd>G</kbd> in that sketch to drop the chart to its true
				geometry, and the design problem shows up immediately: because
				the height is a square root, the rows for small differences
				crowd almost on top of one another while the row for 1×12 sits
				far below. The lab's default view fans them into even rows so
				the numbers stay readable — a compromise the real toy solves
				with a curved plate and a more elaborate arm linkage.
			</p>
			<ul class="source-list">
				<li>
					<a
						href="https://www.cambridge.org/core/books/whipple-museum-of-the-history-of-science/what-consul-the-educated-monkey-can-teach-us-about-earlytwentiethcentury-mathematics-learning-and-vaudeville/8ACDD98E1472DB50B52A4110C238A9FE"
						target="_blank"
						rel="noopener"
					>
						What Consul the Educated Monkey Can Teach Us — Whipple
						Museum of the History of Science (Cambridge)
					</a>
				</li>
				<li>
					<a
						href="https://en.etudes.ru/models/educated-monkey/"
						target="_blank"
						rel="noopener"
					>
						Mathematical Etudes — animated model of the mechanism
					</a>
				</li>
			</ul>
		</section>

		<!-- ── Learning notes ──────────────────────────────────────────── -->
		<section class="lab-section">
			<div class="section-header">
				<span class="dir-tag">Notes</span>
				<h2>Two things that trip people up</h2>
			</div>
			<div class="note-grid">
				<div class="note-card">
					<h3>Global mode vs instance mode</h3>
					<p>
						Tutorials and the p5 web editor write
						<code>function setup()</code> and
						<code>ellipse()</code> bare — that's
						<em>global mode</em>, and it only works when p5 owns the
						whole page. Inside Nuxt it can't, so everything here is
						<em>instance mode</em>: the sketch is handed a p5 object
						called <code>p</code>, and every call gets a
						<code>p.</code> in front of it. That's the only
						translation you need; the reference otherwise applies
						verbatim.
					</p>
				</div>
				<div class="note-card">
					<h3>p5 needs a browser</h3>
					<p>
						p5 touches <code>window</code> and
						<code>document</code> the moment it loads, so it can't
						run during server rendering. Sketches live behind
						<code>&lt;ClientOnly&gt;</code>, p5 is imported
						dynamically inside <code>onMounted</code>, and each
						instance is torn down with <code>remove()</code> on
						unmount — otherwise its <code>draw()</code> loop keeps
						running after you navigate away.
					</p>
				</div>
			</div>
		</section>

		<!-- ── Where to go next ────────────────────────────────────────── -->
		<section class="lab-section">
			<div class="section-header">
				<span class="dir-tag">Next</span>
				<h2>Things worth building</h2>
			</div>
			<div class="idea-grid">
				<div class="idea-card">
					<span class="idea-tag">Mechanisms</span>
					<p>
						More linkages in the Consul family: a pantograph that
						copies and scales a drawing, Peaucellier's linkage
						turning circular motion into a perfect straight line, a
						slide rule where you drag the scales.
					</p>
				</div>
				<div class="idea-card">
					<span class="idea-tag">Motion</span>
					<p>
						Steering behaviours — seek, flee, wander, flock. Verlet
						cloth. A double pendulum, which is three lines of
						physics and endlessly watchable.
					</p>
				</div>
				<div class="idea-card">
					<span class="idea-tag">Generative</span>
					<p>
						Reaction–diffusion, differential growth, Wave Function
						Collapse, circle packing, 10 PRINT, plotter-style output
						exported straight to SVG.
					</p>
				</div>
				<div class="idea-card">
					<span class="idea-tag">Data</span>
					<p>
						Point p5 at the datasets already in
						<code>public/data/</code> — the MONICET sightings or the
						internet-usage series — and draw them as something D3
						wouldn't: a physical simulation, a texture, a
						soundscape.
					</p>
				</div>
			</div>
			<p class="section-reflection reading">
				Worth reading alongside:
				<a
					href="https://p5js.org/reference/"
					target="_blank"
					rel="noopener"
				>
					the p5 reference</a
				>
				(short, example-driven, the best part of the project),
				<a
					href="https://natureofcode.com/"
					target="_blank"
					rel="noopener"
					>Daniel Shiffman's <em>The Nature of Code</em></a
				>
				(free online, p5-based, the canonical route from bouncing balls
				to flocking and neural networks), and
				<a
					href="https://thecodingtrain.com/"
					target="_blank"
					rel="noopener"
					>The Coding Train</a
				>
				for the same material as live coding challenges.
			</p>
		</section>
	</div>
</template>

<script setup lang="ts">
import P5Sketchpad from "@/components/playground/p5/P5Sketchpad.vue";
</script>

<style scoped lang="scss">
.p5-lab-page {
	max-width: 1340px;
	margin: 0 auto;
	padding: 2rem 1.5rem 4rem;
	font-family: "Space Grotesk", sans-serif;
}

h1 {
	font-size: clamp(1.9rem, 3vw, 2.6rem);
	font-weight: 700;
	color: $text-primary;
	margin-bottom: 0.75rem;
}

.intro {
	color: $text-secondary;
	line-height: 1.65;
	max-width: 860px;
	margin-bottom: 2rem;
}

kbd {
	font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
	font-size: 0.78em;
	padding: 0.1rem 0.35rem;
	border: 1px solid $border;
	border-bottom-width: 2px;
	border-radius: $radius-sm;
	background: $surface;
	color: $text-primary;
}

code {
	font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
	font-size: 0.86em;
	color: $primary;
}

.sketch-fallback {
	padding: 4rem 0;
	text-align: center;
	color: $text-secondary;
}

.lab-section {
	margin-top: 3.5rem;
}

.section-header {
	display: flex;
	align-items: baseline;
	gap: 0.75rem;
	margin-bottom: 0.6rem;
}

.dir-tag {
	font-size: 0.72rem;
	font-weight: 700;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: $primary;
	background: rgba($primary, 0.08);
	padding: 0.15rem 0.5rem;
	border-radius: 4px;
	white-space: nowrap;
}

h2 {
	font-size: clamp(1.25rem, 2vw, 1.65rem);
	font-weight: 700;
	color: $text-primary;
	margin: 0;
}

.section-reflection {
	color: $text-secondary;
	line-height: 1.7;
	max-width: 860px;
	margin-bottom: 1.1rem;
	font-size: 0.92rem;
}

.source-list {
	margin: 0;
	padding-left: 1.1rem;
	max-width: 860px;
	color: $text-secondary;
	font-size: 0.86rem;
	line-height: 1.6;
}

.note-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0.85rem;
	margin-top: 1rem;
}

.note-card {
	background: rgba($surface, 0.9);
	border: 1px solid $border;
	border-radius: $radius-md;
	padding: 1rem 1.1rem;

	h3 {
		font-size: 0.98rem;
		font-weight: 700;
		color: $text-primary;
		margin: 0 0 0.4rem;
	}

	p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.65;
		color: $text-secondary;
	}
}

.idea-grid {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 0.85rem;
	margin: 1rem 0 1.5rem;
}

.idea-card {
	background: rgba($surface, 0.9);
	border: 1px solid $border;
	border-left: 3px solid rgba($secondary, 0.5);
	border-radius: $radius-md;
	padding: 0.9rem 1rem;

	p {
		margin: 0.35rem 0 0;
		font-size: 0.85rem;
		line-height: 1.6;
		color: $text-secondary;
	}
}

.idea-tag {
	font-size: 0.7rem;
	font-weight: 700;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: $secondary;
}

.reading {
	border-top: 1px dashed $border;
	padding-top: 1.2rem;
	font-size: 0.86rem;
}

@media (max-width: 960px) {
	.note-grid,
	.idea-grid {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
