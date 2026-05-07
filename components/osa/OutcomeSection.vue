<template>
	<section class="project-section">
		<h2>Outcome, Impact &amp; Future Directions</h2>
		<p>
			In 2024 the OSA was introduced as a mandatory part of the admission
			process of the Informatics Bachelor program at TU Wien and
			registered over 1,600 participants in its first official release.
		</p>

		<!-- Four Parts -->
		<div class="pillars pillars--four">
			<div class="pillar">
				<div class="pillar-header">
					<div class="pillar-num">1</div>
					<h4>About Informatics</h4>
				</div>
				<p>
					An introductory module providing an overview of the field
					and application area of informatics. Furthermore, it gives
					basic information about the study program at the TU Wien.
					Participants learn about the breadth of informatics as a
					discipline and what can be studied at the Faculty of
					Informatics at TU Wien.
				</p>
			</div>
			<div class="pillar">
				<div class="pillar-header">
					<div class="pillar-num">2</div>
					<h4>Experiments</h4>
				</div>
				<p>
					Solving everyday problems using the tools of informatics.
					While working on these tasks, participants experience how
					informatics thinks and operates. They can check for
					themselves to what extent such requirements suit them.
				</p>
				<p class="pillar-note">
					At least four of the five experiment modules must be
					completed to unlock the results.
				</p>
			</div>
			<div class="pillar">
				<div class="pillar-header">
					<div class="pillar-num">3</div>
					<h4>Personal Questionnaire</h4>
				</div>
				<p>
					<em>Fit für das Informatikstudium?!</em> — through this
					questionnaire, participants have the opportunity to learn
					about their suitability regarding the requirements of an
					informatics programme and the informatics profession. An
					additional external assessment allows participants to get
					another perspective from someone who knows them well, such
					as a friend or family member.
				</p>
			</div>
			<div class="pillar">
				<div class="pillar-header">
					<div class="pillar-num">4</div>
					<h4>Results</h4>
				</div>
				<p>
					After completing all modules of the OSA, participants find a
					detailed presentation of their results. It can be surprising
					or confirming to see what was accomplished throughout the
					OSA.
				</p>
			</div>
		</div>
	</section>
	<p>
		Though my direct involvement ended with the project phase, the work
		shaped how I think about designing for exploration and self-reflection —
		problems that sit at the intersection of interaction design, educational
		research, and engineering.
	</p>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}
.pillars {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1rem;
	margin: 1.5rem 0;

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

.pillars--four {
	grid-template-columns: repeat(2, 1fr);

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

.pillar {
	border: 1px solid $border;
	border-radius: 0.5rem;
	padding: 1.25rem 1.25rem 1rem;
	background: $background-darker;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 0.25rem;

	h3 {
		font-size: 0.95rem;
		font-weight: 700;
		color: $primary;
		margin: 0;
		font-family: "Space Grotesk", sans-serif;
	}

	p {
		font-size: 0.9rem;
		line-height: 1.65;
		color: $text-secondary;
		margin: 0.25rem 0 0;
	}
}

.pillar-header {
	display: flex;
	flex-direction: row;
	gap: 0.65rem;
}

.pillar-num {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 1.6rem;
	height: 1.6rem;
	border-radius: 50%;
	font-size: 0.8rem;
	font-weight: 700;
	background: $primary;
	color: $text-on-primary;
	flex-shrink: 0;
	margin-bottom: 0.25rem;
}

.pillar-note {
	font-size: 0.82rem !important;
	font-style: italic;
	color: $text-secondary;
	border-left: 2px solid $border;
	padding-left: 0.6rem;
	margin-top: 0.5rem !important;
}
</style>
