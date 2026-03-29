<template>
  <div class="container">
    <h1>Reimagining Design</h1>
    <div class="h1-subtitle">
      Exploring the Potential of the Infinite Canvas for the Design of
      Interactive Articles
    </div>

    <TheBaseProjectInfo
      role="Development, Design, Research"
      timeRange="2021 – 2023"
    />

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

    <!-- My Approach -->
    <section class="project-section">
      <h2>My Approach</h2>
      <p>
        I used a human-centered design study methodology, iterating through literature review, prototype design, deployment, and evaluation. The chosen environment was Miro — a production-grade infinite canvas used by real teams — rather than a controlled lab setup. This grounded the work in realistic constraints from the start.
      </p>
      <p>
        Group activities that focus on insight generation and idea formation were identified as the target domain, connecting the infinite canvas to a concrete, valuable use case. I built an application in Miro, then ran a thinking-aloud user study with semi-structured interviews to surface both surface-level usability issues and deeper patterns in how people navigate, annotate, and collaborate.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/app_flow.jpg" alt="Application flow diagram" />
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/miro_va_system_updated.jpg" alt="Visual analytics system in Miro" />
      </div>
    </div>

    <!-- Key Findings -->
    <section class="project-section">
      <h2>Key Findings</h2>
      <p>
        The infinite canvas provides an immersive virtual space — but collaborative artifact design introduces real challenges. The most important distinction that emerged was between <em>shared artifacts</em> (things the whole group builds together) and <em>individual artifacts</em> (things each person contributes separately). Designing these two types requires fundamentally different spatial and interaction strategies.
      </p>
      <p>
        Two distinct user roles crystallized: <strong>facilitators</strong> who set up the space and guide group activities, and <strong>participants</strong> who contribute ideas and explore content. Treating both roles the same in the interface design was one of the original failure modes.
      </p>
      <p>
        For inexperienced users, the openness of the infinite canvas was a barrier. Too much freedom created navigation anxiety. Applying Gestalt laws — proximity, continuation, similarity — to spatial organization proved critical for making the canvas readable without imposing traditional page structure.
      </p>
    </section>

    <!-- Semantic Clustering -->
    <section class="project-section">
      <h2>Semantic Space &amp; Future Directions</h2>
      <p>
        The refined application combines semantic similarity (word2vec) with Gamestorming as a framework for goal-driven collaboration. Participants annotate images in Miro, creating a semantic space from their language. That semantic space is then used to cluster images based on meaning — surfacing patterns in how people perceive and group information.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_notes.png" alt="Participants annotating images" />
        <p class="image-description">Participants annotate images, creating a semantic space from their language.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_start_clustering.png" alt="Semantic clustering view" />
        <p class="image-description">Notes are used to cluster images by semantic similarity — groups find clusters together or individually.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_clustering.png" alt="Completed clustering" />
        <p class="image-description">The semantic space becomes explorable — revealing patterns no individual participant entered alone.</p>
      </div>
    </div>
    <h2>Awards</h2>
    <ul>
      <li>
        <a
          href="https://www.fhstp.ac.at/de/newsroom/news/internationale-fachtagung-zur-medientechnik"
          target="_blank"
          >5. International Conference on Creative\Media/Technologies
          (IConCMT)</a
        >
        2023 (German)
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
    <ul>
      <li>Miro</li>
      <li>React | Next</li>
      <li>Typescript</li>
      <li>D3.js</li>
      <li>VS Code</li>
    </ul>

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
    <h2>References</h2>
    <ul>
      <li>
        Bret, V. (2011). Explorable explanations. Retrieved April 27, 2022, from
        <a href="http://worrydream.com/ExplorableExplanations" target="_blank"
          >http://worrydream.com/ExplorableExplanations</a
        >
      </li>
      <li>
        Gray, D., Brown, S., & Macanufo, J. (2010). Gamestorming: A playbook for
        innovators, rulebreakers, and changemakers. O’Reilly Media, Inc.
      </li>
      <li>
        Heer, J., Van Ham, F., Carpendale, S., Weaver, C., & Isenberg, P.
        (2008). Creation and collaboration: Engaging new audiences for
        information visualization. In A. Kerren,J. T. Stasko, J.-D. Fekete, & C.
        North (Eds.), Information visualization (pp. 92–133). Springer Berlin
        Heidelberg.
        <a href="https://doi.org/10.1007/978-3-540-70956-5_5" target="_blank"
          >https://doi.org/10.1007/978-3-540-70956-5_5</a
        >
      </li>
      <li>
        Hohman, F., Conlen, M., Heer, J., & Chau, D. H. (2020). Communicating
        with Interactive Articles. Distill.
        <a href="https://doi.org/10.23915/distill.00028" target="_blank"
          >https://doi.org/10.23915/distill.00028</a
        >
      </li>
      <li>
        Johnson, J. (2021). Reading is unnatural. In Designing with the mind in
        mind (pp. 79–101). Elsevier.
        <a
          href="https://doi.org/10.1016/B978-0-12-818202-4.00006-4"
          target="_blank"
          >https://doi.org/10.1016/B978-0-12-818202-4.00006-4</a
        >
      </li>
      <li>
        McCloud, S. (2000). Reinventing comics. William Morrow Paperbacks.
      </li>
      <li>
        Pennington, J., Socher, R., & Manning, C. (2014). Glove: Global vectors
        for word representation. Proceedings of the 2014 Conference on Empirical
        Methods in Natural Language Processing (EMNLP), 1532–1543.
        <a href="https://doi.org/10.3115/v1/D14-1162" target="_blank"
          >https://doi.org/10.3115/v1/D14-1162</a
        >
      </li>
      <li>
        Sedlmair, M., Meyer, M., & Munzner, T. (2012). Design study methodology:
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
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.project-section {
  margin: 2.5rem 0;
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
