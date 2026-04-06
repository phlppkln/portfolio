<template>
  <div class="container">
    <h1>Reimagining Design</h1>
    <div class="h1-subtitle">
      Exploring the Potential of the Infinite Canvas for Collaborative
      Interactive Articles
    </div>

    <p class="project-meta">TU Wien &middot; Master's Thesis &middot; 2023</p>

    <p class="project-hook">
      A Miro application and user study exploring whether the infinite canvas — the spatially open, zoomable
      environments found in tools like Miro and Figma — can host collaborative, data-driven interactive articles. Built
      as my master's thesis at TU Wien, it received the <em>Different Brilliant</em> award at the 2023 IConCMT
      conference.
    </p>

    <!-- Background -->
    <section class="project-section">
      <h2>Background</h2>
      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Interactive Articles</span>
          <span class="bg-summary-sub">Explorable explanations, active reading, and the five affordances</span>
        </summary>
        <div class="bg-body">
          <p>
            Interactive Articles are an approach to create a more active form of information consumption to foster engagement and understanding. 
            The major goal is to provide a reading experience that allows people to actively explore information on
            their own terms, rather than passively consume it.
          </p>
          <p>
            Artifacts such as explorable explanations, explorable visualizations, and interactive
            non-fiction emerged to highlight the importance of letting readers actively engage with information. Hohman et al. 
            coined <strong>Interactive Articles (IA)</strong> as a
            comprehensive umbrella term for these diverse artifacts that emphasize interactivity to showcase and engage
            with information.
          </p>
          <p>Hohman et al. identified five affordances that characterise IA:</p>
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
        </div>
      </details>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">The Infinite Canvas</span>
          <span class="bg-summary-sub">From Scott McCloud's webcomics to modern collaborative whiteboards</span>
        </summary>
        <div class="bg-body">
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
            Today the infinite canvas is a common substrate for creative collaboration. Yet its opportunities and
            limitations specifically for <em>interactive, data-driven articles</em> — the intersection this thesis
            explores — had not been examined before.
          </p>
        </div>
      </details>
    </section>

    <!-- The Problem -->
    <section class="project-section">
      <h2>The Problem</h2>
      <figure class="float-right">
        <NuxtImg src="/img/projects/reimagining-design/infinite_canvas_3d-space.png"
          alt="The infinite canvas as a three-dimensional space" />
        <figcaption>The infinite canvas is conceptually three-dimensional — x, y, and zoom level each carry meaning for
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
      <p>
        The research questions driving this thesis were:
      </p>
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
        <figcaption>The Miro board as a visual database: board items are data entities, modals and panels expose them to
          D3 visualizations via a bi-directional data flow.</figcaption>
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
    <!-- INTERACTIVE IDEA: embed the actual Miro board as a live iframe, or a short screen-recording GIF of the app in action -->
    <section class="project-section">
      <h2>The Application: Dig Deeper</h2>
      <p>
        The first prototype is a Miro application called <strong>Dig Deeper</strong>. It is built with the Miro Web SDK,
        React, and D3.js, and is designed around two distinct roles: <strong>facilitators</strong> (who set up and guide
        the session) and <strong>respondents</strong> (who contribute answers).
      </p>
    </section>

    <!-- Interactive: step-through of the three app phases -->
    <div class="workflow-steps" role="region" aria-label="App walkthrough">
      <div class="step-tabs" role="tablist">
        <button v-for="(step, i) in workflowSteps" :key="i" :class="['step-tab', { active: activeStep === i }]"
          @click="activeStep = i" role="tab" :aria-selected="activeStep === i">
          <span class="step-num">{{ i + 1 }}</span>
          {{ step.label }}
        </button>
      </div>
      <div class="step-content">
        <NuxtImg class="step-image" :src="currentStep.img" :alt="currentStep.imgAlt" />
        <p class="step-description">{{ currentStep.description }}</p>
      </div>
    </div>

    <figure class="full-width-figure">
      <NuxtImg class="image full-width-image"
        src="/img/projects/reimagining-design/prototype_scenario_visualization.png"
        alt="A completed Dig Deeper session" />
      <figcaption class="image-description">A completed session: input planes with placed sticky notes on the left, the
        generated heatmap overview on the right.</figcaption>
    </figure>

    <!-- Additional Information -->
    <section class="project-section">
      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">How the Data Flows</span>
          <span class="bg-summary-sub">From sticky note positions on the board to the heatmap visualization</span>
        </summary>
        <div class="bg-body data-flow-layout">
          <figure class="data-flow-figure">
            <NuxtImg class="data-flow-image" src="/img/projects/reimagining-design/data_flow.jpg"
              alt="Flow of data from board items to the heatmap visualization" />
          </figure>
          <div class="data-flow-text">
            <p>
              Turning spatial interactions on a Miro board into a statistical visualization requires a careful
              translation pipeline. The raw material is deceptively simple — a sticky note has a position, and a frame
              has an extent — but making those coordinates meaningful across different board setups takes some work.
            </p>
            <p>
              The process begins by analyzing each input plane individually: the application reads the frame boundaries
              and constructs a scale for each axis, normalizing positions so that every board, regardless of size or
              placement, maps to a consistent coordinate space. This step is what allows results from different sessions
              to be compared at all.
            </p>
            <p>
              With the scales in place, every sticky note gets projected onto them — its raw canvas coordinates become
              a normalized x/y value within the question's semantic range. These mapped positions form the final dataset
              that feeds the D3 heatmap renderer, which aggregates them into density cells and exposes a granularity
              slider for exploring the data at different resolutions.
            </p>
          </div>
        </div>
      </details>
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
        plane itself as inspiration, letting the axes prompt new answers they hadn’t considered, and produced a more
        distributed, nuanced set of responses. One participant noted they “felt like something is missing in the middle”
        and added an answer to fill the gap.
      </p>
      <p>
        Participants appreciated the spatial input format: the two-dimensional positioning gave them a sense of
        ownership over their answers and made the process feel more engaging than a standard form. However, the
        unconstrained nature of the infinite canvas also revealed design challenges — the endless space allowed multiple
        ways to complete the same task, making it difficult to ensure consistent data encoding across participants.
      </p>
    </section>

    <!-- Key Findings -->
    <section class="project-section">
      <h2>Key Findings</h2>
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
      <!-- INTERACTIVE IDEA: A role-switcher toggle — "View as Facilitator / View as Respondent" — that reframes the same feature descriptions from each perspective -->
      <div class="insight-callout" @click="insightOpen = !insightOpen">
        <div class="insight-header">
          <span class="insight-icon" :style="{ transform: insightOpen ? 'rotate(180deg)' : 'none' }">&#9660;</span>
          <span class="insight-label">The most transferable insight</span>
        </div>
        <p v-if="insightOpen" class="insight-body">
          Treating the canvas as a <em>visual database</em> — where position, size, colour, and tag are all queryable
          data dimensions — unlocks analytics applications that don’t require any special data import. Board items
          <em>are</em> the data. This framing is not Miro-specific: any spatially-aware collaborative whiteboard becomes
          a data source with the same approach.
        </p>
      </div>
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

    <!-- Semantic Clustering & Refined Prototype -->
    <!-- INTERACTIVE IDEA: A before/after slider on the clustering images showing the board before and after semantic grouping -->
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
        model. Participants now see each other’s annotations in real time as the semantic structure of the board emerges
        live.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_notes.png"
          alt="Participants annotating images" />
        <p class="image-description">Participants annotate a shared set of images with sticky notes, building a semantic
          space from their language.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_start_clustering.png"
          alt="Semantic clustering begins" />
        <p class="image-description">GloVe word vectors compute semantic similarity between notes. The app initiates
          clustering — images begin to reorganise by meaning.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/reimagining-design/refined_prototype_design_finished_clustering.png"
          alt="Completed semantic clustering" />
        <p class="image-description">The semantic space made visible — clusters reveal patterns in how the group
          collectively perceives and categorises the images.</p>
      </div>
    </div>
    <!-- Limitations -->
    <section class="project-section">
      <h2>Limitations and Future Work</h2>
      <p>
        Both prototypes pointed toward clear limitations — and equally clear opportunities. The first prototype exposed
        real friction in the facilitator setup experience: configuring input planes on an open canvas without clear
        guidance created confusion, and the interface for structuring the design space needs significant refinement
        before it could be handed to unfamiliar users. The second prototype, while conceptually advanced and showing
        early promising results for semantic clustering, still requires work on the technical implementation — in
        particular, how clustering of semantic information is applied and represented <em>on</em> the Miro board itself.
      </p>

      <p>The thesis also surfaces several directions that remain open for future exploration:</p>

      <div class="future-directions">
        <div class="future-direction">
          <h3>Spatial Information</h3>
          <p>The infinite canvas encodes meaning through the location and size of elements. Further research could
            explore how spatial encodings can be leveraged more deliberately to enhance communication and interaction
            design.</p>
        </div>
        <div class="future-direction">
          <h3>Semantic Information</h3>
          <p>Words, annotations, and tags on the canvas form a latent semantic layer. Extracting and structuring this
            information could unlock novel collaborative applications beyond what sticky-note clustering currently
            enables.</p>
        </div>
        <div class="future-direction">
          <h3>Volume Visualization</h3>
          <p>The infinite canvas is inherently multidimensional — content can overlap, nest, and layer. This overlap
            with volume visualization techniques is largely unexplored territory for data-driven interactive articles.
          </p>
        </div>
        <div class="future-direction">
          <h3>Overview Visualization</h3>
          <p>Embedding traditional information visualization libraries within a Miro board could provide macro-level
            overviews of participant behavior and perspective — treating the board as a queryable visual database.</p>
        </div>
        <div class="future-direction">
          <h3>Gamestorming</h3>
          <p>Structured group activities and gamified frameworks introduce shared goals into open-ended canvas
            collaboration. Integrating gamestorming techniques could make the facilitation challenge more tractable.
          </p>
        </div>
        <div class="future-direction">
          <h3>Collaborative Storytelling</h3>
          <p>Narrative techniques and shared story structures could be woven into interactive articles on the canvas,
            creating more compelling and emotionally engaging participant experiences.</p>
        </div>
      </div>
    </section>

    <h2>Awards</h2>
      <a href="https://www.fhstp.ac.at/de/newsroom/news/internationale-fachtagung-zur-medientechnik"
        target="_blank">5th International Conference on Creative\Media/Technologies (IConCMT)
      2023</a>
      <ul>
        <li>
          <strong>Different Brilliant:</strong> Award for theses that
          represent best-practice approaches to applied and artistic research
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
    <details class="references-collapsible">
      <summary>References</summary>
      <ul>
        <li>
          Bret, V. (2011). Explorable explanations. Retrieved April 27, 2022, from
          <a href="http://worrydream.com/ExplorableExplanations"
            target="_blank">http://worrydream.com/ExplorableExplanations</a>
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
          <a href="https://doi.org/10.1007/978-3-540-70956-5_5"
            target="_blank">https://doi.org/10.1007/978-3-540-70956-5_5</a>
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
          <a href="https://doi.org/10.1016/B978-0-12-812875-6.00011-6"
            target="_blank">https://doi.org/10.1016/B978-0-12-812875-6.00011-6</a>
        </li>
      </ul>
    </details>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeStep = ref(0)
