<template>
	<div class="playground-page">
		<ClientOnly>
			<P5Background class="header-canvas" />
		</ClientOnly>
		<div class="playground-header">
			<div class="header-content">
				<h1>Playground</h1>
				<p class="header-claim">
					Explorations in data visualization, interaction design, and
					creative coding or just random thoughts. This is where I
					prototype, test, and document things.
				</p>
			</div>
		</div>
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/internet-usage"
						imageSrc="/img/playground/wifi.svg"
						imageAlt="The Power of the Internet"
						cardTitle="The Power of the Internet"
						cardDescription="How did the percentage of people using the internet change from 1990 to 2022 in different countries/continents? Is there a correlation between internet usage and GDP of countries? Is there a correlation between internet usage and life satisfaction?"
						:cardHeight="0"
						:tags="[
							'd3',
							'nuxt',
							'data visualization',
							'information visualization',
							'data exploration',
							'line chart',
						]"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/gaussian-blur"
						imageSrc="/img/playground/gaussian-blur-preview.svg"
						imageAlt="Gaussian Blur"
						cardTitle="Gaussian Blur"
						cardDescription="Visualizing Gaussian-blurred density distributions as interactive heatmaps. Sparse 100×100 grids with Gaussian-decayed clusters, rendered with D3."
						:cardHeight="0"
						:tags="[
							'd3',
							'nuxt',
							'data visualization',
							'heatmap',
							'gaussian',
						]"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/monicet-map"
						imageSrc="/img/playground/monicet-map-preview.svg"
						imageAlt="MONICET Azores Sightings Explorer"
						cardTitle="MONICET Sightings Explorer"
						cardDescription="Interactive D3 map of MONICET whale sightings in the Azores: identify where encounter rates decline, where each species appears, and which month offers the best sightings with expected species mix."
						:cardHeight="0"
						:tags="[
							'd3',
							'nuxt',
							'map',
							'whales',
							'azores',
							'data exploration',
						]"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/p5-lab"
						imageSrc="/img/playground/p5-lab-preview.svg"
						imageAlt="The Educated Monkey linkage pointing at a product"
						cardTitle="p5 Lab"
						cardDescription="Learning p5.js by editing it: seven live sketches from the coordinate system to Perlin noise, ending with Consul the Educated Monkey — a 1916 tin toy that multiplies by pointing, because the answers are printed exactly where its linkage lands."
						:cardHeight="0"
						:tags="[
							'p5',
							'nuxt',
							'creative coding',
							'generative',
							'linkage',
							'learning',
						]"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.playground-page {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background-color: $background;
}
.playground-header {
	position: relative;
	overflow: hidden;
}

.header-content {
	position: relative;
	z-index: 1;
	text-align: center;

	.header-claim {
		max-width: 640px;
		margin: 0 auto;
	}
}

.container {
	padding-top: 1rem;
	padding-bottom: 3rem;

	.row {
		row-gap: 2rem;
	}
}
</style>
