<template>
	<div>
		<h2>Technological Tools and Languages</h2>
		<div class="tags">
			<span class="tag">Vue.js</span>
			<span class="tag">Strapi</span>
			<span class="tag">JavaScript</span>
			<span class="tag">D3.js</span>
			<span class="tag">Chart.js</span>
			<span class="tag">Figma</span>
		</div>

		<h2>Links and Resources</h2>
		<div class="row">
			<a
				href="https://www.tuwien.at/en/studies/studies/bachelor-programmes/computer-science-and-business-informatics/admission-procedure"
				target="_blank"
				rel="noopener"
				>OSA TU Wien Admission Procedure Information Page</a
			>
		</div>
		<div class="row">
			<i style="font-size: 0.82rem">
				The OSA itself is only available to prospective students of TU
				Wien during the admission process and is not publicly
				accessible.
			</i>
		</div>
	</div>
</template>

<style scoped lang="scss">
.tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin: 0.75rem 0;
}

.tag {
	display: inline-block;
	padding: 0.2rem 0.75rem;
	border-radius: 2rem;
	font-size: 0.85rem;
	background-color: $background-darker;
	border: 1px solid $border;
	color: $text-primary;
}
</style>
