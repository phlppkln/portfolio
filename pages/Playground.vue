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
						linkTo="/playground/radialMenu"
						imageAlt="Radial Menu"
						cardTitle="Radial Menu"
						cardDescription="Experimenting with radial menus to improve user experience by adding more interactivity."
						:cardHeight="0"
						:tags="[
							'nuxt',
							'vue',
							'ui design',
							'ux design',
							'interactivity',
						]"
					/>
				</div>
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
						linkTo="/playground/ai-portfolio"
						imageAlt="This Portfolio — Built with AI"
						cardTitle="This Portfolio — Built with AI"
						cardDescription="Meta-exploration: this portfolio was restructured and updated with the help of an AI coding assistant, exploring how human-AI collaboration can accelerate creative development workflows."
						:cardHeight="0"
						:tags="[
							'ai-assisted development',
							'github copilot',
							'nuxt',
							'vue',
							'meta',
						]"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/gaussian-blur"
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
						imageSrc="/img/playground/wifi.svg"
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
						linkTo="/playground/see-more"
						imageSrc="/img/projects/seeMore/cp_facebook_post.jpg"
						imageAlt="SeeMore Design Game"
						cardTitle="SeeMore Design Game"
						cardDescription="Design game exploring how people integrate green spaces into their urban paths. Players visited destinations and reduced stress by stopping at fictional green spaces, revealing insights about urban path choices."
						:cardHeight="0"
						:tags="[
							'design game',
							'user research',
							'urban design',
							'stress reduction',
						]"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/playground/typing-stars"
						imageSrc="/img/projects/typing-stars/ts_game.png"
						imageAlt="Typing Stars Game"
						cardTitle="Typing Stars"
						cardDescription="Mobile game designed to improve typing skills through engaging gameplay. Players type words to control a spaceship, navigating through space and collecting stars while avoiding obstacles."
						:cardHeight="0"
						:tags="[
							'mobile game',
							'android',
							'java',
							'game design',
							'user testing',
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
}
</style>
