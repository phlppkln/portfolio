<template>
	<div class="hero-section">
		<ClientOnly>
			<P5Background class="hero-canvas" :content-refs="contentRefs" />
		</ClientOnly>
		<div class="hero-content">
			<h1 ref="nameRef" class="hero-name">Philipp Klein</h1>
			<h2 ref="titleRef" class="hero-title">HCI &amp; Design Engineer</h2>
			<p ref="subtitleRef" class="hero-subtitle">
				Interactive Systems · Information Visualization · Human-Centered
				Design
			</p>
			<p ref="taglineRef" class="hero-tagline">
				I combine research-based design and frontend engineering, from
				ideation to implementation. By using HCI principles, I aim to
				reduce cognitive load and improve the understandability of
				complex data in interactive systems.
			</p>
			<div ref="ctasRef" class="hero-ctas">
				<NuxtLink to="/projects" class="cta-button primary"
					>View Projects</NuxtLink
				>
				<NuxtLink to="/playground" class="cta-button tertiary"
					>Playground</NuxtLink
				>
				<NuxtLink to="/blog" class="cta-button tertiary">Blog</NuxtLink>
				<NuxtLink to="/about" class="cta-button secondary"
					>About</NuxtLink
				>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
const nameRef = ref<HTMLElement | null>(null);
const titleRef = ref<HTMLElement | null>(null);
const subtitleRef = ref<HTMLElement | null>(null);
const taglineRef = ref<HTMLElement | null>(null);
const ctasRef = ref<HTMLElement | null>(null);
const contentRefs = computed(() =>
	[
		nameRef.value,
		titleRef.value,
		subtitleRef.value,
		taglineRef.value,
		ctasRef.value,
	].filter((el): el is HTMLElement => el !== null)
);
</script>

<style scoped lang="scss">
.hero-section {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	background-color: $background;
	padding: 2rem;
}

.hero-canvas {
	position: absolute;
	inset: 0;
	z-index: 0;
}

.hero-content {
	position: relative;
	z-index: 1;
	text-align: center;
	max-width: 800px;
}

.hero-name {
	font-size: clamp(2.5rem, 2rem + 2vw, 3.5rem);
	font-weight: 600;
	letter-spacing: -0.01em;
	color: $primary;
	margin-bottom: 0.5rem;
}

.hero-title {
	font-size: 1.5rem;
	font-weight: normal;
	color: $secondary;
	margin-bottom: 0.25rem;
}

.hero-subtitle {
	font-size: 1rem;
	color: $text-secondary;
	margin-bottom: 1.5rem;
	font-style: italic;
}

.hero-tagline {
	font-size: 1.1rem;
	color: $text-primary;
	margin-bottom: 2rem;
	line-height: 1.6;
}

.hero-ctas {
	display: flex;
	gap: 1rem;
	justify-content: center;
	flex-wrap: wrap;
}

.cta-button {
	padding: 0.75rem 1.5rem;
	text-decoration: none !important;
	border-radius: $radius-md;
	font-weight: 600;
	font-family: "Space Grotesk", sans-serif;
	transition:
		background-color $transition-base,
		color $transition-base,
		border-color $transition-base,
		transform $transition-base,
		box-shadow $transition-base;

	&:hover {
		transform: translateY(-2px);
	}

	&.primary {
		background-color: $primary;
		color: $text-on-primary !important;
		box-shadow: $shadow-sm;

		&:hover {
			background-color: color.scale($primary, $lightness: -12%);
			box-shadow: $shadow-md;
		}
	}

	&.secondary {
		background-color: transparent;
		color: $secondary !important;
		border: 2px solid $secondary;

		&:hover {
			background-color: $secondary;
			color: $text-on-secondary !important;
			box-shadow: $shadow-md;
		}
	}

	&.tertiary {
		background-color: transparent;
		color: $text-primary !important;
		border: 2px solid $border;

		&:hover {
			border-color: $primary;
			color: $primary !important;
			box-shadow: $shadow-sm;
		}
	}
}

@media (max-width: 768px) {
	.hero-name {
		font-size: 2.5rem;
	}

	.hero-title {
		font-size: 1.3rem;
	}

	.hero-tagline {
		font-size: 1rem;
	}

	.cta-button {
		padding: 0.6rem 1.2rem;
		font-size: 0.9rem;
	}
}
</style>
