<template>
	<div
		class="design-thinking-visual"
		aria-label="Five-step design thinking process"
	>
		<div class="design-thinking-flow">
			<div class="dt-step">
				<div class="pillar-header">
					<div class="pillar-num">1</div>
					<h4>Empathize</h4>
				</div>
				<p>
					Understand prospective students and the context around
					choosing a programme.
				</p>
			</div>
			<div class="dt-connector" aria-hidden="true"></div>
			<div class="dt-step">
				<div class="pillar-header">
					<div class="pillar-num">2</div>
					<h4>Define</h4>
				</div>
				<p>
					Translate research into clear decisions and paths forward.
				</p>
			</div>
			<div class="dt-connector" aria-hidden="true"></div>
			<div class="dt-step">
				<div class="pillar-header">
					<div class="pillar-num">3</div>
					<h4>Ideate</h4>
				</div>
				<p>
					Develop module concepts, task structures, and interaction
					ideas with stakeholders.
				</p>
			</div>
			<div class="dt-connector" aria-hidden="true"></div>
			<div class="dt-step">
				<div class="pillar-header">
					<div class="pillar-num">4</div>
					<h4>Prototype</h4>
				</div>
				<p>Build and compare technical and pedagogical variants.</p>
			</div>
			<div class="dt-connector" aria-hidden="true"></div>
			<div class="dt-step">
				<div class="pillar-header">
					<div class="pillar-num">5</div>
					<h4>Test</h4>
				</div>
				<p>
					Evaluate clarity, task flow, and technical robustness
					through user study feedback and iteration.
				</p>
			</div>
		</div>
		<div class="design-thinking-loop" aria-hidden="true">
			<span class="design-thinking-loop-line"></span>
			<span
				class="design-thinking-loop-arrow design-thinking-loop-arrow--left"
			></span>
			<span
				class="design-thinking-loop-arrow design-thinking-loop-arrow--right"
			></span>
		</div>
	</div>
</template>

<style scoped lang="scss">
.design-thinking-visual {
	margin: 1.75rem 0 0;
	padding: 1.4rem 1.4rem 1.25rem;
}

.design-thinking-flow {
	display: grid;
	grid-template-columns:
		minmax(0, 1fr) 2.4rem minmax(0, 1fr) 2.4rem minmax(0, 1fr)
		2.4rem minmax(0, 1fr) 2.4rem minmax(0, 1fr);
	gap: 0.75rem;
	align-items: stretch;

	@media (max-width: 980px) {
		grid-template-columns: 1fr;
	}
}

.dt-step {
	position: relative;
	padding: 1rem 0.95rem 0.9rem;
	border-radius: 0.7rem;
	border: 1px solid rgba($primary, 0.22);
	background: rgba($surface, 0.72);
	box-shadow: 0 10px 24px rgba(0, 0, 0, 0.05);

	h4 {
		margin: 0 0 0.45rem;
		font-size: 0.98rem;
		color: $primary;
		font-family: "Space Grotesk", sans-serif;
	}

	p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.6;
		color: $text-secondary;
	}
}

.dt-connector {
	position: relative;
	align-self: center;
	height: 2px;
	border-radius: 999px;
	background: linear-gradient(
		90deg,
		rgba($primary, 0.35),
		rgba($primary, 0.75),
		rgba($primary, 0.35)
	);

	&::before,
	&::after {
		content: "";
		position: absolute;
		top: 50%;
		width: 0.55rem;
		height: 0.55rem;
		border-top: 2px solid rgba($primary, 0.85);
		border-right: 2px solid rgba($primary, 0.85);
	}

	&::before {
		left: -0.05rem;
		transform: translateY(-50%) rotate(-135deg);
	}

	&::after {
		right: -0.05rem;
		transform: translateY(-50%) rotate(45deg);
	}

	@media (max-width: 980px) {
		display: block;
		width: 2px;
		height: 1.15rem;
		margin: -0.1rem auto;
		background: linear-gradient(
			180deg,
			rgba($primary, 0.35),
			rgba($primary, 0.75),
			rgba($primary, 0.35)
		);

		&::before,
		&::after {
			left: 50%;
			width: 0.45rem;
			height: 0.45rem;
			border-top: 2px solid rgba($primary, 0.85);
			border-right: 2px solid rgba($primary, 0.85);
		}

		&::before {
			top: 0;
			transform: translate(-50%, 0) rotate(-45deg);
		}

		&::after {
			top: auto;
			bottom: 0;
			right: auto;
			transform: translate(-50%, 0) rotate(135deg);
		}
	}
}

.design-thinking-loop {
	position: relative;
	height: 2.4rem;
	margin: 0.85rem 0 0;

	@media (max-width: 980px) {
		height: 2rem;
		margin-top: 0.9rem;
	}
}

.design-thinking-loop-line {
	position: absolute;
	inset: 0 9% 0 9%;
	border: 2px solid rgba($primary, 0.42);
	border-top: 0;
	border-radius: 0 0 1.25rem 1.25rem;
}

.design-thinking-loop-arrow {
	position: absolute;
	top: -0.05rem;
	width: 0.7rem;
	height: 0.7rem;
	border-top: 2px solid rgba($primary, 0.88);
	border-right: 2px solid rgba($primary, 0.88);
}

.design-thinking-loop-arrow--left {
	left: calc(9% - 0.35rem);
	transform: rotate(-45deg);
}

.design-thinking-loop-arrow--right {
	right: calc(9% - 0.35rem);
	transform: rotate(-45deg);
}

.pillar-header {
	display: flex;
	flex-direction: row;
	gap: 0.65rem;
}

.pillar-num {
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
	margin-bottom: 0.25rem;
}
</style>
