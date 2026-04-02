<template>
  <div class="container">
    <h1>Reimagining Design</h1>
    <div class="h1-subtitle">
      Exploring the Potential of the Infinite Canvas for Collaborative
      Interactive Articles
    </div>

    <TheBaseProjectInfo
      role="Development, Design, Research"
      timeRange="2021 – 2023"
    />

    <p class="project-hook">
      A Miro application and user study exploring whether the infinite canvas — the spatially open, zoomable environments found in tools like Miro and Figma — can host collaborative, data-driven interactive articles. Built as my master's thesis at TU Wien, it received the <em>Different Brilliant</em> award at the 2023 IConCMT conference.
    </p>

    <!-- The Problem -->
    <section class="project-section">
      <h2>The Problem</h2>
      <p>
        Digital articles increasingly aim to make information interactive — to let readers explore rather than just consume. But most of the design vocabulary for interactive articles was built for flat, scrolling pages. The infinite canvas — the kind of open spatial environment you find in tools like Miro or Figma — had never been seriously examined as a medium for this kind of content.
      </p>
      <p>
        At the same time, knowledge work is increasingly collaborative. How do groups think together on a shared space? How do you design content that facilitates group insight without losing individual agency? These questions had no established answers.
      </p>
      <p>
        The research questions driving this thesis were:
      </p>
      <ul>
        <li>What possibilities does an infinite canvas provide for the design of interactive articles?</li>
        <li>What visualization and interaction techniques can facilitate communication, engagement, creativity, and collaboration on an infinite canvas?</li>
        <li>How to design for collaboration in interactive articles on an infinite canvas through group activities?</li>
      </ul>
    </section>

    <!-- Approach -->
    <section class="project-section">
      <h2>Approach</h2>
      <p>
        I followed a design study methodology (Sedlmair et al., 2012), iterating through literature review, canvas exploration, prototype design, user study, and a refined concept. The chosen environment was Miro — a production-grade infinite canvas used by real teams — rather than a controlled lab setup. This grounded the work in realistic constraints from the start.
      </p>
      <p>
        Group activities focusing on insight generation and idea formation were identified as the target domain. The infinite canvas was analyzed through the lens of Visual Analytics: a Miro board acts as a <em>visual database</em> where board items (sticky notes, shapes, connectors, frames) are data entities and their spatial relationships encode meaning. Panels and modals embedded via the Miro Web SDK function as the analytics system, enabling bi-directional data flow between the board and D3-powered visualizations.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/miro_va_system_updated.jpg" alt="Miro as a visual analytics system" />
        <p class="image-description">The Miro board as a visual database: board items are data entities, panels and modals expose them to D3 visualizations.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/infinite_canvas_3d-space.png" alt="Three-dimensional infinite canvas space" />
        <p class="image-description">The infinite canvas is conceptually a three-dimensional space — x, y position and zoom level each carry meaning for content organisation.</p>
      </div>
    </div>

    <!-- The Application: Dig Deeper -->
    <section class="project-section">
      <h2>The Application: Dig Deeper</h2>
      <p>
        The first prototype is a Miro application called <strong>Dig Deeper</strong>. It is built with the Miro Web SDK, React, and D3.js, and is designed around two distinct roles: <strong>facilitators</strong> (who set up and guide the session) and <strong>respondents</strong> (who contribute answers).
      </p>
      <p>
        Facilitators use the app to create two-dimensional <em>input planes</em> — frames on the Miro board with labelled axes representing a question. Respondents place sticky notes on these planes to answer. The spatial position encodes nuance: instead of choosing a single answer, participants can position a response anywhere along two continuous scales simultaneously.
      </p>
      <p>
        Once responses are collected, the facilitator triggers a heatmap visualization inside a Miro modal. D3 reads the sticky note positions directly from the board, aggregates them into a spatial density map, and renders the result — giving a quick holistic overview of how a group collectively answered each question. A granularity control lets facilitators adjust the resolution of the heatmap to reveal coarser or finer patterns.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/app_flow.jpg" alt="Application flow" />
        <p class="image-description">The full app lifecycle from session setup through participant input to facilitator insight generation.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/app_lifecycle.jpg" alt="App lifecycle states" />
        <p class="image-description">Application lifecycle transitions: facilitator configures input planes, respondents fill them, facilitator generates a visualization.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/dig-deeper_planes.png" alt="Input planes on the Miro board" />
        <p class="image-description">Two-dimensional input planes on the board — each frame is a question with labelled axes. Respondents position sticky note answers anywhere on the surface.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/data_flow.jpg" alt="Data flow diagram" />
        <p class="image-description">Bidirectional data flow: sticky note positions are read from the board, processed, and rendered as a D3 heatmap inside a Miro modal.</p>
      </div>
    </div>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/prototype_heatmap_granularity7.png" alt="Heatmap visualization" />
        <p class="image-description">The D3 heatmap visualization of a completed interview. Granularity is adjustable to shift between a broad overview and fine-grained clusters.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/prototype_heatmap_hover.jpg" alt="Heatmap hover interaction" />
        <p class="image-description">Details-on-demand: hovering a heatmap cell reveals the underlying sticky note content, connecting the aggregate view back to individual responses.</p>
      </div>
      <div class="col-md-12 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/prototype_scenario_visualization.png" alt="Full scenario visualization" />
        <p class="image-description">A completed session: input planes with placed sticky notes on the left, the generated heatmap overview on the right.</p>
      </div>
    </div>

    <!-- User Study -->
    <section class="project-section">
      <h2>User Study</h2>
      <p>
        A thinking-aloud user study with semi-structured interviews was conducted with eight participants split across the two roles: four facilitators (questioners) and four respondents. Sessions were held both remotely and in person, as the app installation in Miro's development mode proved too complex for remote self-setup.
      </p>
      <p>
        Two distinct answering strategies emerged among respondents. One group wrote their text answers first and then placed them on the input plane — tending to gravitate toward the extremes of each axis. The other group used the plane itself as inspiration, letting the axes prompt new answers they hadn’t considered, and produced a more distributed, nuanced set of responses. One participant noted they “felt like something is missing in the middle” and added an answer to fill the gap.
      </p>
      <p>
        Participants appreciated the spatial input format: the two-dimensional positioning gave them a sense of ownership over their answers and made the process feel more engaging than a standard form. However, the unconstrained nature of the infinite canvas also revealed design challenges — the endless space allowed multiple ways to complete the same task, making it difficult to ensure consistent data encoding across participants.
      </p>
    </section>

    <!-- Key Findings -->
    <section class="project-section">
      <h2>Key Findings</h2>
      <p>
        The infinite canvas provides an immersive virtual space — but collaborative artifact design introduces real challenges. The most critical distinction that emerged was between <em>shared artifacts</em> (built collectively) and <em>individual artifacts</em> (each person contributes separately). These require fundamentally different spatial and interaction strategies.
      </p>
      <p>
        Two distinct user roles are essential for this kind of system: <strong>facilitators</strong> who structure the space and guide group activities, and <strong>participants</strong> who contribute ideas and explore content. Conflating these roles in the interface design was one of the key failure modes of the first prototype.
      </p>
      <p>
        For inexperienced users, the openness of the infinite canvas was a barrier — too much freedom created navigation anxiety and inconsistent data entry. Applying Gestalt principles (proximity, similarity, common region, continuity) to spatial organisation proved critical for making the canvas readable without imposing a traditional page structure.
      </p>
      <p>
        Axis labels on input planes significantly influenced participant responses. The choice of labels is not neutral — it shapes the distribution of answers. This needs to be considered carefully in study design.
      </p>
    </section>

    <!-- Semantic Clustering & Refined Prototype -->
    <section class="project-section">
      <h2>Refined Prototype: Semantic Space</h2>
      <p>
        The user study surfaced a clear direction: participants wanted to explore the <em>meaning</em> in their collective responses, not only see their spatial distribution. The first prototype lacked semantic awareness — it only knew where sticky notes were placed, not what they said.
      </p>
      <p>
        The refined application addresses this. It introduces <strong>Gamestorming</strong> as a framework for goal-driven collaboration: a facilitator guides a group through structured creative activities with a defined opening, exploration, and closing phase. Participants annotate a shared set of images with sticky notes, building a semantic space from their language. GloVe word vectors are then used to compute semantic similarity between notes, and images are clustered on the board based on meaning — surfacing patterns no individual participant entered alone.
      </p>
      <p>
        This shift — from asynchronous individual input to synchronous shared artifacts — also changes the collaboration model. Participants now see each other’s annotations in real time as the semantic structure of the board emerges live.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_notes.png" alt="Participants annotating images" />
        <p class="image-description">Participants annotate a shared set of images with sticky notes, building a semantic space from their language.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_start_clustering.png" alt="Semantic clustering begins" />
        <p class="image-description">GloVe word vectors compute semantic similarity between notes. The app initiates clustering — images begin to reorganise by meaning.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_clustering.png" alt="Completed semantic clustering" />
        <p class="image-description">The semantic space made visible — clusters reveal patterns in how the group collectively perceives and categorises the images.</p>
      </div>
    </div>
    <!-- Limitations -->
    <section class="project-section">
      <h2>Limitations</h2>
      <p>
        The user study had only eight participants — four facilitators, four respondents. The findings are directional rather than generalisable, and a larger study would be needed to validate the design principles more rigorously.
      </p>
      <p>
        The refined prototype (the semantic clustering application) was designed but never implemented or evaluated. Chapter 7 of the thesis is a concept, not a finished artefact. The findings about Gamestorming and GloVe-based clustering remain untested in practice.
      </p>
      <p>
        All findings are grounded in Miro specifically. It is not clear which results are properties of the infinite canvas as a medium and which are artefacts of Miro's particular UI conventions and constraints.
      </p>
      <p>
        The NLP approach (GloVe static word vectors) was already dated at the time of writing. Transformer-based sentence embeddings would produce more accurate semantic similarity, especially for short, ambiguous sticky note text.
      </p>
    </section>

    <h2>Awards</h2>
    <ul>
      <li>
        <a
          href="https://www.fhstp.ac.at/de/newsroom/news/internationale-fachtagung-zur-medientechnik"
          target="_blank"
          >5th International Conference on Creative\Media/Technologies (IConCMT)</a
        >
        2023
        <ul>
          <li>
            <strong>Different Brilliant:</strong> Award for theses that
            represent best-practice approaches to applied and artistic research
            projects in the field of media, design and media creation.
          </li>
        </ul>
      </li>
    </ul>

    <h2>Tools and Languages</h2>
    <div class="tags">
      <span class="tag">Miro Web SDK</span>
      <span class="tag">Miro REST API</span>
      <span class="tag">React</span>
      <span class="tag">Next.js</span>
      <span class="tag">TypeScript</span>
      <span class="tag">D3.js</span>
      <span class="tag">GloVe</span>
    </div>

    <h2>Links and Resources</h2>
    <div class="row">
      <a
        href="https://repositum.tuwien.at/handle/20.500.12708/188311"
        target="_blank"
        >Download the thesis</a
      >
    </div>
    <div class="row">
      <a href="https://github.com/phlppkln/dig-deeper-v1" target="_blank"
        >GitHub Repository</a
      >
    </div>
    <details class="references-collapsible">
      <summary>References</summary>
    <ul>
      <li>
        Bret, V. (2011). Explorable explanations. Retrieved April 27, 2022, from
        <a href="http://worrydream.com/ExplorableExplanations" target="_blank"
          >http://worrydream.com/ExplorableExplanations</a
        >
      </li>
      <li>
        Gray, D., Brown, S., &amp; Macanufo, J. (2010). Gamestorming: A playbook for
        innovators, rulebreakers, and changemakers. O’Reilly Media, Inc.
      </li>
      <li>
        Heer, J., Van Ham, F., Carpendale, S., Weaver, C., &amp; Isenberg, P.
        (2008). Creation and collaboration: Engaging new audiences for
        information visualization. In A. Kerren, J. T. Stasko, J.-D. Fekete, &amp; C.
        North (Eds.), Information visualization (pp. 92–133). Springer Berlin
        Heidelberg.
        <a href="https://doi.org/10.1007/978-3-540-70956-5_5" target="_blank"
          >https://doi.org/10.1007/978-3-540-70956-5_5</a
        >
      </li>
      <li>
        Hohman, F., Conlen, M., Heer, J., &amp; Chau, D. H. (2020). Communicating
        with Interactive Articles. Distill.
        <a href="https://doi.org/10.23915/distill.00028" target="_blank"
          >https://doi.org/10.23915/distill.00028</a
        >
      </li>
      <li>
        McCloud, S. (2000). Reinventing comics. William Morrow Paperbacks.
      </li>
      <li>
        Pennington, J., Socher, R., &amp; Manning, C. (2014). GloVe: Global vectors
        for word representation. Proceedings of the 2014 Conference on Empirical
        Methods in Natural Language Processing (EMNLP), 1532–1543.
        <a href="https://doi.org/10.3115/v1/D14-1162" target="_blank"
          >https://doi.org/10.3115/v1/D14-1162</a
        >
      </li>
      <li>
        Sedlmair, M., Meyer, M., &amp; Munzner, T. (2012). Design study methodology:
        Reflections from the trenches and the stacks. IEEE Transactions on
        Visualization and Computer Graphics, 18(12), 2431–2440.
        <a href="https://doi.org/10.1109/TVCG.2012.213" target="_blank"
          >https://doi.org/10.1109/TVCG.2012.213</a
        >
      </li>
      <li>
        Ware, C. (2020). Information visualization: Perception for design (4th
        ed.). Elsevier.
        <a
          href="https://doi.org/10.1016/B978-0-12-812875-6.00011-6"
          target="_blank"
          >https://doi.org/10.1016/B978-0-12-812875-6.00011-6</a
        >
      </li>
    </ul>
    </details>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.project-section {
  margin: 2.5rem 0;
}

.project-hook {
  font-size: 1.1rem;
  line-height: 1.7;
  color: $text-secondary;
  margin: 1.5rem 0 2.5rem;
  border-left: 3px solid $primary;
  padding-left: 1rem;
}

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

.references-collapsible {
  margin: 2rem 0;

  summary {
    cursor: pointer;
    font-size: 1.2rem;
    font-weight: 600;
    user-select: none;
    padding: 0.25rem 0;

    &:hover {
      color: $primary;
    }
  }

  ul {
    margin-top: 1rem;
  }
}

.image-gallery-container {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  margin: 1.5rem 0;
}

.image {
  width: 100%;
  height: auto;
  margin: 1rem;
  border-radius: 0.5rem;
  box-shadow: 0 0 1rem $secondary;
  border: 0.3rem solid $primary;
}

.image-description {
  padding: 0.5rem 1rem 1rem;
  font-size: 0.9rem;
  color: $text-secondary;
  font-style: italic;
}
</style>
