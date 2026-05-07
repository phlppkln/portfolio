<template>
	<section class="project-section">
		<h2>Proof of Concept</h2>
		<p>
			When exploring the usage of Moodle as the platform for the OSA, it
			became obvious that using interactivity as a self-reflection tool
			requires a flexible and customizable environment. Moodle is a
			powerful learning management system, but it is not designed for
			interactive experiments that require a high degree of flexibility.
		</p>
		<p>
			Thus we developed a first prototype, with Vue.js as our frontend
			framework and Strapi as a headless CMS for content management.
			Strapi provides an extensive backend interface out-of-the-box that
			provides a REST API to a HeidiSQL database, which made it possible
			to quickly create a backend service for the OSA. Vue.js allows us to
			create highly interactive frontend components where experiments can
			be implemented with the necessary degree of freedom and
			interactivity. This technical foundation allowed us to quickly
			design and develop with interactivity as a core principle.
		</p>
		<p>
			The first proof of concept included two interactive experiment
			modules and a personal questionnaire developed with an external
			psychology institute. A key challenge emerged early: in unsupervised
			environments, interactive experiments are sensitive to factors like
			motivation and distraction, making reliable psychological assessment
			difficult. The validated questionnaire was added to complement the
			experiments — covering what structured assessment does well, while
			the interactive tasks provide a more exploratory, self-directed
			experience.
		</p>
		<h3>The Experiments</h3>
		<p>
			The assignment flow was supported by a dedicated feedback system for
			the experiment modules. It provided contextual help and progressive
			hints, so participants could keep moving forward without getting
			stuck on one task, while still preserving the explorative nature of
			the learning process.
		</p>
		<OsaFlowchartCollapsible />

		<h4>Two Didactic Approaches</h4>
		<p>
			The two modules were deliberately designed with contrasting
			instructional strategies — a built-in design experiment to determine
			which approach better serves the OSA's goal of conveying what a
			computer science programme actually demands.
		</p>
		<ul>
			<li>
				<strong
					><em>Sortieren mit System</em> — knowledge through
					doing:</strong
				>
				No upfront explanation is given. The sorting algorithm is
				introduced progressively <em>during</em> task solving, so
				understanding is built through hands-on engagement rather than
				read first and applied second. Tasks: sorting cards manually,
				then constructing a sorting algorithm from scratch.
			</li>
			<li>
				<strong
					><em>Mit Sicherheit</em> — explanation before
					application:</strong
				>
				Detailed information is provided <em>before</em> each task;
				assignments then verify whether participants can apply what they
				learned. The module also introduces <em>storytelling</em>: the
				first task is framed around decrypting an intercepted message to
				catch a criminal, the second around establishing an encrypted
				channel between friends — testing whether narrative context
				improves engagement with abstract concepts.
			</li>
		</ul>
	</section>
</template>

<style scoped lang="scss">
.project-section {
	margin: 2.5rem 0;
	overflow: auto;
}
</style>
