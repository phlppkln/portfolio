<template>
	<div class="container">
		<h1>Online Self Assessment (OSA)</h1>
		<div class="h1-subtitle">
			A Study-Choice Support Tool for Prospective Students at TU Wien
		</div>

		<p class="project-meta">
			TU Wien &middot; Development, Design, Research &middot; 2020 – 2024
		</p>

		<p class="project-hook">
			Prospective students often choose study programmes based on limited
			information such as brochures and open days — and then drop out when
			reality doesn't match expectations. The OSA is TU Wien's answer to
			that gap: an interactive self-assessment that lets you experience a
			programme before committing to it. I designed and built it from the
			first proof of concept to a platform that supported over 1,600
			registrations in its first official release as a mandatory part of
			the admission process of the informatics study program.
		</p>

		<!-- Motivation -->
		<section class="project-section">
			<h2>Motivation</h2>
			<p>
				The OSA addresses a question I find very interesting: how do you
				design an experience that promotes self-reflection through
				interactive exploration of new domains, rather than describing
				and testing what has been read or already known? Most online
				assessments tell you if you're right or wrong. Especially
				important decisions like choosing a study programme can have
				long-term consequences. The OSA was meant to support prospective
				students explore their interests and reactions to a domain they
				have never encountered before. Designing and implementing
				solutions to various challenges in this area was a key
				motivation for me to work on the OSA.
			</p>
		</section>

		<!-- Approach -->
		<section class="project-section">
			<h2>Overall Approach</h2>
			<figure class="float-right">
				<NuxtImg
					src="/img/projects/osa/TU-Wien-Online-Self-Assessment_Home.png"
					alt="TU Wien Online Self Assessment overview"
				/>
				<figcaption>
					The OSA landing page introducing prospective students to the
					self-assessment process.
				</figcaption>
			</figure>
			<p>
				The chosen framework was the Design Thinking process, iterating
				through several stages: a literature review to understand
				existing self-assessment tools and frameworks, a proof of
				concept to validate the core interactive idea and different
				technological and pedagogical approaches, expert interviews to
				gather direction and ideas for the experiments, a first
				prototype of the full OSA, and a user study that helped identify
				areas for improvement and guided subsequent implementations.
			</p>
			<p>
				The Design Thinking process was iterative, with multiple rounds
				of prototyping and testing. The project began with an open
				question about platform: could Moodle support the kind of
				interactive, self-directed experiments we had in mind?
			</p>
			<p>
				Rigid environments like Moodle, surfaced different challenges
				and missed opportunities, which led to the decision to build a
				custom solution. After a first proof of concept, a user study
				was crucial for iterating on the design of the experiments and
				the overall structure of the OSA. It revealed important insights
				about how participants interacted with the content and where
				they encountered friction.
			</p>

			<details class="background-collapsible">
				<summary>
					<span class="bg-summary-title"
						>What is Design Thinking?</span
					>
					<span class="bg-summary-sub"></span>
				</summary>
				<div class="bg-body">
					<p>
						Design thinking is a human-centered approach to
						innovation that draws from the designer's toolkit to
						integrate the needs of people, the possibilities of
						technology, and the requirements for business success.
						It involves understanding the user, challenging
						assumptions, and redefining problems in an attempt to
						identify alternative strategies and solutions that might
						not be instantly apparent with our initial level of
						understanding.
					</p>
					<p>
						The design thinking process typically consists of five
						stages: Empathize, Define, Ideate, Prototype, and Test.
						These stages are not always sequential and can often
						occur in parallel or be repeated iteratively. The goal
						is to foster creativity and innovation while keeping the
						user's needs at the forefront of the development
						process.
					</p>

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
									Understand prospective students and the
									context around choosing a programme.
								</p>
							</div>
							<div class="dt-connector" aria-hidden="true"></div>
							<div class="dt-step">
								<div class="pillar-header">
									<div class="pillar-num">2</div>
									<h4>Define</h4>
								</div>
								<p>
									Translate research into clear decisions and
									paths forward.
								</p>
							</div>
							<div class="dt-connector" aria-hidden="true"></div>
							<div class="dt-step">
								<div class="pillar-header">
									<div class="pillar-num">3</div>
									<h4>Ideate</h4>
								</div>
								<p>
									Develop module concepts, task structures,
									and interaction ideas with stakeholders.
								</p>
							</div>
							<div class="dt-connector" aria-hidden="true"></div>
							<div class="dt-step">
								<div class="pillar-header">
									<div class="pillar-num">4</div>
									<h4>Prototype</h4>
								</div>
								<p>
									Build and compare technical and pedagogical
									variants.
								</p>
							</div>
							<div class="dt-connector" aria-hidden="true"></div>
							<div class="dt-step">
								<div class="pillar-header">
									<div class="pillar-num">5</div>
									<h4>Test</h4>
								</div>
								<p>
									Evaluate clarity, task flow, and technical
									robustness through user study feedback and
									iteration.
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
				</div>
			</details>
		</section>

		<section class="project-section">
			<h2>Proof of Concept</h2>
			<p>
				When exploring the usage of Moodle as the platform for the OSA,
				it became obvious that using interactivity as a self-reflection
				tool requires a flexible and customizable environment. Moodle is
				a powerful learning management system, but it is not designed
				for interactive experiments that require a high degree of
				flexibility.
			</p>
			<p>
				Thus we developed a first prototype, with Vue.js as our frontend
				framework and Strapi as a headless CMS for content management.
				Strapi provides an extensive backend interface out-of-the-box
				that provides a REST API to a HeidiSQL database, which made it
				possible to quickly create a backend service for the OSA. Vue.js
				allows us to create highly interactive frontend components where
				experiments can be implemented with the necessary degree of
				freedom and interactivity. This technical foundation allowed us
				to quickly design and develop with interactivity as a core
				principle.
			</p>
			<p>
				The first proof of concept was developed with two
				experiment/assignment modules, and a personal questionnaire
				module created in collaboration with an external psychology
				institute. The experiments were designed to be interactive and
				engaging, with a focus on providing a hands-on experience for
				prospective students. One key challenge we encountered early on,
				was that psychological assessment based on interactive
				experiments were not always reliable and accurate. Even when
				guided carefully, the user is still in control in unsupervised
				environments. Internal factors like motivation, attention, and
				external factors like distractions can have a significant impact
				on the results of interactive experiments. We tried to address
				various of such factors in the first experiment, however it
				proved to be a time- and resource intensive process.
			</p>
			<p>
				To further improve the reliability of the assessment, we needed
				to include a psychologically validated questionnaire. Although
				it is part of the OSA, it follows a different approach than the
				interactive experiments. The questionnaire is based on a
				well-established psychological assessment, which has been
				validated externally. It provides a structured and standardized
				way to assess certain traits or characteristics that are
				relevant to the informatics study programme. The interactive
				experiments, on the other hand, are designed to provide a more
				experiential and self-directed form of assessment. They allow
				prospective students to engage with the content in a more
				hands-on way, which can be valuable for self-reflection and
				exploration. However, they may not always provide reliable
				quantitative data due to the various factors mentioned earlier.
				Therefore, the combination of both approaches allows us to
				leverage the strengths of each: the questionnaire provides a
				reliable and validated assessment, while the interactive
				experiments offer a more engaging and exploratory experience for
				prospective students.
			</p>
			<h3>The Experiments</h3>
			<p>
				Each of the two experiments consisted of an introduction, a
				first interactive task, additional information, and a second,
				harder interactive task. As a conclusion, more advanced concepts
				were presented to give the participants the opportunity to
				explore the topic further. This was intended as a starting point
				for self-directed learning for participants who wanted to dive
				deeper into the topic after completing the OSA. The tasks within
				the OSA were designed to be solvable without prior knowledge,
				but still required participants to apply new concepts and think
				critically.
			</p>
			<p>
				The assignment flow was supported by a dedicated feedback system
				for the experiment modules. It provided contextual help and
				progressive hints, so participants could keep moving forward
				without getting stuck on one task, while still preserving the
				explorative nature of the learning process.
			</p>
			<div
				class="flowchart-collapsible"
				:class="{ 'is-open': flowchartOpen }"
			>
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
					{{
						flowchartOpen ? "Collapse diagram" : "View full diagram"
					}}
				</button>
			</div>

			<h4>Two Didactic Approaches</h4>
			<p>
				The two modules were deliberately designed with contrasting
				instructional strategies — a built-in design experiment to
				determine which approach better serves the OSA's goal of
				conveying what a computer science programme actually demands.
			</p>
			<ul>
				<li>
					<strong
						><em>Sortieren mit System</em> — knowledge through
						doing:</strong
					>
					No upfront explanation is given. The sorting algorithm is
					introduced progressively <em>during</em> task solving, so
					understanding is built through hands-on engagement rather
					than read first and applied second. Tasks: sorting cards
					manually, then constructing a sorting algorithm from
					scratch.
				</li>
				<li>
					<strong
						><em>Mit Sicherheit</em> — explanation before
						application:</strong
					>
					Detailed information is provided <em>before</em> each task;
					assignments then verify whether participants can apply what
					they learned. The module also introduces
					<em>storytelling</em>: the first task is framed around
					decrypting an intercepted message to catch a criminal, the
					second around establishing an encrypted channel between
					friends — testing whether narrative context improves
					engagement with abstract concepts.
				</li>
			</ul>
		</section>

		<!-- User Study -->
		<section class="project-section">
			<h2>User Study</h2>
			<p>
				To validate the interaction and instructional design of the OSA
				early, a user study was conducted with 28 computer science
				students, who were given access to the OSA prototype.
			</p>
			<p>
				The study focused on whether participants understood the
				assignment flow, which teaching approach they preferred, and
				where they encountered problems while solving interactive tasks.
			</p>

			<figure class="float-right">
				<NuxtImg
					src="/img/projects/osa/user_study.png"
					alt="TU Wien Online Self Assessment User Study"
				/>
				<figcaption>
					The OSA landing page with integrated user study feedback
					information.
				</figcaption>
			</figure>

			<h3>Methodology</h3>
			<p>
				Participants completed both modules described above — the
				exploration-first <em>Sortieren mit System</em> and the
				explanation-first <em>Mit Sicherheit</em> — and rated each
				separately before comparing them directly. The study asked which
				module was better suited for conveying study requirements, more
				informative, more enjoyable to work through, and more appealing
				overall.
			</p>
			<p>
				The feedback of participants was collected through
				questionnaires about various aspects about their experience.
				These questionnaires were integrated through comments directly
				in the OSA, so that participants could provide feedback at the
				moment they were experiencing a certain aspect of the OSA.
			</p>
			<p>
				This produced not only quantitative ratings, but also a large
				body of qualitative feedback. Free-text input fields allowed
				participants to describe confusion, motivation, missing
				explanations, and suggestions in their own words at the exact
				moment these reactions occurred.
			</p>
			<h3>Key Findings</h3>
			<p>
				In <em>Sortieren mit System</em>, participants frequently
				highlighted the algorithm-creation task as a strong and
				motivating element. This indicates that the module successfully
				communicates its core goal: introducing algorithmic thinking,
				especially in the second assignment. At the same time, multiple
				participants reported lacking orientation and feeling lost
				during parts of the module, particularly in the first assignment
				where the intended path was not always clear.
			</p>
			<p>
				In <em>Mit Sicherheit</em>, participants more often described
				the experience as informative and well-guided. They especially
				valued the explanations and perceived the assignments as a
				practical extension of the previously introduced concepts, for
				example asymmetric encryption.
			</p>

			<p>
				The comparison suggests that effective modules require both:
				clear explanatory text and meaningful, interactive
				self-exploration. Pure exploration without enough framing
				increases the risk that participants lose orientation.
			</p>
			<figure class="float-right">
				<NuxtImg
					src="/img/projects/osa/user_study_analysis_overview.png"
					alt="User study analysis overview"
				/>
				<figcaption>
					User study analysis overview: how feedback from the study
					was abstracted into a framework for future module design and
					improvements to the existing OSA modules.
				</figcaption>
			</figure>

			<h3>From Feedback to Framework</h3>
			<p>
				The qualitative comments were not treated as isolated quotes.
				They were collected across all tested modules, compared side by
				side, and grouped into recurring themes. This made it possible
				to move from many individual remarks about specific screens or
				tasks to a more abstract understanding of what worked well and
				where the OSA needed structural improvements.
			</p>
			<p>
				As the overview diagram shows, the process moved through four
				levels: concrete in-situ feedback from the experiments, an
				organizational step where irrelevant comments were discarded and
				similar comments categorized, an abstraction step where key
				insights were distilled, and finally a reusable framework for
				future module design. The result was not just a list of fixes
				for the study prototype, but a set of design principles for
				introductions, explanatory text, task framing, feedback timing,
				and overall module progression.
			</p>

			<h3>Limitations</h3>
			<p>
				The study cohort consisted of computer science students. As a
				result, participants already had background knowledge in parts
				of the tested topics, which limits how directly the findings can
				be generalized to all prospective students.
			</p>
		</section>

		<section class="project-section">
			<h2>The Finished Product</h2>
			<p>
				After successfully validating the core idea and gather insights
				from the user study participants, we created our next experiment
				modules. The design and development of these modules was guided
				by the framework we derived from the user study feedback. This
				gave us a structured way to apply the gained insights to new
				modules as show in this early concept of an experiment:
			</p>
			<figure class="full-width-figure">
				<NuxtImg
					src="/img/projects/osa/creating_new_module.jpg"
					alt="Creating a new OSA module"
				/>
				<figcaption>
					Creating a new module: an early design and build process
					behind OSA modules, showing how new experiment content and
					structure were crafted.
				</figcaption>
			</figure>
			<p>
				Each of the next modules was based on the same structure, but
				adapted to the specific topic and domain. The framework allowed
				us to design and implement new modules in a more efficient way,
				while still ensuring that they were engaging, informative, and
				well-structured.
			</p>
			<p>These modules followed the same structure:</p>
			<ol>
				<li>
					Introduction to the topic and its relevance to the
					informatics domain.
				</li>
				<li>
					If applicable a brief overview of background information.
				</li>
				<li>
					A first interactive assignment with a tutorial to minimize
					UX and UI confusion during the assignment.
				</li>
				<li>
					A bridge section that gives explanatory text and more
					advanced information leading to the second assignment.
				</li>
				<li>
					A second, more challenging interactive assignment. If
					necessary another tutorial is provided to assist
					participants before starting the assignment.
				</li>
				<li>
					A conclusion that presents more advanced concepts and
					encourages further exploration of the topic.
				</li>
			</ol>
		</section>

		<!-- The OSA: Experiments -->
		<section class="project-section">
			<h2>Experiments</h2>
			<p>
				The experiments form the main part of the OSA. Each experiment
				interactively shows prospective students a specific
				representative topic of the informatics study programme and
				professional field. They serve to inform applicants about
				content and activities in everyday study life through
				interactive tasks and further information. The tasks are
				designed so that it is always possible to complete them — after
				multiple incorrect attempts, the correct solution is displayed.
			</p>
			<p>The following experiments were created for the OSA:</p>

			<details class="background-collapsible review-highlight">
				<summary>
					<span class="bg-summary-title">Variablen</span>
					<span class="bg-summary-sub"
						>Variables as fundamental building blocks of
						programming</span
					>
				</summary>
				<div class="bg-body">
					<p>
						Variables are fundamental building blocks of programming
						— storage locations in a computer's working memory where
						values can be stored, retrieved, and changed at runtime.
					</p>
					<p>
						The module introduces variables through a character
						named Alex and visual containers that make the concept
						tangible. Participants learn how variables are declared
						and used in code, and solve two interactive tasks:
						assigning values to variables, then swapping the
						contents of variables using a spice jar puzzle.
					</p>
					<div class="experiment-screenshots">
						<figure>
							<NuxtImg
								src="/img/projects/osa/variables-intro.png"
								alt="Variablen module introduction screen with Alex character and variable containers"
							/>
							<figcaption>
								Introduction: variables visualised as named
								containers with the guide character Alex.
							</figcaption>
						</figure>
						<figure>
							<NuxtImg
								src="/img/projects/osa/variables-assignment2.png"
								alt="Variablen task 2: Das vierte Glas — swap spice jar variables puzzle"
							/>
							<figcaption>
								Task 2 <em>Das vierte Glas</em>: participants
								swap the contents of variable containers — a
								hands-on introduction to the swap pattern in
								programming.
							</figcaption>
						</figure>
					</div>
				</div>
			</details>

			<details class="background-collapsible review-highlight">
				<summary>
					<span class="bg-summary-title">Mit Sicherheit</span>
					<span class="bg-summary-sub"
						>Encryption methods and how they are applied in
						informatics</span
					>
				</summary>
				<div class="bg-body">
					<p>
						This module explores encryption — one of the most
						practically relevant topics in informatics. Participants
						learn how symmetric and asymmetric encryption work and
						why they matter.
					</p>
					<p>
						Storytelling is used to frame both tasks: the first has
						participants decrypt an intercepted message to catch a
						criminal (<em>Das Versteck</em>); the second has them
						set up an encrypted channel between two friends using
						asymmetric keys (<em>Geheimniskrämer:innen</em>).
					</p>
					<div class="experiment-screenshots">
						<figure>
							<NuxtImg
								src="/img/projects/osa/mit_sicherheit_assign1.png"
								alt="Mit Sicherheit task 1: Das Versteck — substitution cipher decryption interface"
							/>
							<figcaption>
								Task 1 <em>Das Versteck</em>: participants
								decode a substitution cipher to find a hidden
								location.
							</figcaption>
						</figure>
						<figure>
							<NuxtImg
								src="/img/projects/osa/mit_sicherheit_assign2.png"
								alt="Mit Sicherheit task 2: Geheimniskrämer:innen — asymmetric key assignment"
							/>
							<figcaption>
								Task 2 <em>Geheimniskrämer:innen</em>:
								participants assign public and private keys to
								establish an encrypted communication channel.
							</figcaption>
						</figure>
					</div>
				</div>
			</details>

			<details class="background-collapsible review-highlight">
				<summary>
					<span class="bg-summary-title">Datenbanken</span>
					<span class="bg-summary-sub"
						>Fundamentals of databases and SQL</span
					>
				</summary>
				<div class="bg-body">
					<p>
						Databases are central to how software systems store and
						retrieve structured information. This module introduces
						the fundamentals of relational databases and SQL —
						including querying, filtering, and modifying data —
						through hands-on tasks that require no prior knowledge.
					</p>
					<div class="content-placeholder">
						<strong>TODO:</strong> Add 1–2 screenshots of the
						Datenbanken module (e.g. the SQL input interface and/or
						the result visualisation). Export from the OSA or record
						a screen capture of a participant view.
					</div>
				</div>
			</details>

			<details class="background-collapsible review-highlight">
				<summary>
					<span class="bg-summary-title">Graphen</span>
					<span class="bg-summary-sub"
						>Structured representation of complex data through
						graphs</span
					>
				</summary>
				<div class="bg-body">
					<p>
						Graphs let us represent and reason about connected data
						— a concept that appears across almost every area of
						informatics. This module introduces graph types,
						directionality, and cycle detection through an
						interactive graph-building interface.
					</p>
					<p>
						Participants start by constructing graphs from scratch
						in a guided tutorial, then apply what they learned to
						identify all cycles in a given graph in the second task.
					</p>
					<div class="experiment-screenshots">
						<figure>
							<NuxtImg
								src="/img/projects/osa/graphs-tutorial.png"
								alt="Graphen interactive tutorial: adding nodes and edges to build a graph"
							/>
							<figcaption>
								Tutorial: participants build a graph step by
								step by adding nodes and directed edges.
							</figcaption>
						</figure>
						<figure>
							<NuxtImg
								src="/img/projects/osa/graphs-assignment2.png"
								alt="Graphen task 2: identify all cycles in a graph"
							/>
							<figcaption>
								Task 2: participants identify all cycles in a
								directed graph — applying their understanding of
								graph traversal.
							</figcaption>
						</figure>
					</div>
				</div>
			</details>

			<details class="background-collapsible review-highlight">
				<summary>
					<span class="bg-summary-title">Sortieren mit System</span>
					<span class="bg-summary-sub"
						>Teaching a computer how to sort</span
					>
				</summary>
				<div class="bg-body">
					<p>
						Sorting algorithms are among the most classic topics in
						computer science education. This module introduces
						algorithmic thinking through hands-on sorting — without
						explaining the algorithm upfront. Participants first
						sort cards manually using peek and pin controls, then
						construct a sorting algorithm from scratch.
					</p>
					<div
						class="experiment-screenshots experiment-screenshots--single"
					>
						<figure>
							<NuxtImg
								src="/img/projects/osa/sortieren_mit_system.png"
								alt="Sortieren mit System: card-sorting interface with peek and pin controls"
							/>
							<figcaption>
								Task 1: participants sort a sequence of cards
								using a minimal set of allowed operations —
								peeking at values and pinning cards in place.
							</figcaption>
						</figure>
					</div>
				</div>
			</details>
		</section>

		<!-- Experiment Flow -->
		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">1</span> Introductory Text &amp; Topic
				Description
			</h4>
			<div class="phase-layout">
				<NuxtImg
					class="phase-image"
					src="/img/projects/osa/mit_sicherheit.png"
					alt="Introduction page of a module"
				/>
				<p>
					Each experiment begins with an introductory text that
					describes the topic and provides context. Participants learn
					what the module is about and why the subject is relevant to
					informatics.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">2</span> Optional Interactive Tutorial
			</h4>
			<div class="phase-layout">
				<p>
					Some experiments include an optional interactive tutorial
					before the first task. This tutorial walks participants
					through the mechanics and concepts they will need, ensuring
					they can approach the task with confidence.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">3</span> First Interactive Task (Easy)
			</h4>
			<div class="phase-layout">
				<NuxtImg
					class="phase-image"
					src="/img/projects/osa/mit_sicherheit_assign1.png"
					alt="An easy interactive task"
				/>
				<p>
					The first interactive task introduces the core concept at a
					beginner-friendly level. Participants solve the task
					hands-on — no prior knowledge is required.
				</p>
				<p>
					Every interactive task uses a three-step feedback logic when
					a participant answers incorrectly:
				</p>
				<ol class="feedback-steps">
					<li>
						<strong>Something is wrong</strong> — the participant is
						told that their answer is incorrect, without further
						detail.
					</li>
					<li>
						<strong>What is wrong</strong> — the participant is told
						specifically what part of their answer is wrong.
					</li>
					<li>
						<strong>The solution</strong> — the correct answer is
						revealed, so every participant can move forward.
					</li>
				</ol>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">4</span> Additional Information
			</h4>
			<div class="phase-layout">
				<p>
					After the first task, participants receive more information
					about the topic — deepening what was covered in the first
					task and providing general context for what follows.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">5</span> Introduction to Harder Task
			</h4>
			<div class="phase-layout">
				<p>
					A bridging section introduces the harder task. It explains
					what makes the next challenge more complex and what new
					concepts or techniques are involved.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">6</span> Optional Tutorial for Second
				Task
			</h4>
			<div class="phase-layout">
				<p>
					Again, an optional interactive tutorial may be provided to
					prepare participants for the harder task ahead.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">7</span> Second Interactive Task
				(Harder)
			</h4>
			<div class="phase-layout">
				<NuxtImg
					class="phase-image"
					src="/img/projects/osa/mit_sicherheit_assign2.png"
					alt="A harder interactive task"
				/>
				<p>
					The second interactive task raises the difficulty.
					Participants apply what they have learned to a more
					challenging problem. The same three-step feedback logic
					applies here:
				</p>
				<ol class="feedback-steps">
					<li>
						<strong>Something is wrong</strong> — the participant is
						told that their answer is incorrect.
					</li>
					<li>
						<strong>What is wrong</strong> — the participant
						receives a specific hint about their mistake.
					</li>
					<li>
						<strong>The solution</strong> — the correct answer is
						shown, ensuring everyone can complete the experiment.
					</li>
				</ol>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">8</span> Further Information
			</h4>
			<div class="phase-layout">
				<p>
					After the harder task, additional information is provided
					about the topic — covering details and broader context
					related to the tasks that were completed.
				</p>
			</div>
		</section>

		<section class="project-section phase-section">
			<h4 class="phase-heading">
				<span class="phase-num">9</span> Optional Appendix
			</h4>
			<div class="phase-layout">
				<p>
					Some experiments include an optional appendix with
					supplementary material about the topic for participants who
					want to explore further.
				</p>
			</div>
		</section>

		<!-- The OSA: How It Works -->
		<section class="project-section">
			<h3>Integration into the Admission Process</h3>
			<p>
				After finishing five experiments, a final version was integrated
				as a mandatory part of the admission process of the Bachelor
				program "Computer Science" at the Technische Universität Wien.
				Thus following requirements were formulated:
			</p>
			<ul>
				<li>No specialized preparation is required for the OSA.</li>
				<li>
					The OSA can be interrupted and resumed later, but it is
					recommended to complete it in one sitting. A full completion
					takes approximately 90-120 minutes.
				</li>
				<li>
					The individual modules can be worked through in any order.
				</li>
				<li>
					Although the experiments can be repeated, only the first
					completion is recorded for the final results.
				</li>
			</ul>
			<p>
				After implementing three more experiments following the design
				framework described above, the OSA Computer Science consists of
				four parts:
			</p>

			<!-- Four Parts -->
			<div class="pillars pillars--four">
				<div class="pillar">
					<div class="pillar-header">
						<div class="pillar-num">1</div>
						<h4>About Informatics</h4>
					</div>
					<p>
						An introductory module providing an overview of the
						field and application area of informatics. Furthermore,
						it gives basic information about the study program at
						the TU Wien. Participants learn about the breadth of
						informatics as a discipline and what can be studied at
						the Faculty of Informatics at TU Wien.
					</p>
				</div>
				<div class="pillar">
					<div class="pillar-header">
						<div class="pillar-num">2</div>
						<h4>Experiments</h4>
					</div>
					<p>
						Solving everyday problems using the tools of
						informatics. While working on these tasks, participants
						experience how informatics thinks and operates. They can
						check for themselves to what extent such requirements
						suit them.
					</p>
					<p class="pillar-note">
						At least four of the five experiment modules must be
						completed to unlock the results.
					</p>
				</div>
				<div class="pillar">
					<div class="pillar-header">
						<div class="pillar-num">3</div>
						<h4>Personal Questionnaire</h4>
					</div>
					<p>
						<em>Fit für das Informatikstudium?!</em> — through this
						questionnaire, participants have the opportunity to
						learn about their suitability regarding the requirements
						of an informatics programme and the informatics
						profession. An additional external assessment allows
						participants to get another perspective from someone who
						knows them well, such as a friend or family member.
					</p>
				</div>
				<div class="pillar">
					<div class="pillar-header">
						<div class="pillar-num">4</div>
						<h4>Results</h4>
					</div>
					<p>
						After completing all modules of the OSA, participants
						find a detailed presentation of their results. It can be
						surprising or confirming to see what was accomplished
						throughout the OSA.
					</p>
				</div>
			</div>
		</section>

		<!-- Results & Analysis -->
		<section class="project-section review-highlight">
			<h2>Results &amp; Analysis</h2>
			<p>
				After completing all modules, participants receive a detailed
				results view. It brings together data from across the OSA:
				attempt counts and hint usage per experiment task, a summary of
				the personal questionnaire scores, and an overview of module
				completion. The goal is to let participants reflect on how they
				engaged with the content — not just whether they answered
				correctly, but how they got there.
			</p>
			<div class="content-placeholder">
				<strong>TODO:</strong> Add a screenshot of the results /
				analysis view. Also confirm what the results page exactly shows
				— e.g. does it include a comparison to other participants? A
				per-experiment solving-process visualisation? Update the
				paragraph above accordingly.
			</div>
		</section>

		<!-- Outcome, Impact & Future Directions -->
		<section class="project-section review-highlight">
			<h2>Outcome, Impact &amp; Future Directions</h2>
			<p>
				The OSA launched as a mandatory component of TU Wien's computer
				science admissions in 2024 and supported over 1,600
				registrations in its first official release.
				<span class="inline-todo"
					>TODO: confirm exact number and whether "registrations" is
					the right metric — or completions?</span
				>
				It serves as both a study-preparation tool and an early signal
				for prospective students to reflect on fit before committing to
				a programme.
			</p>
			<p>
				Though my direct involvement ended with the project phase, the
				work shaped how I think about designing for exploration and
				self-reflection — problems that sit at the intersection of
				interaction design, educational research, and engineering.
			</p>
		</section>

		<!-- Tools and Languages -->
		<h2>Tools and Languages</h2>
		<div class="tags">
			<span class="tag">Vue.js</span>
			<span class="tag">Strapi</span>
			<span class="tag">JavaScript</span>
			<span class="tag">D3.js</span>
			<span class="tag">Chart.js</span>
			<span class="tag">Figma</span>
		</div>

		<!-- Links and Resources -->
		<h2>Links and Resources</h2>
		<div class="row">
			<a
				href="https://phlppkln.github.io/selection-sort-osa/"
				target="_blank"
				rel="noopener"
				>Selection Sort Prototype (GitHub Pages)</a
			>
		</div>
		<div class="content-placeholder">
			<strong>TODO:</strong> Add links to:
			<ul style="margin: 0.5rem 0 0; padding-left: 1.25rem">
				<li>Live OSA (if publicly accessible)</li>
				<li>OSA GitHub repository (if public)</li>
				<li>
					Any thesis, paper, or publication related to the project
				</li>
			</ul>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const flowchartOpen = ref(false);
