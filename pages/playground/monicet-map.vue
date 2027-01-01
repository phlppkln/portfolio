<template>
	<div class="container monicet-page">
		<h1>MONICET: Three Ways of Looking</h1>

		<p class="intro">
			MONICET is a long-running marine megafauna monitoring programme in
			the waters around the Azores. Between 2009 and 2020, trained
			observers recorded whale and dolphin encounters across 8,455
			cruises. The same archive is explored here three times — each framed
			by a different question. What you see depends entirely on what you
			ask.
		</p>

		<div class="compare-grid">
			<div class="compare-card">
				<div class="compare-tag">D1</div>
				<div class="compare-title">Honest Instability</div>
				<div class="compare-question">
					Where is the data trustworthy?
				</div>
				<div class="compare-entry">Entry: the map</div>
				<div class="compare-var">
					Visual variable: confidence opacity
				</div>
			</div>
			<div class="compare-card">
				<div class="compare-tag">D3</div>
				<div class="compare-title">The Species as Character</div>
				<div class="compare-question">Who are the animals?</div>
				<div class="compare-entry">Entry: a species</div>
				<div class="compare-var">Visual variable: territory + time</div>
			</div>
			<div class="compare-card">
				<div class="compare-tag">D4</div>
				<div class="compare-title">The Field Journal</div>
				<div class="compare-question">Where were animals recorded?</div>
				<div class="compare-entry">Entry: a location</div>
				<div class="compare-var">
					Visual variable: years with sightings
				</div>
			</div>
		</div>

		<!-- ── Direction 1 ─────────────────────────────────────────────── -->
		<section class="direction-section">
			<div class="section-header">
				<span class="dir-tag">Direction 1</span>
				<h2>Honest Instability</h2>
			</div>
			<p class="section-reflection">
				The map as a reliability audit. Encounter-rate trends are
				colored by magnitude — but when you uncheck
				<em>Show only reliable cells</em>, cells with too few sightings
				to be trusted appear at low opacity with a dashed border. The
				uncertainty is in the picture, not buried in a caveat.
			</p>
			<ClientOnly>
				<MonicetMapExplorer />
			</ClientOnly>
		</section>

		<!-- ── Direction 3 ─────────────────────────────────────────────── -->
		<section class="direction-section">
			<div class="section-header">
				<span class="dir-tag">Direction 3</span>
				<h2>The Species as Character</h2>
			</div>
			<p class="section-reflection">
				The animal as the entry point — not the map. Selecting a species
				reorganises the map around that one creature: where it
				concentrates, which cells it dominates versus merely visits, and
				how its encounter count has moved year by year since 2009.
				Switch to <em>Dominance</em> to see habitat role rather than raw
				count.
			</p>
			<ClientOnly>
				<D3SpeciesAsCharacter />
			</ClientOnly>
		</section>

		<!-- ── Direction 4 ─────────────────────────────────────────────── -->
		<section class="direction-section">
			<div class="section-header">
				<span class="dir-tag">Direction 4</span>
				<h2>The Field Journal</h2>
			</div>
			<p class="section-reflection">
				The sighting record as the subject. The default map shades cells
				by how many of the twelve years have at least one recorded
				sighting. A pale cell does not show that nobody looked there.
				Click a cell to open its field record: coordinates, years with
				sightings, species list, and a year-by-year count.
			</p>
			<ClientOnly>
				<D4FieldJournal />
			</ClientOnly>
		</section>

		<footer class="data-footer">
			<strong>Data:</strong> MONICET Darwin Core Archive (2009–2020).
			Decline rates are encounter-rate trends, not direct population
			estimates. Rates in D1 are normalized by cruise counts per year.
		</footer>
	</div>
</template>

<script setup lang="ts">
import MonicetMapExplorer from "@/components/playground/MonicetMapExplorer.vue";
import D3SpeciesAsCharacter from "@/components/playground/monicet/D3SpeciesAsCharacter.vue";
import D4FieldJournal from "@/components/playground/monicet/D4FieldJournal.vue";
</script>

<style scoped lang="scss">
.monicet-page {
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

// ── Comparison grid ─────────────────────────────────────────────────────────

.compare-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 0.85rem;
	margin-bottom: 3rem;
}

.compare-card {
	background: rgba($surface, 0.9);
	border: 1px solid $border;
	border-radius: 10px;
	padding: 0.9rem 1rem;
	display: flex;
	flex-direction: column;
	gap: 0.3rem;
}

.compare-tag {
	font-size: 0.7rem;
	font-weight: 700;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: $primary;
	margin-bottom: 0.1rem;
}

.compare-title {
	font-size: 0.95rem;
	font-weight: 700;
	color: $text-primary;
}

.compare-question {
	font-size: 0.85rem;
	color: $text-secondary;
	font-style: italic;
}

.compare-entry,
.compare-var {
	font-size: 0.78rem;
	color: $text-secondary;
}

// ── Direction sections ──────────────────────────────────────────────────────

.direction-section {
	margin-bottom: 4rem;

	&:last-of-type {
		margin-bottom: 2rem;
	}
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
}

h2 {
	font-size: clamp(1.25rem, 2vw, 1.65rem);
	font-weight: 700;
	color: $text-primary;
	margin: 0;
}

.section-reflection {
	color: $text-secondary;
	line-height: 1.6;
	max-width: 860px;
	margin-bottom: 1.1rem;
	font-size: 0.92rem;
}

// ── Footer ──────────────────────────────────────────────────────────────────

.data-footer {
	font-size: 0.78rem;
	color: $text-secondary;
	line-height: 1.5;
	border-top: 1px dashed $border;
	padding-top: 1.2rem;
	max-width: 860px;
}

// ── Responsive ──────────────────────────────────────────────────────────────

@media (max-width: 860px) {
	.compare-grid {
		grid-template-columns: 1fr;
	}
}
</style>
