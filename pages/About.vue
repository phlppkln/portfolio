<template>
	<div class="about-page">
		<ClientOnly>
			<P5Background class="header-canvas" :content-refs="contentRefs" />
		</ClientOnly>
		<div ref="aboutContentRef" class="about-content">
			<h1 ref="headingRef">Hi, I'm Philipp</h1>

			<!-- Section 1: Opening / Who I Am -->
			<section ref="aboutSectionRef" class="about-section">
				<p>
					I'm an engineer focused on how people make sense of complex
					digital environments, and how better-designed interactions
					can improve that experience. That curiosity led me into
					Human-Computer Interaction, with a focus on information
					visualization and interactive data exploration.
				</p>
				<p>
					I'm currently a Frontend Engineer at a cybersecurity
					company, building interfaces for a SaaS platform.
					Previously, I helped build a web-based Online Self
					Assessment tool for prospective informatics students at TU
					Wien, where I also completed my Master's in Media and
					Human-Centered Computing. My award-winning thesis explored
					information visualization techniques for interactive,
					collaborative content on an infinite canvas.
				</p>
				<p>
					Outside of work, I'm usually on a bike — riding it, or
					slowly learning every one of its thousands of standardized
					parts.
				</p>
			</section>
		</div>

		<div ref="contactSectionRef" class="contact-section">
			<h2>Contact</h2>
			<ul>
				<li>
					<i class="bi bi-envelope"></i>
					<a href="mailto:klein.philipp@posteo.at"
						>klein.philipp@posteo.at</a
					>
				</li>
				<li>
					<i class="bi bi-linkedin"></i>
					<a
						href="https://www.linkedin.com/in/philipp-klein-5a98261b1/"
						target="_blank"
						>philippklein</a
					>
				</li>
				<li>
					<i class="bi bi-github"></i>
					<a href="https://github.com/phlppkln" target="_blank"
						>phlppkln</a
					>
				</li>
			</ul>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const headingRef = ref<HTMLElement | null>(null);
const aboutContentRef = ref<HTMLElement | null>(null);
const aboutSectionRef = ref<HTMLElement | null>(null);
const contactSectionRef = ref<HTMLElement | null>(null);

const contentRefs = computed(() =>
	[
		headingRef.value,
		aboutContentRef.value,
		aboutSectionRef.value,
		contactSectionRef.value,
	].filter((el): el is HTMLElement => el !== null)
);
</script>

<style scoped lang="scss">
.about-page {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background-color: $background;
}
h1 {
	font-size: 2.5rem !important;
	margin-bottom: 1rem;
}
.about-header {
	position: relative;
	overflow: hidden;
}

.header-content {
	position: relative;
	z-index: 1;
	text-align: center;
	padding: 1rem 0;
}

.about-content {
	max-width: 800px;
	margin: 0 auto;
	display: flex;
	flex-direction: column;
	gap: 0;
}

.about-section {
	margin-bottom: 1rem;
}

.contact-section {
	display: flex;
	flex-direction: column;
	align-items: center;

	h2 {
		margin-bottom: 1rem;
	}

	ul {
		display: flex;
		flex-direction: row;
		gap: 2rem;
		list-style: none;

		@media (max-width: 768px) {
			flex-direction: column;
			gap: 1rem;
		}

		li {
			display: flex;
			align-items: center;
			gap: 0.5rem;

			i {
				font-size: 1.1rem;
				color: $primary;
			}

			&:hover {
				i {
					color: $secondary;
				}
			}
		}
	}
}
</style>