</script>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}

.project-meta {
	font-size: 0.85rem;
	color: $text-secondary;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	margin: -0.5rem 0 1.5rem 0;
}

.project-hook {
	font-size: 1.1rem;
	line-height: 1.7;
	color: $text-secondary;
	margin: 1.5rem 0 2.5rem;
	border-left: 3px solid $primary;
	padding-left: 1rem;
}

// --- Floated images ---
.float-right {
	float: right;
	width: 40%;
	margin: 0.25rem 0 1.5rem 2rem;

	@media (max-width: 768px) {
		float: none;
		width: 100%;
		margin: 1.5rem 0;
	}

	img {
		width: 100%;
		border-radius: 0.5rem;
		box-shadow: 0rem 0rem 0.5rem gray;
		border: 0.2rem solid $primary;
	}

	figcaption {
		padding: 0.4rem 0.25rem 0;
		font-size: 0.82rem;
		color: $text-secondary;
		font-style: italic;
	}
}
.float-left {
	float: left;
	width: 40%;
	margin: 0.25rem 2rem 1.5rem 0;

	@media (max-width: 768px) {
		float: none;
		width: 100%;
		margin: 1.5rem 0;
	}

	img {
		width: 100%;
		border-radius: 0.5rem;
		box-shadow: 0rem 0rem 0.5rem gray;
		border: 0.2rem solid $primary;
	}

	figcaption {
		padding: 0.4rem 0.25rem 0;
		font-size: 0.82rem;
		color: $text-secondary;
		font-style: italic;
	}
}

