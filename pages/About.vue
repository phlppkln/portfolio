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
					I'm an engineer, passionate about building things that work
					without extensive and unnecessary explanations. In my work I
					focus on understanding our experience when interacting with
					digital environments and how we can improve the interactions
					to help us make sense of the world around us. This curiosity
					led me into the area of Human-Computer Interaction, with a
					particular interest in information visualization and
					interactive data exploration.
				</p>
				<p>
					Currently I am a frontend developer at a cybersecurity
					company with a focus on building user-friendly interfaces
					for a SaaS platform. Before that, I worked in a small team
					that created a modern web-based Online Self Assessment tool
					for prospective informatics students at TU Wien, where I
					also completed my Master's in Media and Human-Centered
					Computing. My thesis focused on using information
					visualization techniques to design interactive,
					collaborative content on an infinite canvas.
				</p>
				<p>
					When I am not in front of a screen there's a good chance I
					am either riding a bike or working on my bike fleet where I
					am trying to understand the 50.000th different type of
					standard on a bike.
				</p>
			</section>
		</div>

		<div ref="contactSectionRef" class="contact-section">
			<h2>Contact</h2>
			<ul>
				<li>
					<a href="mailto:klein.philipp@posteo.at"
						><i class="bi bi-envelope"></i>klein.philipp@posteo.at</a
					>
				</li>
				<li>
					<a
						href="https://www.linkedin.com/in/philipp-klein-5a98261b1/"
						target="_blank"
						><i class="bi bi-linkedin"></i>philippklein</a
					>
				</li>
				<li>
					<a href="https://github.com/phlppkln" target="_blank"
						><i class="bi bi-github"></i>phlppkln</a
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
	font-size: clamp(2rem, 1.6rem + 1.5vw, 2.5rem);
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
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		list-style: none;

		@media (max-width: 768px) {
			flex-direction: column;
			gap: 0.75rem;
		}

		li {
			display: flex;
			align-items: center;
			margin-left: 0;

			a {
				display: flex;
				align-items: center;
				gap: 0.5rem;
				padding: 0.6rem 1.1rem;
				border: 1px solid $border;
				border-radius: $radius-md;
				font-weight: 600;
				text-decoration: none;
				color: $text-primary;
				transition: border-color $transition-fast, color $transition-fast, box-shadow $transition-fast;

				i {
					font-size: 1.1rem;
					color: $primary;
					transition: color $transition-fast;
				}

				&:hover {
					border-color: $primary;
					color: $primary;
					box-shadow: $shadow-sm;

					i {
						color: $secondary;
					}
				}
			}
		}
	}
}
</style>