const insightOpen = ref(false)

const workflowSteps = [
  {
    label: 'Set Up',
    description:
      'The facilitator creates two-dimensional input planes — Miro frames with labelled axes representing a question. A naming convention links each frame to the application, which reads the axis labels and uses them as the question context.',
    img: '/img/projects/reimagining-design/dig-deeper_planes.png',
    imgAlt: 'Two-dimensional input planes on the Miro board',
  },
  {
    label: 'Respond',
    description:
      'Respondents place sticky notes anywhere on the input plane. Spatial position encodes nuance — a note near the top-left carries a different meaning than one in the centre. The canvas itself becomes the answer format: no dropdowns, no sliders, just placement.',
    img: '/img/projects/reimagining-design/app_flow.jpg',
    imgAlt: 'Application workflow overview',
  },
  {
    label: 'Analyze',
    description:
      "Once responses are collected, the facilitator triggers a D3-powered heatmap inside a Miro modal. Sticky note positions are aggregated into a density map — the group's collective perspective visible at a glance. A granularity slider adjusts cell resolution from broad pattern to fine detail.",
    img: '/img/projects/reimagining-design/prototype_heatmap_granularity7.png',
    imgAlt: 'D3 heatmap of collective responses',
  },
]

const currentStep = computed(
  () => workflowSteps[Math.min(activeStep.value, workflowSteps.length - 1)]!,
)
</script>

