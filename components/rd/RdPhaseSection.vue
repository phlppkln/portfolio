<template>
	<section class="project-section phase-section">
		<h4 class="phase-heading">
			<span class="phase-num">{{ num }}</span>
			<slot name="title" />
		</h4>
		<div class="phase-layout">
			<NuxtImg class="phase-image" :src="imageSrc" :alt="imageAlt" />
			<slot />
		</div>
	</section>
</template>

<script setup lang="ts">
defineProps<{
	num: number | string;
	imageSrc: string;
	imageAlt: string;
}>();
</script>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.phase-section {
	border-left: 3px solid $border;
	padding-left: 1.25rem;
	margin-left: 0.25rem;
}

.phase-heading {
	display: flex;
	align-items: center;
	gap: 0.65rem;
	font-size: 1.1rem;
	font-weight: 700;
	color: $text-primary;
	margin-bottom: 1rem;
	font-family: "Space Grotesk", sans-serif;
}

.phase-num {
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
}

.phase-layout {
	display: grid;
	grid-template-columns: 380px 1fr;
	gap: 1.5rem;
	align-items: start;

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

.phase-image {
	width: 100%;
	border-radius: 0.5rem;
	border: 0.15rem solid $primary;
	box-shadow: 0 0 0.5rem rgba(0, 0, 0, 0.12);
}
</style>
