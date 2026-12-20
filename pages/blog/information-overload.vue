<template>
	<div class="container article-page">
		<h1>Information Overload</h1>
		<div class="h1-subtitle">
			Causes, consequences, and design strategies for reducing cognitive
			load in digital systems
		</div>

		<div class="page-summary">
			<div class="page-summary-tldr">tl;dr</div>
			<p>
				Information overload is not just a matter of showing “too much”
				content. It happens when the effort required to interpret a system
				exceeds a person's available attention, time, or context. Good
				interface design reduces that mismatch.
			</p>
		</div>

		<section>
			<h2>Why it matters</h2>
			<p>
				Digital products constantly turn behavior, content, and system
				state into information. The design challenge is not whether to show
				information, but how much to surface at once, how to structure it,
				and how to make its relevance legible.
			</p>
			<p>
				When a UI demands too much interpretation, comparison, or memory,
				people lose confidence and miss what actually matters. In HCI, that
				makes overload a design problem as much as a technical one.
			</p>
		</section>

		<section>
			<h2>What creates overload</h2>
			<p>
				Common causes include dense interfaces, weak hierarchy, irrelevant
				signals mixed with important ones, and time pressure. Overload can
				also be self-inflicted when systems make it easier to accumulate
				information than to reduce or organize it.
			</p>
			<p>
				The key pattern is simple: people are asked to process more than
				the current situation allows.
			</p>
		</section>

		<section>
			<h2>Design responses</h2>
			<p>
				The most useful countermeasures are usually structural rather than
				cosmetic: clearer hierarchy, progressive disclosure, better
				grouping, stronger defaults, and visualizations that expose
				patterns instead of raw volume.
			</p>
			<p>
				Reducing overload does not always mean showing less. Sometimes it
				means encoding relationships more clearly so people can understand
				more with less effort.
			</p>
		</section>

		<section class="resource-link">
			<h2>Full paper</h2>
			<p>
				The original paper is available as a PDF:
				<a href="/Information_Overload.pdf" target="_blank" rel="noopener"
					>Information_Overload.pdf</a
				>
			</p>
		</section>
	</div>
</template>

<style scoped lang="scss">
.article-page {
	padding-bottom: 3rem;
	max-width: 900px;
}

.resource-link {
	padding-top: 1rem;
	border-top: 1px solid $border;
}
</style>