.full-width-figure {
	width: 100%;
	margin: 1.5rem 0;
}

.full-width-figure img {
	width: 100%;
	border-radius: 0.5rem;
	box-shadow: 0rem 0rem 0.5rem gray;
	border: 0.2rem solid $primary;
}

.full-width-figure figcaption {
	padding: 0.4rem 0.25rem 0;
	font-size: 0.82rem;
	color: $text-secondary;
	font-style: italic;
}

// --- Phase sections ---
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

// --- Background collapsibles ---
.background-collapsible {
	border: 1px solid $border;
	border-radius: 0.5rem;
	margin-bottom: 0.75rem;
	overflow: hidden;

	summary {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0.9rem 2.75rem 0.9rem 1.25rem;
		cursor: pointer;
		user-select: none;
		background: $background-darker;
		list-style: none;
		transition: background 0.15s;

		&::-webkit-details-marker {
			display: none;
		}

		&::after {
			content: "";
			position: absolute;
			right: 1.35rem;
			top: 50%;
			width: 10px;
			height: 10px;
			border-right: 2px solid $primary;
			border-bottom: 2px solid $primary;
			transform: translateY(-75%) rotate(45deg);
			transition: transform 0.2s;
		}

		&:hover {
			background: $border;
		}
	}

	&[open] > summary::after {
		transform: translateY(-25%) rotate(-135deg);
	}

	&[open] > summary {
		border-bottom: 1px solid $border;
	}
}

