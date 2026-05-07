<template>
	<section class="project-section">
		<h2>User Study</h2>
		<p>
			To validate the interaction and instructional design of the OSA
			early, a user study was conducted with 28 computer science students,
			who were given access to the OSA prototype.
		</p>
		<p>
			The study focused on whether participants understood the assignment
			flow, which teaching approach they preferred, and where they
			encountered problems while solving interactive tasks.
		</p>

		<figure class="float-right">
			<NuxtImg
				src="/img/projects/osa/user_study.png"
				alt="TU Wien Online Self Assessment User Study"
			/>
			<figcaption>
				The OSA landing page with integrated user study feedback
				information.
			</figcaption>
		</figure>

		<h3>Methodology</h3>
		<p>
			Participants completed both modules — the exploration-first
			<em>Sortieren mit System</em> and the explanation-first
			<em>Mit Sicherheit</em> — and rated each separately before comparing
			them directly. Feedback was collected through questionnaires
			embedded directly in the OSA, capturing quantitative ratings and
			free-text comments at the moment participants experienced each part.
		</p>
		<h3>Key Findings</h3>
		<p>
			In <em>Sortieren mit System</em>, participants frequently
			highlighted the algorithm-creation task as a strong and motivating
			element. This indicates that the module successfully communicates
			its core goal: introducing algorithmic thinking, especially in the
			second assignment. At the same time, multiple participants reported
			lacking orientation and feeling lost during parts of the module,
			particularly in the first assignment where the intended path was not
			always clear.
		</p>
		<p>
			In <em>Mit Sicherheit</em>, participants more often described the
			experience as informative and well-guided. They especially valued
			the explanations and perceived the assignments as a practical
			extension of the previously introduced concepts, for example
			asymmetric encryption.
		</p>

		<p>
			The comparison suggests that effective modules require both: clear
			explanatory text and meaningful, interactive self-exploration. Pure
			exploration without enough framing increases the risk that
			participants lose orientation.
		</p>
		<figure class="float-right">
			<NuxtImg
				src="/img/projects/osa/user_study_analysis_overview.png"
				alt="User study analysis overview"
			/>
			<figcaption>
				User study analysis overview: how feedback from the study was
				abstracted into a framework for future module design and
				improvements to the existing OSA modules.
			</figcaption>
		</figure>

		<h3>From Feedback to Framework</h3>
		<p>
			Qualitative comments were grouped into recurring themes across all
			modules, moving from individual remarks about specific screens to a
			reusable set of design principles — covering introductions, task
			framing, feedback timing, and module progression.
		</p>

		<h3>Limitations</h3>
		<p>
			The study cohort consisted of computer science students. As a
			result, participants already had background knowledge in parts of
			the tested topics, which limits how directly the findings can be
			generalized to all prospective students.
		</p>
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
</style>
