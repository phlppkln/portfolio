<template>
	<div class="container monicet-page">
		<h1>MONICET Azores Sighting Explorer</h1>
		<p class="description">
			Interactive map built from the MONICET whale and marine megafauna
			sightings dataset. Use it to explore where encounter rates are
			declining, which species are seen in each area, and which month
			gives you the strongest chance of sightings with expected species
			composition.
		</p>

		<ClientOnly>
			<MonicetMapExplorer />
		</ClientOnly>
	</div>
</template>

<script setup lang="ts">
import MonicetMapExplorer from "@/components/playground/MonicetMapExplorer.vue";
</script>

<style scoped lang="scss">
.monicet-page {
	max-width: 1300px;
	margin: 0 auto;
	padding: 2rem 1.5rem 3rem;
	font-family: "Space Grotesk", sans-serif;
}

h1 {
	font-size: clamp(1.9rem, 3vw, 2.6rem);
	font-weight: 700;
	color: $text-primary;
	margin-bottom: 0.65rem;
}

.description {
	color: $text-secondary;
	line-height: 1.62;
	margin-bottom: 1.2rem;
	max-width: 920px;
}
</style>
