<template>
	<section class="project-section">
		<h3>Results &amp; Analysis</h3>
		<p>
			After completing all modules, participants receive a detailed
			results view. Depending on the experiment, it shows information such
			as how many attempts were needed and whether hints were used to give
			participants insight into where they struggled or succeeded.
			Alongside this, the results include scores from the FiT-I
			questionnaire. Together, these two data sources let participants
			reflect not just on what they achieved, but on how they engaged with
			the content.
		</p>

		<div class="results-grid">
			<div class="results-col">
				<figure>
					<NuxtImg
						src="/img/projects/osa/sorting_result1.png"
						alt="Sorting experiment results — attempt counts and hint usage, part 1"
					/>
					<figcaption>
						Sorting task results: attempt counts and hint usage per
						participant for the first sorting experiment.
					</figcaption>
				</figure>
				<figure>
					<NuxtImg
						src="/img/projects/osa/sorting_result2.png"
						alt="Sorting experiment results — attempt counts and hint usage, part 2"
					/>
					<figcaption>
						Sorting task results: attempt counts and hint usage per
						participant for the second sorting experiment.
					</figcaption>
				</figure>
			</div>
			<div class="results-col">
				<figure>
					<NuxtImg
						src="/img/projects/osa/fiti-result.png"
						alt="FiTI questionnaire results — participants' self-reported answers and the optional 'Fremdeinschätzung'"
					/>
					<figcaption>
						FiTI flow questionnaire results: participants'
						self-reported answers and the optional
						"Fremdeinschätzung".
					</figcaption>
				</figure>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.results-grid {
	display: flex;
	flex-direction: row;
	align-items: flex-start;
	gap: 1rem;
	margin: 1.5rem 0;

	@media (max-width: 600px) {
		flex-direction: column;
	}
}

.results-col {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 1rem;

	figure {
		margin: 0;
	}

	figure img {
		width: 100%;
		border-radius: 0.5rem;
		box-shadow: 0rem 0rem 0.5rem gray;
		border: 0.2rem solid $primary;
	}

	figure figcaption {
		padding: 0.4rem 0.25rem 0;
		font-size: 0.82rem;
		color: $text-secondary;
		font-style: italic;
	}
}
</style>
