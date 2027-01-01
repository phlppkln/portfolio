<template>
	<div class="nav-bar-container">
		<div class="navbar">
			<NuxtLink to="/" class="brand">
				<div class="brand-link">Philipp Klein</div>
			</NuxtLink>
			<button
				type="button"
				class="navbar-toggler"
				aria-label="Menu"
				aria-controls="main-menu"
				:aria-expanded="!isCollapsed"
				@click="toggleNavBar"
			>
				<div
					:class="{
						'toggler-icon': true,
						'toggler-icon-open': !isCollapsed,
					}"
				>
					<div></div>
				</div>
			</button>
			<div
				id="main-menu"
				class="navbar-nav"
				:class="{ 'nav-collapsed': isCollapsed }"
			>
				<NuxtLink to="/projects">
					<div class="nav-link">Projects</div>
				</NuxtLink>
				<NuxtLink to="/playground">
					<div class="nav-link">Playground</div>
				</NuxtLink>
				<NuxtLink to="/blog">
					<div class="nav-link">Blog</div>
				</NuxtLink>
				<NuxtLink to="/about">
					<div class="nav-link">About</div>
				</NuxtLink>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const isCollapsed = ref(true);
const route = useRoute();

const toggleNavBar = () => {
	isCollapsed.value = !isCollapsed.value;
};

watch(
	() => route.fullPath,
	() => {
		isCollapsed.value = true;
	}
);
</script>

<style scoped lang="scss">
.nav-bar-container {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
	padding: 1rem 0;
	position: sticky;
	top: 0;
	z-index: 100;
	background-color: rgba($background, 0.85);
	backdrop-filter: blur(8px);
	-webkit-backdrop-filter: blur(8px);
	border-bottom: 1px solid $border;
}

.navbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	width: 100%;
	max-width: 1200px;
	padding: 0 2rem;
}

.brand {
	text-decoration: none;
	flex-shrink: 0;
}

.brand-link {
	font-family: "Space Grotesk", sans-serif;
	font-weight: 600;
	font-size: 1.15rem;
	color: $text-primary;
	transition: color $transition-fast;

	&:hover {
		color: $primary;
	}

	@media screen and (max-width: 768px) {
		font-size: 1.5rem;
	}
}

.navbar-nav {
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 1rem;
	flex-wrap: nowrap;
}

.navbar-toggler {
	display: none !important;
}

.nav-link {
	position: relative;
	padding: 0.3em;
	color: $text-primary;
	font-weight: 500;
	font-size: 1rem;
	text-decoration: none;
	margin: 0 0.3rem;
	transition: color $transition-fast;

	&::after {
		content: "";
		position: absolute;
		left: 0.3em;
		right: 0.3em;
		bottom: 0.1em;
		height: 2px;
		background-color: $secondary;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform $transition-fast;
	}

	&:hover {
		cursor: pointer;
		color: $secondary;

		&::after {
			transform: scaleX(1);
		}
	}
}

a {
	text-decoration: none;

	&:hover {
		color: $secondary;
	}

	&.router-link-active .nav-link {
		color: $secondary;

		&::after {
			transform: scaleX(1);
		}
	}
}

@media (max-width: 768px) {
	.navbar {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		grid-template-areas:
			"left brand toggler"
			"nav  nav   nav";
		align-items: center;
		padding: 1rem;
		row-gap: 0.5rem;
	}

	.brand {
		grid-area: brand;
		text-align: center;
	}

	.navbar-toggler {
		grid-area: toggler;
		display: flex !important;
		align-items: center;
		justify-content: center;
		justify-self: end;
	}

	.navbar-nav {
		grid-area: nav;
		width: 100%;
		flex-direction: column;
		align-items: center;
		gap: 0;

		&.nav-collapsed {
			display: none !important;
		}
	}

	.nav-link {
		margin-top: 0.6rem;
		font-size: 1.2rem;
	}
}

.toggler-icon {
	width: 25px;
	height: 18px;
	position: relative;
	cursor: pointer;

	&::before,
	&::after {
		content: "";
		position: absolute;
		width: 100%;
		height: 3px;
		background-color: $text-primary;
		left: 0;
		transition: all 0.3s ease;
	}

	&::before {
		top: 0;
	}

	& > div {
		position: absolute;
		width: 100%;
		height: 3px;
		background-color: $text-primary;
		top: 50%;
		left: 0;
		transform: translateY(-50%);
		transition: all 0.3s ease;
	}

	&::after {
		bottom: 0;
	}
}

.toggler-icon-open {
	&::before {
		top: 50%;
		transform: translateY(-50%) rotate(45deg);
	}

	& > div {
		transform: translateY(-50%) scaleX(0);
		opacity: 0;
	}

	&::after {
		bottom: 50%;
		transform: translateY(50%) rotate(-45deg);
	}
}
</style>
