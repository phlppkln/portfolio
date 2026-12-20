<template>
	<div class="container article-page">
		<h1>The Cost of Ideation</h1>
		<div class="h1-subtitle">
			Generating options got cheap. Deciding between them did not.
		</div>

		<div class="page-summary">
			<div class="page-summary-tldr">tl;dr</div>
			<p>
				Ideation used to be expensive, and that expense did useful work:
				it forced commitment early and made the thinking happen while
				you sketched. Now that options are nearly free to produce, the
				cost has not disappeared — it has moved downstream to judgment,
				where it is harder to see, harder to schedule, and much easier
				to postpone.
			</p>
		</div>

		<section>
			<h2>Ideation used to pay for itself</h2>
			<p>
				There is a file in this repository called
				<code>internetUsageDesigns.tldr</code>. It is 831 KB and
				contains 436 hand-drawn strokes on a single canvas: chart
				layouts, axis treatments, filter arrangements, all sketched
				before any of it existed in code.
			</p>
			<p>
				Every one of those strokes cost something. Not much
				individually, but enough that drawing a variant meant deciding
				it was worth drawing. That is the part worth noticing. The
				expense was not overhead attached to the thinking — the expense
				<em>was</em> the thinking. By the time a sketch existed, I had
				already argued with it, because making it slowly is a way of
				looking at it closely.
			</p>
		</section>

		<section>
			<h2>What got cheap, and what didn't</h2>
			<p>
				Generation has since collapsed to roughly zero. I can ask for
				twenty layout directions and have them in a minute, and each one
				will be plausible, coherent, and defensible. What has not
				collapsed is evaluation. Judging twenty options is not twenty
				times the work of judging one — it is worse than that, because
				the options have to be held against each other, and holding
				things against each other is exactly the operation that human
				working memory is worst at.
			</p>
			<p>
				I wrote in
				<NuxtLink to="/blog/information-overload"
					>Information Overload</NuxtLink
				>
				that overload happens when the effort required to interpret a
				system exceeds the attention available for it, and that systems
				tend to make accumulation easier than reduction. A wall of forty
				generated variants is that same failure, self-inflicted, at the
				start of a project instead of the end. The generator has no
				opinion. It cannot tell you which of its outputs is the one that
				survives contact with the actual problem, and it will happily
				produce another twenty if you ask.
			</p>
		</section>

		<section>
			<h2>The bill arrives later</h2>
			<p>
				The internet-usage experiment in the playground is the honest
				version of this. Behind it sit 831 KB of ideation. In front of
				it, still visible on the live page, is a to-do list with six
				items, two of them done:
			</p>
			<div class="ledger">
				<div class="ledger-col">
					<div class="ledger-label">Ideation</div>
					<div class="ledger-value">436</div>
					<div class="ledger-note">strokes, one canvas</div>
				</div>
				<div class="ledger-col">
					<div class="ledger-label">Shipped</div>
					<div class="ledger-value">2 / 6</div>
					<div class="ledger-note">
						legend, tooltip, filter and continents still open
					</div>
				</div>
			</div>
			<p>
				That gap is not a discipline problem. It is what happens when
				the pleasant half of the work is also the cheap half. Divergence
				produces artefacts immediately and feels productive the entire
				time. Convergence produces a single decision, usually looks like
				nothing, and is the only part that gets you a finished thing. If
				you never price convergence into the plan, it does not get done
				— it just gets deferred, and the deferral is published.
			</p>
		</section>

		<section>
			<h2>What has actually helped</h2>
			<p>Three things, none of them clever:</p>
			<p>
				<strong>Decide the discard rule before generating.</strong> Not
				"let's see what comes out", but "I am keeping one, and the
				criterion is whether someone can read a trend off it without a
				legend". Written down first, the criterion survives the
				seduction of a nice-looking option. Written down afterwards, it
				gets bent to fit whichever option I have grown attached to.
			</p>
			<p>
				<strong>Keep the decision, not the options.</strong> The
				artefact worth storing is the sentence explaining why the other
				nineteen lost. Keeping all twenty guarantees the argument gets
				reopened every time the file is touched, at full cost, with none
				of the original context.
			</p>
			<p>
				<strong>Make convergence a deliverable.</strong> The MONICET
				explorer in the playground works because the framing came first:
				three directions, each with a stated question, a stated entry
				point, and a stated visual variable. Three survivors of an
				explicit selection, not three options left open because choosing
				was uncomfortable. The convergence is the thing on the page.
			</p>
		</section>

		<section>
			<h2>The part that is actually lost</h2>
			<p>
				There is a quieter cost underneath all of this. When ideas were
				expensive, producing one required you to understand the problem
				well enough to commit — the understanding was a by-product of
				the friction. Cheap generation removes the friction and the
				by-product with it. You end up holding twenty good options and
				no developed opinion about the problem they are supposed to
				solve, which is a genuinely worse position than holding one
				mediocre option you understand completely.
			</p>
			<p>
				So the honest accounting is not that ideation became free. It is
				that the invoice stopped arriving at the start of the project,
				where it was visible and forcing, and started arriving in the
				middle, disguised as indecision. The cost was never the ideas.
				It was the commitment, and that still has to be paid by someone
				who is willing to throw the rest away.
			</p>
		</section>
	</div>
</template>

<style scoped lang="scss">
.article-page {
	padding-bottom: 3rem;
	max-width: 900px;
}

code {
	font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
	font-size: 0.9em;
	color: $primary;
}

.ledger {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 1rem;
	margin: 1.5rem 0 1.75rem;

	@media (max-width: 600px) {
		grid-template-columns: 1fr;
	}
}

.ledger-col {
	padding: 1rem 1.25rem;
	background-color: $surface;
	border: 1px solid $border;
	border-left: 0.2rem solid $secondary;
	border-radius: $radius-md;
}

.ledger-label {
	font-size: 0.75rem;
	font-weight: 700;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: $text-secondary;
}

.ledger-value {
	font-family: "Space Grotesk", sans-serif;
	font-size: 2rem;
	font-weight: 700;
	line-height: 1.2;
	color: $primary;
}

.ledger-note {
	font-size: 0.85rem;
	color: $text-secondary;
}
</style>
