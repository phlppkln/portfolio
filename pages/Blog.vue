<template>
	<div class="blog-page">
		<ClientOnly>
			<P5Background class="header-canvas" />
		</ClientOnly>
		<div class="blog-header">
			<div class="header-content">
				<h1>Blog</h1>
				<p class="header-claim">
					Thoughts, notes, and explorations on design, data, and
					creativity. This is where I share ideas, document processes,
					and reflect on projects.
				</p>
			</div>
		</div>
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/blog/ai-enshittification"
						imageAlt="AI Enshittification"
						cardTitle="AI Enshittification"
						cardDescription="Exploring AI-empowered enshittification and its implications on various aspects of technology and society."
						:cardHeight="0"
					/>
				</div>
				<div class="col-xl-4 col-md-6 col-sm-12">
					<TheBaseCard
						linkTo="/blog/ai-enshittification"
						imageAlt=""
						cardTitle="AI Enshittification"
						cardDescription="Exploring AI-empowered enshittification and its implications on various aspects of technology and society."
						:cardHeight="0"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.blog-page {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background-color: $background;
}
.blog-header {
	position: relative;
	overflow: hidden;
}

.header-content {
	position: relative;
	z-index: 1;
	text-align: center;
}
</style>
