<template>
	<section class="project-section">
		<h2>Overall Approach</h2>
		<figure class="float-right">
			<NuxtImg
				src="/img/projects/osa/TU-Wien-Online-Self-Assessment_Home.png"
				alt="TU Wien Online Self Assessment overview"
			/>
			<figcaption>
				The OSA landing page introducing prospective students to the
				self-assessment process.
			</figcaption>
		</figure>
		<p>
			The project followed the Design Thinking process across several
			stages: a literature review, a proof of concept, expert interviews,
			a full prototype, and a user study that guided subsequent
			iterations. Moodle proved too rigid for the kind of interactive,
			self-directed experiments we had in mind, which led to the decision
			to build a custom solution.
		</p>

		<RdBackgroundCollapsible title="What is Design Thinking?" subtitle="">
			<p>
				Design thinking is a human-centered approach to innovation that
				draws from the designer's toolkit to integrate the needs of
				people, the possibilities of technology, and the requirements
				for business success. It involves understanding the user,
				challenging assumptions, and redefining problems in an attempt
				to identify alternative strategies and solutions that might not
				be instantly apparent with our initial level of understanding.
			</p>
			<p>
				The design thinking process typically consists of five stages:
				Empathize, Define, Ideate, Prototype, and Test. These stages are
				not always sequential and can often occur in parallel or be
				repeated iteratively. The goal is to foster creativity and
				innovation while keeping the user's needs at the forefront of
				the development process.
			</p>

			<OsaDesignThinkingVisual />
		</RdBackgroundCollapsible>
	</section>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.float-right {
	float: right;
	width: 40%;
	margin: 0.25rem 0 1.5rem 2rem;

	@media (max-width: 768px) {
		float: none;
		width: 100%;
		margin: 1.5rem 0;
	}

	img {
		width: 100%;
		border-radius: 0.5rem;
		box-shadow: 0rem 0rem 0.5rem gray;
		border: 0.2rem solid $primary;
	}

	figcaption {
		padding: 0.4rem 0.25rem 0;
		font-size: 0.82rem;
		color: $text-secondary;
		font-style: italic;
	}
}

.float-left {
	float: left;
	width: 40%;
	margin: 0.25rem 2rem 1.5rem 0;

	@media (max-width: 768px) {
		float: none;
		width: 100%;
		margin: 1.5rem 0;
	}

	img {
		width: 100%;
		border-radius: 0.5rem;
		box-shadow: 0rem 0rem 0.5rem gray;
		border: 0.2rem solid $primary;
	}

	figcaption {
		padding: 0.4rem 0.25rem 0;
		font-size: 0.82rem;
		color: $text-secondary;
		font-style: italic;
	}
}

:deep(.background-collapsible) {
	clear: both;
}
</style>