<style scoped lang="scss">
.project-section {
  margin: 2.5rem 0;
  overflow: auto; // clearfix for floated child elements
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

.image-description {
  padding: 0.5rem 1rem 1rem;
  font-size: 0.9rem;
  color: $text-secondary;
  font-style: italic;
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
    box-shadow: 0 0 1rem $secondary;
    border: 0.1rem solid $primary;
  }

  figcaption {
    padding: 0.4rem 0.25rem 0;
    font-size: 0.82rem;
    color: $text-secondary;
    font-style: italic;
  }
}

// --- Interactive step-through ---
.workflow-steps {
  margin: 0.5rem 0 2rem;
  border: 1px solid $border;
  border-radius: 0.75rem;
  overflow: hidden;
}

.step-tabs {
  display: flex;
  background: $background-darker;
  border-bottom: 1px solid $border;
}

.step-tab {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  cursor: pointer;
  font-size: 0.95rem;
  font-family: inherit;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: $text-secondary;
  transition: background 0.15s, color 0.15s;

  &.active {
    background: $surface;
    color: $primary;
    font-weight: 600;
    border-bottom-color: $primary;
  }

  &:hover:not(.active) {
    background: $surface;
    color: $text-primary;
  }
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: 700;
  background: $border;
  color: $text-secondary;
  transition: background 0.15s, color 0.15s;
  flex-shrink: 0;

  .step-tab.active & {
    background: $primary;
    color: $text-on-primary;
  }
}

