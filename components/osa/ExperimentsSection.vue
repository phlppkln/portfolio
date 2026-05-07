<template>
	<!-- Experiments -->
	<section class="project-section">
		<h3>Experiments</h3>
		<p>
			The experiments form the main part of the OSA. Each experiment
			interactively shows prospective students a specific representative
			topic of the informatics study programme and professional field.
			They serve to inform applicants about content and activities in
			everyday study life through interactive tasks and further
			information. The tasks are designed so that it is always possible to
			complete them — after multiple incorrect attempts, the correct
			solution is displayed.
		</p>
		<p>The following experiments were created for the OSA:</p>

		<RdBackgroundCollapsible
			title="Variablen"
			subtitle="Variables as fundamental building blocks of programming"
		>
			<p>
				Variables are fundamental building blocks of programming —
				storage locations in a computer's working memory where values
				can be stored, retrieved, and changed at runtime.
			</p>
			<p>
				The module introduces variables through a character named Alex
				and visual containers that make the concept tangible.
				Participants learn how variables are declared and used in code,
				and solve two interactive tasks: assigning values to variables,
				then swapping the contents of variables using a spice jar
				puzzle.
			</p>
			<div class="experiment-screenshots">
				<figure>
					<NuxtImg
						src="/img/projects/osa/variables-intro.png"
						alt="Variablen module introduction screen with Alex character and variable containers"
					/>
					<figcaption>
						Introduction: variables visualised as named containers
						with the guide character Alex.
					</figcaption>
				</figure>
				<figure>
					<NuxtImg
						src="/img/projects/osa/variables-assignment2.png"
						alt="Variablen task 2: Das vierte Glas — swap spice jar variables puzzle"
					/>
					<figcaption>
						Task 2 <em>Das vierte Glas</em>: participants swap the
						contents of variable containers — a hands-on
						introduction to the swap pattern in programming.
					</figcaption>
				</figure>
			</div>
		</RdBackgroundCollapsible>

		<RdBackgroundCollapsible
			title="Mit Sicherheit"
			subtitle="Encryption methods and how they are applied in informatics"
		>
			<p>
				This module explores encryption — one of the most practically
				relevant topics in informatics. Participants learn how symmetric
				and asymmetric encryption work and why they matter.
			</p>
			<p>
				Storytelling is used to frame both tasks: the first has
				participants decrypt an intercepted message to catch a criminal
				(<em>Das Versteck</em>); the second has them set up an encrypted
				channel between two friends using asymmetric keys
				(<em>Geheimniskrämer:innen</em>).
			</p>
			<div class="experiment-screenshots">
				<figure>
					<NuxtImg
						src="/img/projects/osa/mit_sicherheit_assign1.png"
						alt="Mit Sicherheit task 1: Das Versteck — substitution cipher decryption interface"
					/>
					<figcaption>
						Task 1 <em>Das Versteck</em>: participants decode a
						substitution cipher to find a hidden location.
					</figcaption>
				</figure>
				<figure>
					<NuxtImg
						src="/img/projects/osa/mit_sicherheit_assign2.png"
						alt="Mit Sicherheit task 2: Geheimniskrämer:innen — asymmetric key assignment"
					/>
					<figcaption>
						Task 2 <em>Geheimniskrämer:innen</em>: participants
						assign public and private keys to establish an encrypted
						communication channel.
					</figcaption>
				</figure>
			</div>
		</RdBackgroundCollapsible>

		<RdBackgroundCollapsible
			title="Datenbanken"
			subtitle="Fundamentals of databases and SQL"
		>
			<p>
				Databases are central to how software systems store and retrieve
				structured information. This module introduces the fundamentals
				of relational databases and SQL — including querying, filtering,
				and modifying data — through hands-on tasks that require no
				prior knowledge.
			</p>

			<div class="experiment-screenshots">
				<figure>
					<NuxtImg
						src="/img/projects/osa/datenbanken_intro.png"
						alt="Datenbanken task 1: SQL query interface"
					/>
					<figcaption>
						In Datenbanken, a story contextualizes the content
						across the experiment. This narrative approach helps to
						make the abstract concepts of databases and SQL more
						relatable and engaging for participants.
					</figcaption>
				</figure>
				<figure>
					<NuxtImg
						src="/img/projects/osa/datenbanken_assign1.png"
						alt="Datenbanken task 1: SQL query interface"
					/>
					<figcaption>
						Task 1 <em>Datenbanken</em>: participants write
						introductory SQL queries to retrieve data from the
						database.
					</figcaption>
				</figure>
			</div>
		</RdBackgroundCollapsible>

		<RdBackgroundCollapsible
			title="Graphen"
			subtitle="Structured representation of complex data through graphs"
		>
			<p>
				Graphs let us represent and reason about connected data — a
				concept that appears across almost every area of informatics.
				This module introduces graph types, directionality, and cycle
				detection through an interactive graph-building interface.
			</p>
			<p>
				Participants start by constructing graphs from scratch in a
				guided tutorial, then apply what they learned to identify all
				cycles in a given graph in the second task.
			</p>
			<div class="experiment-screenshots">
				<figure>
					<NuxtImg
						src="/img/projects/osa/graphs-tutorial.png"
						alt="Graphen interactive tutorial: adding nodes and edges to build a graph"
					/>
					<figcaption>
						Tutorial: participants build a graph step by step by
						adding nodes and directed edges.
					</figcaption>
				</figure>
				<figure>
					<NuxtImg
						src="/img/projects/osa/graphs-assignment2.png"
						alt="Graphen task 2: identify all cycles in a graph"
					/>
					<figcaption>
						Task 2: participants identify all cycles in a directed
						graph — applying their understanding of graph traversal.
					</figcaption>
				</figure>
			</div>
		</RdBackgroundCollapsible>

		<RdBackgroundCollapsible
			title="Sortieren mit System"
			subtitle="Teaching a computer how to sort"
		>
			<p>
				Sorting algorithms are among the most classic topics in computer
				science education. This module introduces algorithmic thinking
				through hands-on sorting — without explaining the algorithm
				upfront. Participants first sort cards manually using peek and
				pin controls, then construct a sorting algorithm from scratch.
			</p>
			<div class="experiment-screenshots experiment-screenshots--single">
				<figure>
					<NuxtImg
						src="/img/projects/osa/sortieren_mit_system.png"
						alt="Sortieren mit System: card-sorting interface with peek and pin controls"
					/>
					<figcaption>
						Task 1: participants sort a sequence of cards using a
						minimal set of allowed operations — peeking at values
						and pinning cards in place.
					</figcaption>
				</figure>
			</div>
		</RdBackgroundCollapsible>
	</section>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

// --- Experiment screenshots grid (inside collapsibles) ---
.experiment-screenshots {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 1rem;
	margin-top: 1.25rem;

	@media (max-width: 640px) {
		grid-template-columns: 1fr;
	}

	figure {
		margin: 0;
	}

	img {
		width: 100%;
		border-radius: 0.4rem;
		border: 0.15rem solid $border;
		box-shadow: 0 0 0.4rem rgba(0, 0, 0, 0.1);
		display: block;
	}

	figcaption {
		margin-top: 0.35rem;
		font-size: 0.8rem;
		color: $text-secondary;
		font-style: italic;
		line-height: 1.5;
	}
}

.experiment-screenshots--single {
	grid-template-columns: 1fr;
	max-width: 520px;
}

// --- Content placeholder (for TODOs) ---
.content-placeholder {
	margin: 1rem 0;
	padding: 1rem 1.25rem;
	border: 2px dashed $secondary;
	border-radius: 0.5rem;
	background: rgba($secondary, 0.05);
	font-size: 0.9rem;
	color: $text-secondary;
	line-height: 1.6;
}
</style>
