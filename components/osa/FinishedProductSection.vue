<template>
	<section class="project-section">
		<h2>The Finished Product</h2>
		<p>
			The user study framework guided the design and development of three
			further experiment modules:
		</p>
		<figure class="full-width-figure">
			<NuxtImg
				src="/img/projects/osa/creating_new_module.jpg"
				alt="Creating a new OSA module"
			/>
			<figcaption>
				Creating a new module: an early design and build process behind
				OSA modules, showing how new experiment content and structure
				were crafted.
			</figcaption>
		</figure>
		<p>
			Each of the next modules was based on the same structure, but
			adapted to the specific topic and domain. The framework allowed us
			to design and implement new modules in a more efficient way, while
			still ensuring that they were engaging, informative, and
			well-structured.
		</p>
		<p>These modules followed the same structure:</p>
		<ol>
			<li>
				Introduction to the topic and its relevance to the informatics
				domain.
			</li>
			<li>If applicable a brief overview of background information.</li>
			<li>
				A first interactive assignment with a tutorial to minimize UX
				and UI confusion during the assignment.
			</li>
			<li>
				A bridge section that gives explanatory text and more advanced
				information leading to the second assignment.
			</li>
			<li>
				A second, more challenging interactive assignment. If necessary
				another tutorial is provided to assist participants before
				starting the assignment.
			</li>
			<li>
				A conclusion that presents more advanced concepts and encourages
				further exploration of the topic.
			</li>
		</ol>
	</section>
	<p>In the end the finished product comprised four interconnected parts:</p>
	<OsaPillarsSection />
	<OsaExperimentsSection />
	<OsaResultsSection />
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.full-width-figure {
	width: 100%;
	margin: 1.5rem 0;
}

.full-width-figure img {
	width: 100%;
	border-radius: 0.5rem;
	box-shadow: 0rem 0rem 0.5rem gray;
	border: 0.2rem solid $primary;
}

.full-width-figure figcaption {
	padding: 0.4rem 0.25rem 0;
	font-size: 0.82rem;
	color: $text-secondary;
	font-style: italic;
}
</style>