.step-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  padding: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.step-image {
  width: 100%;
  border-radius: 0.5rem;
  border: 0.2rem solid $primary;
  box-shadow: 0 0 0.75rem $secondary;
}

.step-description {
  font-size: 0.95rem;
  line-height: 1.75;
  color: $text-primary;
  margin: 0;
}

// --- Full-width standalone figure ---
.full-width-figure {
  margin: 1.5rem 0;
}

.full-width-image {
  width: 100%;
  border-radius: 0.5rem;
  box-shadow: 0 0 1rem $secondary;
  border: 0.1rem solid $primary;
}

// --- Data flow figure ---
.data-flow-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.data-flow-figure {
  margin: 0;
  flex-shrink: 0;
}

.data-flow-image {
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid $border;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.data-flow-text {
  p {
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
    line-height: 1.75;
  }

  p:last-child {
    margin-bottom: 0;
  }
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
      content: '';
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

// --- Future directions grid ---
.future-directions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.future-direction {
  border: 1px solid $border;
  border-radius: 0.5rem;
  padding: 1rem 1.25rem;
  background: $background-darker;

  h3 {
    font-size: 0.95rem;
    font-weight: 700;
    color: $primary;
    margin: 0 0 0.4rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  p {
    font-size: 0.9rem;
    line-height: 1.65;
    color: $text-secondary;
    margin: 0;
  }
}

// --- Expandable insight callout ---
.insight-callout {
  cursor: pointer;
  background: $background-darker;
  border-left: 3px solid $secondary;
  border-radius: 0 0.5rem 0.5rem 0;
  padding: 0.8rem 1.25rem;
  margin: 1.25rem 0;
  user-select: none;
  transition: background 0.15s;

  &:hover {
    background: $border;
  }
}

.insight-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.insight-icon {
  font-size: 0.8rem;
  color: $secondary;
  display: inline-block;
  transition: transform 0.2s;
}

.insight-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: $text-primary;
}

.insight-body {
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
  line-height: 1.65;
  color: $text-secondary;
}
</style>
