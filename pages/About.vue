<template>
	<div class="about-page">
		<div class="about-header">
			<ClientOnly>
				<P5Background class="header-canvas" />
			</ClientOnly>
		</div>
		<div class="about-content">
			<h1>Hi, I'm Philipp</h1>

			<!-- Section 1: Opening / Who I Am -->
			<section class="about-section">
				<p>
					I'm an engineer, passionate about how we interact with
					digital technology and how design shapes these interactions.
					My primary focus lies on the broad area of Human-Computer
					Interaction, with a particular interest in information
					visualization and interactive data exploration.
				</p>
				<p>
					I have a background in research and development and am
					currently working as a frontend developer at a cybersecurity
					company. My work revolves around making data accessible to
					enable informed decision-making, (self-)exploration, and a
					deeper understanding of complex systems.
				</p>
				<p>
					I strive to bridge the gap between design and engineering,
					combining coding and user-centered design to create
					intuitive digital experiences.
				</p>
				<p>When I am not in front of a screen you can</p>
			</section>

			<!-- Section 2: How I Work / My Approach -->
			<section class="about-section">
				<h2>How I Work</h2>
				<p class="todo-marker">
					TODO: How do you approach a new problem? What's your
					process? (mention design thinking, research-driven, bridging
					design and engineering)
				</p>
				<p class="todo-marker">
					TODO: What makes your approach different from a pure
					designer or a pure developer?
				</p>
			</section>

			<!-- Section 3: Professional Experience -->
			<section class="about-section">
				<h2>Professional Experience</h2>
				<p class="todo-marker">
					TODO: Describe your current role as a Frontend Developer at
					a cybersecurity company. You can't share specifics due to
					confidentiality, but describe WHAT you do (e.g., building
					secure interfaces, dashboards, monitoring tools), what
					technologies you use, and what you've learned. Frame it as:
					"I build [type of interfaces] under strict confidentiality.
					I'm happy to discuss my role, responsibilities, and
					technical decisions in conversation."
				</p>
				<p class="todo-marker">
					TODO: Describe your work at TU Wien on the OSA project and
					how it shaped your approach to product design.
				</p>
			</section>

			<!-- Section 4: Education & Research Background -->
			<section class="about-section">
				<h2>Education &amp; Research</h2>
				<p class="todo-marker">
					TODO: Your Master's in Media and Human-Centered Computing —
					what did you focus on? How did your thesis (infinite canvas
					+ word2vec) shape your thinking?
				</p>
				<p class="todo-marker">
					TODO: What research areas excite you? (HCI, information
					visualization, cognitive atrophy, human-AI interaction)
				</p>
			</section>

			<!-- Section 5: What I'm Looking For / Goals -->
			<section class="about-section">
				<h2>What I'm Looking For</h2>
				<p class="todo-marker">
					TODO: What kind of work are you looking for? What role, what
					environment, what problems?
				</p>
				<p class="todo-marker">
					TODO: Where do you want to be in 2–3 years? What do you want
					to contribute to?
				</p>
			</section>

			<!-- Section 6: Interests & Values -->
			<section class="about-section">
				<h2>Interests &amp; Values</h2>
				<p class="todo-marker">
					TODO: What do you care about beyond work? What values guide
					how you work with others?
				</p>
				<p class="todo-marker">
					TODO: What's a topic you could talk about for hours?
				</p>
			</section>
		</div>

		<div class="contact-section">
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

<script setup lang="ts"></script>

<style scoped lang="scss">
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
	padding: 0 2rem;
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
	margin: 2rem auto;
	padding: 0 2rem;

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
