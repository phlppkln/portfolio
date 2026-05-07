<template>
	<section class="project-section review-highlight">
		<h3>Results &amp; Analysis</h3>
		<p>
			After completing all modules, participants receive a detailed
			results view. It brings together data from across the OSA: attempt
			counts and hint usage per experiment task, a summary of the personal
			questionnaire scores, and an overview of module completion. The goal
			is to let participants reflect on how they engaged with the content
			— not just whether they answered correctly, but how they got there.
		</p>
		<div class="content-placeholder">
			<strong>TODO:</strong> Add a screenshot of the results / analysis
			view. Also confirm what the results page exactly shows — e.g. does
			it include a comparison to other participants? A per-experiment
			solving-process visualisation? Update the paragraph above
			accordingly.
		</div>
	</section>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.content-placeholder {
	margin: 1rem 0;
	padding: 1rem 1.25rem;
	border: 2px dashed $secondary;
	border-radius: 0.5rem;
	background: rgba($secondary, 0.05);
	font-size: 0.9rem;
	color: $text-secondary;
	line-height: 1.6;
}

// =====================================================
// REVIEW HIGHLIGHT — remove .review-highlight from
// elements and delete this block when review is done
// =====================================================
.review-highlight {
	position: relative;
	outline: 2px dashed #e8a317;
	outline-offset: 3px;
	border-radius: 0.5rem;

	&::before {
		content: "UPDATED";
		position: absolute;
		top: -0.7rem;
		right: 0.75rem;
		z-index: 10;
		padding: 0.1rem 0.45rem;
		border-radius: 0.25rem;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		font-family: "Space Grotesk", sans-serif;
		background: #e8a317;
		color: #fff;
	}
}
// =====================================================
</style>
