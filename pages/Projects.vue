<template>
	<div class="projects-page">
		<ClientOnly>
			<P5Background class="header-canvas" />
		</ClientOnly>
		<div class="projects-header">
			<div class="header-content">
				<h1>Projects</h1>
				<p class="header-claim">
					Human-computer interaction, information visualization,
					e-learning — research-driven work deployed in the real
					world.
				</p>
			</div>
		</div>
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-xl-5 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/projects/reimagining-design"
						imageSrc="/img/projects/reimagining-design/infinite_canvas_3d-space.png"
						imageAlt="Reimagining Design"
						cardTitle="Reimagining Design"
						cardDescription="Award-winning master thesis investigating infinite canvas interfaces for collaborative, interactive articles. Recognised at IConCMT 2024."
						timeRange="2021 – 2023"
						:tags="[
							'word2vec',
							'information visualization',
							'HCI research',
						]"
					/>
				</div>
				<div class="col-xl-5 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/projects/osa"
						imageSrc="/img/projects/osa/osa_logo.png"
						imageAlt="OSA Logo"
						cardTitle="Online Self Assessment (OSA)"
						cardDescription="Interactive e-learning platform helping prospective students discover study programmes through self-reflection tasks and information visualisation. Deployed in TU Wien's 2024 admissions process."
						timeRange="2020 – 2024"
						:tags="['design thinking', 'vue.js', 'e-learning']"
					/>
				</div>
				<div class="col-xl-5 col-md-6 col-sm-12" v-if="false">
					<TheBaseCard
						linkTo="/projects/see-more"
						imageSrc="/img/projects/seeMore/cp_facebook_post.jpg"
						imageAlt="SeeMore Design Game"
						cardTitle="SeeMore Design Game"
						cardDescription="Project exploring how people integrate green spaces into their urban paths. The aim is to encourage people to visit destinations and reduce stress by stopping at green spaces in everyday mobility."
						:tags="[
							'design game',
							'user research',
							'urban design',
							'stress reduction',
						]"
					/>
				</div>
				<div class="col-xl-5 col-md-6 col-sm-12" v-if="false">
					<TheBaseCard
						linkTo="/projects/typing-stars"
						imageSrc="/img/projects/typing-stars/ts_game.png"
						imageAlt="Typing Stars Game"
						cardTitle="Typing Stars"
						cardDescription="Mobile game designed to improve typing skills through engaging gameplay. Players type words to control a spaceship, navigating through space and collecting stars while avoiding obstacles."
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

<style scoped lang="scss">
.projects-page {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background-color: $background;
}

.projects-header {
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