.bg-summary-title {
	font-size: 1rem;
	font-weight: 700;
	color: $primary;
	font-family: "Space Grotesk", sans-serif;
}

.bg-summary-sub {
	font-size: 0.82rem;
	color: $text-secondary;
}

.bg-body {
	padding: 1.25rem 1.5rem;

	p {
		margin-bottom: 0.75rem;
		font-size: 0.95rem;
		line-height: 1.75;
	}

	p:last-child {
		margin-bottom: 0;
	}
}

// --- Design thinking visualization ---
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

.dt-step-num {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 1.75rem;
	height: 1.75rem;
	margin-bottom: 0.7rem;
	border-radius: 50%;
	background: $primary;
	color: $text-on-primary;
	font-size: 0.82rem;
	font-weight: 700;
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

// --- Tags ---
.tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin: 0.75rem 0;
}

.tag {
	display: inline-block;
	padding: 0.2rem 0.75rem;
	border-radius: 2rem;
	font-size: 0.85rem;
	background-color: $background-darker;
	border: 1px solid $border;
	color: $text-primary;
}

// --- Pillars grid ---
.pillars {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1rem;
	margin: 1.5rem 0;

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

.pillar {
	border: 1px solid $border;
	border-radius: 0.5rem;
	padding: 1.25rem 1.25rem 1rem;
	background: $background-darker;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 0.25rem;

	h3 {
		font-size: 0.95rem;
		font-weight: 700;
		color: $primary;
		margin: 0;
		font-family: "Space Grotesk", sans-serif;
	}

	p {
		font-size: 0.9rem;
		line-height: 1.65;
		color: $text-secondary;
		margin: 0.25rem 0 0;
	}
}

.pillar-icon {
	width: 1.6rem;
	height: 1.6rem;
	color: $primary;
	margin-bottom: 0.25rem;

	svg {
		width: 100%;
		height: 100%;
	}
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

.pillar-note {
	font-size: 0.82rem !important;
	font-style: italic;
	color: $text-secondary;
	border-left: 2px solid $border;
	padding-left: 0.6rem;
	margin-top: 0.5rem !important;
}

.pillars--four {
	grid-template-columns: repeat(2, 1fr);

	@media (max-width: 768px) {
		grid-template-columns: 1fr;
	}
}

// --- Experiment chips ---
.experiment-list {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin: 0.75rem 0;
}

.experiment-chip {
	display: inline-block;
	padding: 0.35rem 0.9rem;
	border-radius: 2rem;
	font-size: 0.88rem;
	font-weight: 600;
	background: rgba($primary, 0.08);
	border: 1.5px solid rgba($primary, 0.3);
	color: $primary;
	font-family: "Space Grotesk", sans-serif;
}

// --- Image description ---
.image-description {
	padding: 0.5rem 1rem 1rem;
	font-size: 0.9rem;
	color: $text-secondary;
	font-style: italic;
}

// --- Prototype embed ---
.prototype-embed {
	margin: 1.25rem 0;
}

.prototype-iframe {
	width: 100%;
	height: 600px;
	border: 1.5px solid $border;
	border-radius: 0.5rem;
	background: $surface;
}

.prototype-fallback {
	margin-top: 0.5rem;
	font-size: 0.85rem;
	color: $text-secondary;

	a {
		color: $primary;
		text-decoration: none;

		&:hover {
			text-decoration: underline;
		}
	}
}

// --- Flowchart peek/expand ---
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

// --- Interactive placeholder ---
.interactive-placeholder {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.75rem;
	margin: 1.25rem 0;
	padding: 2rem 1.5rem;
	border: 2px dashed $border;
	border-radius: 0.75rem;
	background: $background-darker;
	text-align: center;

	p {
		font-size: 0.9rem;
		color: $text-secondary;
		max-width: 500px;
		margin: 0;
	}
}

.interactive-placeholder-icon {
	width: 2.5rem;
	height: 2.5rem;
	color: $text-secondary;
	opacity: 0.5;

	svg {
		width: 100%;
		height: 100%;
	}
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

// --- Inline TODO marker ---
.inline-todo {
	display: inline-block;
	margin: 0 0.15rem;
	padding: 0.1rem 0.4rem;
	border-radius: 0.25rem;
	font-size: 0.78rem;
	font-style: normal;
	background: rgba($secondary, 0.1);
	border: 1px solid rgba($secondary, 0.35);
	color: $secondary;
	vertical-align: middle;
}

// =====================================================
// REVIEW HIGHLIGHT — remove .review-highlight from
// elements and delete this block when review is done
// =====================================================
.review-highlight {
	position: relative;
	outline: 2px dashed #e8a317;
	outline-offset: 3px;
	border-radius: 0.5rem;

	&::before {
		content: "UPDATED";
		position: absolute;
		top: -0.7rem;
		right: 0.75rem;
		z-index: 10;
		padding: 0.1rem 0.45rem;
		border-radius: 0.25rem;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		font-family: "Space Grotesk", sans-serif;
		background: #e8a317;
		color: #fff;
	}
}
// =====================================================
</style>
