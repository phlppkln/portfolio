<template>
	<div class="blog-page">
		<ClientOnly>
			<P5Background class="header-canvas" />
		</ClientOnly>
		<div class="blog-header">
			<div class="header-content">
				<h1>Blog</h1>
				<p class="header-claim">
					Notes on interface design, information overload, and the
					process behind this portfolio.
				</p>
			</div>
		</div>

		<div class="entries">
			<NuxtLink to="/blog/information-overload" class="entry-link">
				<article class="entry-card">
					<p class="entry-meta">Essay · HCI · Information design</p>
					<h2>Information Overload</h2>
					<p>
						A closer look at how overload emerges in digital
						products, why it is a design problem, and which
						countermeasures help reduce cognitive load.
					</p>
					<div class="entry-tags">
						<span class="tag">cognitive load</span>
						<span class="tag">HCI</span>
						<span class="tag">information design</span>
					</div>
				</article>
			</NuxtLink>

			<a
				href="/Int_Cont_E_learning.pdf"
				target="_blank"
				rel="noopener"
				class="entry-link"
			>
				<article class="entry-card">
					<p class="entry-meta">Paper · E-learning · PDF</p>
					<h2>Interactive Content in E-Learning</h2>
					<p>
						A paper on how interactive content can support learning,
						engagement, and comprehension in digital educational
						environments.
					</p>
					<div class="entry-tags">
						<span class="tag">e-learning</span>
						<span class="tag">interaction design</span>
						<span class="tag">education</span>
					</div>
				</article>
			</a>

			<NuxtLink to="/blog/portfolio-creation" class="entry-link">
				<article class="entry-card">
					<p class="entry-meta">
						Process note · AI-assisted development
					</p>
					<h2>Portfolio Creation Process</h2>
					<p>
						Reflections on building this portfolio, using AI tools
						without letting them flatten the design process, and
						what mattered in practice.
					</p>
					<div class="entry-tags">
						<span class="tag">portfolio</span>
						<span class="tag">AI tooling</span>
						<span class="tag">design process</span>
					</div>
				</article>
			</NuxtLink>
		</div>
	</div>
</template>

<style scoped lang="scss">
.blog-page {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	background-color: $background;
	min-height: 100%;
}

.blog-header {
	position: relative;
	overflow: hidden;
	text-align: center;
}

.header-content {
	position: relative;
	z-index: 1;
	max-width: 900px;
	padding: 0 1rem;
}

.header-claim {
	color: $text-secondary;
	font-size: 1.1rem;
	margin: 0 auto 2rem;
	max-width: 700px;
}

.entries {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 1.5rem;
	width: min(1100px, calc(100% - 2rem));
	margin: 0 auto 3rem;

	@media (max-width: 1000px) {
		grid-template-columns: 1fr;
	}
}

.entry-link {
	text-decoration: none !important;
	color: inherit !important;
}

.entry-card {
	height: 100%;
	padding: 1.5rem;
	background-color: $surface;
	border: 1px solid $border;
	border-top: 3px solid $primary;
	transition:
		transform 0.2s ease,
		border-color 0.2s ease,
		box-shadow 0.2s ease;

	&:hover {
		transform: translateY(-3px);
		border-top-color: $secondary;
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
	}

	h2 {
		padding-top: 0 !important;
		margin-bottom: 0.75rem;
		font-size: 1.5rem !important;
	}

	p:last-of-type {
		margin-bottom: 1rem;
	}
}

.entry-meta {
	font-size: 0.8rem;
	letter-spacing: 0.05em;
	text-transform: uppercase;
	color: $text-secondary;
	margin-bottom: 0.75rem;
}

.entry-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.tag {
	display: inline-block;
	padding: 0.2rem 0.65rem;
	font-size: 0.75rem;
	font-weight: 600;
	background-color: $background-darker;
	color: $text-primary;
	border: 1px solid $border;
	border-radius: 999px;
}
</style>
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
