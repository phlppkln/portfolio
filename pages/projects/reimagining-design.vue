<template>
  <div class="container">
    <h1>Reimagining Design</h1>
    <div class="h1-subtitle">
      Exploring the Potential of the Infinite Canvas for Collaborative
      Interactive Articles
    </div>

    <p class="project-meta">TU Wien &middot; Master's Thesis &middot; 2023</p>

    <p class="project-hook">
      A Miro application and user study exploring how the infinite canvas and collaborative, data-driven interactive articles can be combined to foster insight generation. Built
      as my master's thesis at TU Wien, it received the <em>Different Brilliant</em> award at the 2023 IConCMT
      conference.
    </p>

    <!-- Background -->
    <section class="project-section">
      <h2>Background</h2>
      <p>
        Interactive Articles use interactivity to turn passive reading into active exploration — letting people engage with information rather than just consume it.
        The infinite canvas, popularised by tools like Miro and Figma, extends this idea by replacing the fixed scroll of a page with an open, spatially organised environment.
        This thesis sits at the intersection of these two concepts.
      </p>

      <RdBackgroundCollapsible
        title="Interactive Articles"
        subtitle="Explorable explanations, active reading, and the five affordances"
      >
        <p>
          Interactive Articles are an approach to create a more active form of information consumption to foster engagement and understanding.
          The major goal is to provide a reading experience that allows people to actively explore information on
          their own terms, rather than passively consume it.
        </p>
        <p>
          Artifacts such as explorable explanations, explorable visualizations, and interactive
          non-fiction emerged to highlight the importance of letting readers actively engage with information. Hohman et al.
          introduced <strong>Interactive Articles (IA)</strong> as an umbrella term for these different scenarios that emphasizes interactivity to showcase and engage
          with information.
        </p>
        <p>Hereby, Hohman et al. identified five affordances that characterise IA:</p>
        <ol class="affordances-list">
          <li><strong>Connecting People and Data</strong></li>
          <li><strong>Making Systems Playful</strong></li>
          <li><strong>Prompting Self-Reflection</strong></li>
          <li><strong>Personalizing Reading</strong></li>
          <li><strong>Reducing Cognitive Load</strong></li>
        </ol>
        <p>
          IAs build on a constructivist premise: readers no longer passively absorb information, but actively
          construct their own insights through interactivity, fostering an engaging and personalised experience.
        </p>
      </RdBackgroundCollapsible>

      <RdBackgroundCollapsible
        title="The Infinite Canvas"
        subtitle="From Scott McCloud's webcomics to modern collaborative whiteboards"
      >
        <p>
          Scott McCloud first introduced the term <strong>Infinite Canvas</strong> in his book <em>Reinventing
            Comics</em> (2000) as a reference to the possibilities of digital environments for webcomics. He saw that
          an infinite canvas allows for new forms of structuring and organising content to enhance storytelling —
          treating the screen as a window rather than a page:
        </p>
        <blockquote class="thesis-quote">
          "The 'infinite canvas' is a challenge to think big; a series of design strategies based on treating the
          screen as a window rather than a page." — Scott McCloud
        </blockquote>
        <p>
          Beyond comics, the concept found applications in presentations, mind mapping, brainstorming, and
          collaborative tools. Platforms like Sketch and Miro (initially RealtimeBoard) adopted the idea of an
          infinitely expandable space where users could freely explore and organise their ideas, information, and
          visual content. Miro has since become one of the leading applications enabling people to collaborate in a
          virtual design space.
        </p>
        <p>
          Today the infinite canvas is a common tool for creative collaboration. However, its opportunities and
          limitations specifically for <em>interactive, data-driven articles</em> — the intersection this thesis
          explores — had not been examined before.
        </p>
      </RdBackgroundCollapsible>
    </section>

    <!-- The Problem -->
    <section class="project-section">
      <h2>The Problem</h2>
      <figure class="float-right">
        <NuxtImg src="/img/projects/reimagining-design/infinite_canvas_3d-space.png"
          alt="The infinite canvas as a three-dimensional space" />
        <figcaption>The infinite canvas is conceptually three-dimensional where x, y, and zoom level each carry meaning for
          spatial organisation.</figcaption>
      </figure>
      <p>
        Digital articles have increasingly introduced more interactivity to make information more engaging and accessible to people. They aim to let readers explore rather than just consume.
        But most of the design vocabulary for interactive articles was built for flat, scrolling pages. The
        infinite canvas — the kind of open spatial environment you find in tools like Miro or Figma — had never been
        seriously examined as a medium for this kind of content, although it gained a lot of traction for creative collaboration in the last few years.
      </p>
      <p>
        At the same time, knowledge work is becoming more and more collaborative. Especially tools like Miro and Figma have enabled teams to work together in real-time.
        But the questions remain: How do groups think together on a shared space?
        And how do you design content that facilitates group insight without losing individual agency? These questions had
        no established answers.
      </p>
      <p>The research questions driving this thesis were:</p>
      <ul>
        <li>What possibilities does an infinite canvas provide for the design of interactive articles?</li>
        <li>What visualization and interaction techniques can facilitate communication, engagement, creativity, and
          collaboration on an infinite canvas?</li>
        <li>How to design for collaboration in interactive articles on an infinite canvas (i.e. through group activities)?</li>
      </ul>
    </section>

    <!-- Approach -->
    <section class="project-section">
      <h2>Approach</h2>
      <figure class="float-right">
        <NuxtImg src="/img/projects/reimagining-design/miro_va_system_updated.jpg"
          alt="Miro as a visual analytics system" />
        <figcaption>The Miro board as a visual database: board items are data entities, modals and panels integrate D3 visualization that connect to
          the content on the board. This allows to visualize data through a bi-directional data flow.</figcaption>
      </figure>
      <p>
        I followed a design study methodology (Sedlmair et al., 2012), iterating through literature review, canvas
        exploration, prototype design, user study, and a refined concept. The chosen environment was Miro — a
        production-grade infinite canvas used by real teams — rather than a controlled lab setup. This grounded the work
        in realistic constraints from the start.
      </p>
      <p>
        Group activities focusing on insight generation and idea formation were identified as the target domain. The
        infinite canvas was analyzed through the lens of Visual Analytics: a Miro board acts as a <em>visual
          database</em> where board items (sticky notes, shapes, connectors, frames) are data entities and their spatial
        relationships encode meaning. Panels and modals embedded via the Miro Web SDK function as the analytics system,
        enabling bi-directional data flow between the board and D3-powered visualizations.
      </p>
    </section>

    <!-- The Application: Dig Deeper -->
    <section class="project-section">
      <h2>The Application: Dig Deeper</h2>
      <p>
        The first prototype is a Miro application called <strong>Dig Deeper</strong>. It is built with the Miro Web SDK,
        React, and D3.js, and is designed around two distinct roles: <strong>facilitators</strong> (who set up and guide
        the session) and <strong>respondents</strong> (who contribute answers).
      </p>
    </section>

    <RdPhaseSection
      :num="1"
      image-src="/img/projects/reimagining-design/prototype_scenario_finished_setup.png"
      image-alt="Two-dimensional input planes on the Miro board"
    >
      <template #title>Set Up</template>
      <p>
        The facilitator creates two-dimensional input planes with the application. These input planes are Miro frames with labelled axes representing a
        question. A naming convention links each frame to the application, which reads the axis labels and uses them
        as the question context. The open canvas means the facilitator can arrange multiple planes side by side,
        each exploring a different dimension of the same topic.
      </p>
    </RdPhaseSection>

    <RdPhaseSection
      :num="2"
      image-src="/img/projects/reimagining-design/prototype_scenario_filled_input_plane.png"
      image-alt="Application workflow overview"
    >
      <template #title>Respond</template>
      <p>
        Respondents place sticky notes anywhere on the input plane. Spatial position encodes nuance — a note near
        the top-left carries a different meaning than one in the centre. The canvas itself becomes the answer
        format: no dropdowns, no sliders, just placement. This encourages participants to think about <em>where</em>
        their answer sits relative to others rather than picking a value on a fixed scale. This image shows an example of an input plane. It features a frame as its
        parent, a text field as its title and two axes as the answering dimensions. Additionally,
        two example answers (text1 and text2) are present on the input plane
      </p>
    </RdPhaseSection>

    <RdHeatmapSection />

    <!-- How the Data Flows -->
    <section class="project-section">
      <RdBackgroundCollapsible
        title="How the Data Flows"
        subtitle="From sticky note positions on the board to the heatmap visualization"
      >
        <RdAppFlowDiagram />
        <RdDataFlowPipeline />
      </RdBackgroundCollapsible>
    </section>

    <!-- User Study -->
    <section class="project-section">
      <h2>User Study</h2>
      <p>
        A thinking-aloud user study with semi-structured interviews was conducted with eight participants split across
        the two roles: four facilitators (questioners) and four respondents. Sessions were held both remotely and in
        person, as the app installation in Miro's development mode proved too complex for remote self-setup.
      </p>
      <p>
        Two distinct answering strategies emerged among respondents. One group wrote their text answers first and then
        placed them on the input plane — tending to gravitate toward the extremes of each axis. The other group used the
        plane itself as inspiration, letting the axes prompt new answers they hadn't considered, and produced a more
        distributed, nuanced set of responses. One participant noted they "felt like something is missing in the middle"
        and added an answer to fill the gap.
      </p>
      <p>
        Participants appreciated the spatial input format: the two-dimensional positioning gave them a sense of
        ownership over their answers and made the process feel more engaging than a standard form. However, the
        unconstrained nature of the infinite canvas also revealed design challenges — the endless space allowed multiple
        ways to complete the same task, making it difficult to ensure consistent data encoding across participants.
      </p>
    </section>

    <!-- Refined Prototype -->
    <section class="project-section">
      <h2>Refined Prototype: Exploring the Semantic Space</h2>
      <p>
        The user study surfaced a clear direction: participants wanted to explore the <em>meaning</em> in their
        collective responses, not only see their spatial distribution. The first prototype lacked semantic awareness —
        it only knew where sticky notes were placed, not what they said.
      </p>
      <p>
        The refined application addresses this. It introduces <strong>Gamestorming</strong> as a framework for
        goal-driven collaboration. Guiding principles emerged as a crucial element for ideation or the generation of insights in
        collaborative and creative settings. Guidance in collaboration allows us to work towards
        a shared goal within a clearly outlined framework.
      </p>
      <p>
        A facilitator guides a group through structured creative activities with a defined
        opening, exploration, and closing phase. Participants annotate a shared set of images with sticky notes,
        building a semantic space from their language. GloVe word vectors are then used to compute semantic similarity
        between notes, and images are clustered on the board based on meaning — surfacing patterns no individual
        participant entered alone.
      </p>
      <p>
        This shift — from asynchronous individual input to synchronous shared artifacts — also changes the collaboration
        model. Participants now see each other's annotations in real time as the semantic structure of the board emerges
        live.
      </p>
    </section>

    <RdPhaseSection
      :num="1"
      image-src="/img/projects/reimagining-design/refined_prototype_design_finished_notes.png"
      image-alt="Participants annotating images"
    >
      <template #title>Annotating Images</template>
      <p>Example of frames with images where players also added sticky notes to each image. This creates a dataset where each image features a collection of associated keywords provided by players.</p>
    </RdPhaseSection>

    <RdPhaseSection
      :num="2"
      image-src="/img/projects/reimagining-design/refined_prototype_design_start_clustering.png"
      image-alt="Semantic clustering begins"
    >
      <template #title>Clustering by Association</template>
      <p>Example of duplicated images with embedded clustering information based on players associations. The average vector for each image is used to determine the classification into clusters.</p>
    </RdPhaseSection>

    <RdPhaseSection
      :num="3"
      image-src="/img/projects/reimagining-design/refined_prototype_design_finished_clustering.png"
      image-alt="Completed semantic clustering"
    >
      <template #title>Game Over</template>
      <p>When the clusters of all images have been successfully found by players the game is over. It is also possible to use GloVe word vectors to find labels for the image clusters based on their centroid vectors.</p>
    </RdPhaseSection>

    <!-- Key Findings -->
    <section class="project-section">
      <h2>Conclusion and Key Findings</h2>
      <p>
        The infinite canvas provides an immersive virtual space — but collaborative artifact design introduces real
        challenges. The most critical distinction that emerged was between <em>shared artifacts</em> (built
        collectively) and <em>individual artifacts</em> (each person contributes separately). These require
        fundamentally different spatial and interaction strategies.
      </p>
      <p>
        Two distinct user roles are essential for this kind of system: <strong>facilitators</strong> who structure the
        space and guide group activities, and <strong>participants</strong> who contribute ideas and explore content.
        Effectively supporting these roles in the interface design was one of the key challenges of the first prototype.
      </p>
      <p>
        For inexperienced users, the openness of the infinite canvas was a barrier — too much freedom created navigation
        anxiety and inconsistent data entry. Applying Gestalt principles (proximity, similarity, common region,
        continuity) to spatial organisation proved critical for making the canvas readable without imposing a
        traditional page structure.
      </p>
      <p>
        Axis labels on input planes significantly influenced participant responses. The choice of labels is not neutral
        — it shapes the distribution of answers. This needs to be considered carefully in study design.
      </p>
    </section>

    <!-- Limitations -->
    <section class="project-section">
      <h2>Limitations and Possible Directions</h2>
      <p>
        Both prototypes pointed toward clear limitations — and equally clear opportunities. The first prototype exposed
        real friction in the facilitator setup experience: configuring input planes on an open canvas without clear
        guidance created confusion, and the interface for structuring the design space needs significant refinement
        before it could be handed to unfamiliar users. The second prototype, while conceptually advanced and showing
        early promising results for semantic clustering, still requires work on the technical implementation — in
        particular, how clustering of semantic information is applied and represented <em>on</em> the Miro board itself.
      </p>
      <p>The thesis also surfaces several directions that remain open for future exploration:</p>
      <RdFutureDirections />
    </section>

    <h2>Awards</h2>
    <a href="https://www.fhstp.ac.at/de/newsroom/news/internationale-fachtagung-zur-medientechnik"
      target="_blank">5th International Conference on Creative\Media/Technologies (IConCMT) 2023</a>
    <ul>
      <li>
        <strong>Different Brilliant:</strong> Award for theses that represent best-practice approaches to applied and artistic research
        projects in the field of media, design and media creation.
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
      <a href="https://repositum.tuwien.at/handle/20.500.12708/188311" target="_blank">Download the thesis</a>
    </div>
    <div class="row">
      <a href="https://github.com/phlppkln/dig-deeper-v1" target="_blank">GitHub Repository</a>
    </div>
    <div class="row">
      <a href="/assets/documents/reimagining_design_presentation.pdf" target="_blank">Presentation</a>
    </div>

    <details class="references-collapsible">
      <summary>References</summary>
      <ul>
        <li>
          Bret, V. (2011). Explorable explanations. Retrieved April 27, 2022, from
          <a href="http://worrydream.com/ExplorableExplanations" target="_blank">http://worrydream.com/ExplorableExplanations</a>
        </li>
        <li>
          Gray, D., Brown, S., &amp; Macanufo, J. (2010). Gamestorming: A playbook for
          innovators, rulebreakers, and changemakers. O'Reilly Media, Inc.
        </li>
        <li>
          Heer, J., Van Ham, F., Carpendale, S., Weaver, C., &amp; Isenberg, P.
          (2008). Creation and collaboration: Engaging new audiences for
          information visualization. In A. Kerren, J. T. Stasko, J.-D. Fekete, &amp; C.
          North (Eds.), Information visualization (pp. 92–133). Springer Berlin Heidelberg.
          <a href="https://doi.org/10.1007/978-3-540-70956-5_5" target="_blank">https://doi.org/10.1007/978-3-540-70956-5_5</a>
        </li>
        <li>
          Hohman, F., Conlen, M., Heer, J., &amp; Chau, D. H. (2020). Communicating
          with Interactive Articles. Distill.
          <a href="https://doi.org/10.23915/distill.00028" target="_blank">https://doi.org/10.23915/distill.00028</a>
        </li>
        <li>
          McCloud, S. (2000). Reinventing comics. William Morrow Paperbacks.
        </li>
        <li>
          Pennington, J., Socher, R., &amp; Manning, C. (2014). GloVe: Global vectors
          for word representation. Proceedings of the 2014 Conference on Empirical
          Methods in Natural Language Processing (EMNLP), 1532–1543.
          <a href="https://doi.org/10.3115/v1/D14-1162" target="_blank">https://doi.org/10.3115/v1/D14-1162</a>
        </li>
        <li>
          Sedlmair, M., Meyer, M., &amp; Munzner, T. (2012). Design study methodology:
          Reflections from the trenches and the stacks. IEEE Transactions on
          Visualization and Computer Graphics, 18(12), 2431–2440.
          <a href="https://doi.org/10.1109/TVCG.2012.213" target="_blank">https://doi.org/10.1109/TVCG.2012.213</a>
        </li>
        <li>
          Ware, C. (2020). Information visualization: Perception for design (4th
          ed.). Elsevier.
          <a href="https://doi.org/10.1016/B978-0-12-812875-6.00011-6" target="_blank">https://doi.org/10.1016/B978-0-12-812875-6.00011-6</a>
        </li>
      </ul>
    </details>
  </div>
</template>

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

.affordances-list {
  margin: 0.5rem 0 0.75rem 1.25rem;
  font-size: 0.95rem;
  line-height: 1.8;
}

.thesis-quote {
  border-left: 3px solid $primary;
  margin: 0.75rem 0;
  padding: 0.5rem 1rem;
  font-style: italic;
  color: $text-secondary;
  font-size: 0.95rem;
  background: $background-darker;
  border-radius: 0 0.4rem 0.4rem 0;
}
</style>
