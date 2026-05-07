<template>
	<div class="flowchart-collapsible" :class="{ 'is-open': flowchartOpen }">
		<div
			class="flowchart-peek-body"
			@click="!flowchartOpen && (flowchartOpen = true)"
		>
			<OsaFeedbackFlowChart />
		</div>
		<button
			class="flowchart-expand-btn"
			@click="flowchartOpen = !flowchartOpen"
		>
			{{ flowchartOpen ? "Collapse diagram" : "View full diagram" }}
		</button>
	</div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const flowchartOpen = ref(false);
</script>

<style scoped lang="scss">
.flowchart-collapsible {
	margin: 1.25rem 0;
	border: 1px solid $border;
	border-radius: 0.5rem;
	overflow: hidden;
}

.flowchart-peek-body {
	max-height: 155px;
	overflow: hidden;
	transition: max-height 0.4s ease;
	position: relative;
	cursor: pointer;

	&::after {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 80px;
		background: linear-gradient(to bottom, transparent, $background);
		pointer-events: none;
		transition: opacity 0.3s;
	}

	.is-open & {
		max-height: 1200px;
		cursor: default;

		&::after {
			opacity: 0;
		}
	}
}

.flowchart-expand-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
	padding: 0.55rem;
	border: none;
	border-top: 1px solid $border;
	background: $background-darker;
	color: $primary;
	font-size: 0.83rem;
	font-family: "Space Grotesk", sans-serif;
	font-weight: 600;
	cursor: pointer;
	transition: background 0.15s;

	&:hover {
		background: $border;
	}
}
</style>
