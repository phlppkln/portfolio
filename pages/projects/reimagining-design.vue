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
            Today the infinite canvas is a common tool for creative collaboration. However, its opportunities and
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
    <!-- INTERACTIVE IDEA: embed the actual Miro board as a live iframe, or a short screen-recording GIF of the app in action -->
    <section class="project-section">
      <h2>The Application: Dig Deeper</h2>
      <p>
        The first prototype is a Miro application called <strong>Dig Deeper</strong>. It is built with the Miro Web SDK,
        React, and D3.js, and is designed around two distinct roles: <strong>facilitators</strong> (who set up and guide
        the session) and <strong>respondents</strong> (who contribute answers).
      </p>
    </section>

    <!-- Phase 1: Set Up -->
    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">1</span> Set Up</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/reimagining-design/prototype_scenario_finished_setup.png"
          alt="Two-dimensional input planes on the Miro board" />
        <p>
          The facilitator creates two-dimensional input planes with the application. These input planes are Miro frames with labelled axes representing a
          question. A naming convention links each frame to the application, which reads the axis labels and uses them
          as the question context. The open canvas means the facilitator can arrange multiple planes side by side,
          each exploring a different dimension of the same topic. 
        </p>
      </div>
    </section>

    <!-- Phase 2: Respond -->
    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">2</span> Respond</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/reimagining-design/prototype_scenario_filled_input_plane.png"
          alt="Application workflow overview" />
        <p>
          Respondents place sticky notes anywhere on the input plane. Spatial position encodes nuance — a note near
          the top-left carries a different meaning than one in the centre. The canvas itself becomes the answer
          format: no dropdowns, no sliders, just placement. This encourages participants to think about <em>where</em>
          their answer sits relative to others rather than picking a value on a fixed scale. This image shows an example of an input plane. It features a frame as its
parent, a text ﬁeld as its title and two axes as the answering dimensions. Additionally,
two example answers (text1 and text2) are present on the input plane
        </p>
      </div>
    </section>

    <!-- Phase 3: Analyze -->
    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">3</span> Analyze</h4>
      <p>
        Once responses are collected, the facilitator triggers a D3-powered heatmap inside a Miro modal. Sticky note
        positions are aggregated into a density map — the group's collective perspective made visible at a glance. A
        key design decision is the <strong>granularity</strong> of the heatmap grid: a coarser grid surfaces broad
        patterns across the whole plane, while a finer grid reveals where responses cluster at a local level. Both
        views expose different truths in the same dataset.
      </p>
      <div class="granularity-toggle" role="group" aria-label="Heatmap granularity">
        <button :class="['gran-btn', { active: granularity === 2 }]" @click="granularity = 2">Granularity 2 — overview</button>
        <button :class="['gran-btn', { active: granularity === 7 }]" @click="granularity = 7">Granularity 7 — detail</button>
      </div>
      <figure class="granularity-figure">
        <div class="heatmap-stack">
          <div ref="hmCooking" class="heatmap-block"></div>
          <div ref="hmCuisines" class="heatmap-block"></div>
        </div>
        <figcaption class="image-description">
          <span v-if="granularity === 2">Granularity 2: a coarse 2×2 grid reads the board at a glance — broad patterns across the whole plane are immediately visible.</span>
          <span v-else>Granularity 7: a 7×7 grid reveals where responses cluster at a local level and exposes the internal structure of the group's answers.</span>
        </figcaption>
      </figure>
    </section>

    <!-- Additional Information -->
    <section class="project-section">
      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">How the Data Flows</span>
          <span class="bg-summary-sub">From sticky note positions on the board to the heatmap visualization</span>
        </summary>
        <div class="bg-body">
          <div class="app-flow-diagram" role="img" aria-label="Application flow diagram">
      <!-- Participants column -->
      <div class="afd-col afd-participants"
        @mouseenter="activeNode = 'participants'"
        @mouseleave="activeNode = null"
      >
        <div class="afd-col-label">Participants</div>
        <div class="afd-people">
          <div v-for="(p, i) in participants" :key="i"
            :class="['afd-person', { 'afd-person--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span class="afd-person-label">{{ p }}</span>
          </div>
        </div>
      </div>

      <!-- Fan arrows (desktop) / down arrow (mobile) -->
      <div class="afd-arrow-col">
        <svg class="afd-arrows-svg" viewBox="0 0 60 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path v-for="(p, i) in participants" :key="i"
            :d="`M 0 ${participantY(i)} C 30 ${participantY(i)} 30 110 58 110`"
            :class="['afd-fan-path', { 'afd-fan-path--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
            fill="none" />
          <polygon points="58,106 66,110 58,114"
            :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'participants' || activeNode === 'ground-truth' }]" />
        </svg>
        <!-- Mobile: single down arrow -->
        <svg class="afd-down-arrow-svg" viewBox="0 0 20 40" xmlns="http://www.w3.org/2000/svg">
          <line x1="10" y1="0" x2="10" y2="32"
            :class="['afd-line', { 'afd-line--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
            stroke-width="1.5"/>
          <polygon points="6,30 10,40 14,30"
            :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'participants' || activeNode === 'ground-truth' }]" />
        </svg>
      </div>

      <!-- Ground Truth box -->
      <div
        :class="['afd-box', { 'afd-box--active': activeNode === 'ground-truth' }]"
        @mouseenter="activeNode = 'ground-truth'"
        @mouseleave="activeNode = null"
      >
        <div class="afd-box-title">Ground Truth</div>
        <p class="afd-box-desc">The Miro board acts as a visual database — sticky note positions, frame boundaries, and (spatial) relationships are the raw dataset.</p>
      </div>

      <!-- Straight arrow (desktop) / down arrow (mobile) -->
      <div class="afd-straight-arrow">
        <svg class="afd-horiz-arrow-svg" viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="10" x2="50" y2="10"
            :class="['afd-line', { 'afd-line--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
            stroke-width="1.5"/>
          <polygon points="50,6 60,10 50,14"
            :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]" />
        </svg>
        <svg class="afd-down-arrow-svg" viewBox="0 0 20 40" xmlns="http://www.w3.org/2000/svg">
          <line x1="10" y1="0" x2="10" y2="32"
            :class="['afd-line', { 'afd-line--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
            stroke-width="1.5"/>
          <polygon points="6,30 10,40 14,30"
            :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]" />
        </svg>
      </div>

      <!-- VA System column -->
      <div class="afd-col afd-va-col"
        @mouseenter="activeNode = 'va-system'"
        @mouseleave="activeNode = null"
      >
        <div class="afd-col-label">Facilitator</div>
        <svg class="afd-facilitator-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <div :class="['afd-box', { 'afd-box--active': activeNode === 'va-system' }]">
          <div class="afd-box-title">VA System</div>
          <p class="afd-box-desc">The facilitator reads the heatmap and explores granularity to surface patterns in the group's collective responses.</p>
        </div>
      </div>
    </div>
          <p class="data-flow-intro">
            Turning spatial interactions on a Miro board into a statistical visualization requires a careful
            translation pipeline. The raw material is deceptively simple — a sticky note has a position, and a frame
            has an extent — but making those coordinates meaningful across different board setups takes some work.
          </p>
          <div class="df-pipeline">
            <div
              v-for="(step, i) in dataFlowSteps"
              :key="i"
              class="df-step-group"
            >
              <div
                :class="['df-node', `df-node--${step.type}`, { 'df-node--active': activeDataStep === i }]"
                @click="activeDataStep = activeDataStep === i ? null : i"
                role="button"
                :aria-expanded="activeDataStep === i"
              >
                <span v-if="step.icon" class="df-node-icon" v-html="step.icon"></span>
                <span class="df-node-title">{{ step.title }}</span>
                <span class="df-node-toggle">{{ activeDataStep === i ? '▲' : '▼' }}</span>
              </div>
              <div v-if="activeDataStep === i" class="df-node-desc">
                {{ step.description }}
              </div>
              <div v-if="i < dataFlowSteps.length - 1" class="df-connector">
                <div class="df-connector-line"></div>
                <span class="df-connector-label">{{ step.connectorLabel }}</span>
                <div class="df-connector-arrow">▼</div>
              </div>
            </div>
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

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">1</span> Annotating Images</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/reimagining-design/refined_prototype_design_finished_notes.png"
          alt="Participants annotating images" />
        <p>Example of frames with images where players also added sticky notes to each image. This creates a dataset where each image features a collection of associated keywords provided by players.</p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">2</span> Clustering by Association</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/reimagining-design/refined_prototype_design_start_clustering.png"
          alt="Semantic clustering begins" />
        <p>Example of duplicated images with embedded clustering information based on players associations. The average vector for each image is used to determine the classification into clusters.</p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">3</span> Game Over</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/reimagining-design/refined_prototype_design_finished_clustering.png"
          alt="Completed semantic clustering" />
        <p>When the clusters of all images have been successfully found by players the game is over. It is also possible to use GloVe word vectors to find labels for the image clusters based on their centroid vectors.</p>
      </div>
    </section>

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

      <div class="future-directions">
        <div class="future-direction">
          <h4>Spatial Information</h4>
          <p>The infinite canvas encodes meaning through the location and size of elements. Further research could
            explore how spatial encodings can be leveraged more deliberately to enhance communication and interaction
            design.</p>
        </div>
        <div class="future-direction">
          <h4>Semantic Information</h4>
          <p>Words, annotations, and tags on the canvas form a latent semantic layer. Extracting and structuring this
            information could unlock novel collaborative applications beyond what sticky-note clustering currently
            enables.</p>
        </div>
        <div class="future-direction">
          <h4>Volume Visualization</h4>
          <p>The infinite canvas is inherently multidimensional — content can overlap, nest, and layer. This overlap
            with volume visualization techniques is largely unexplored territory for data-driven interactive articles.
          </p>
        </div>
        <div class="future-direction">
          <h4>Overview Visualization</h4>
          <p>Embedding traditional information visualization libraries within a Miro board could provide macro-level
            overviews of participant behavior and perspective — treating the board as a queryable visual database.</p>
        </div>
        <div class="future-direction">
          <h4>Gamestorming</h4>
          <p>Structured group activities and gamified frameworks introduce shared goals into open-ended canvas
            collaboration. Integrating gamestorming techniques could make the facilitation challenge more tractable.
          </p>
        </div>
        <div class="future-direction">
          <h4>Collaborative Storytelling</h4>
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
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as d3 from 'd3'

const insightOpen = ref(false)
const granularity = ref<2 | 7>(2)

// App flow diagram
const activeNode = ref<string | null>(null)
const participants = ['P1', 'P2', 'P3', 'P4', 'P5']
const participantY = (i: number) => {
  const total = participants.length
  const spacing = 200 / (total - 1)
  return 10 + i * spacing
}

// Data flow pipeline
const activeDataStep = ref<number | null>(null)
const dataFlowSteps = [
  {
    type: 'source',
    icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12" cy="7" rx="8" ry="3" stroke="currentColor" stroke-width="1.5"/><path d="M4 7v5c0 1.66 3.58 3 8 3s8-1.34 8-3V7" stroke="currentColor" stroke-width="1.5"/><path d="M4 12v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" stroke="currentColor" stroke-width="1.5"/></svg>',
    title: 'Data on Miro board — the input planes',
    description: `The raw material lives entirely on the Miro board: frames define the boundaries of each input plane, their position and size encoding the question's axes. Sticky notes placed by participants carry a canvas x/y coordinate and the text of the answer. Nothing is stored externally — the board is the database.`,
    connectorLabel: 'for each input plane',
  },
  {
    type: 'process',
    icon: null,
    title: 'Build scales based on the position of the axes extremes',
    description: `The application reads each frame's boundaries and constructs a linear scale for each axis — mapping raw canvas coordinates to a normalised 0–1 range. This step ensures that results from boards of any size or position remain comparable across sessions.`,
    connectorLabel: 'for each sticky note (= answer)',
  },
  {
    type: 'process',
    icon: null,
    title: 'Assign the sticky note to the scales',
    description: `Every sticky note is projected onto its parent input plane's scales. Its raw canvas x/y coordinates become a normalised value within the question's semantic range — placing it meaningfully between the axis extremes defined by the facilitator.`,
    connectorLabel: '',
  },
  {
    type: 'output',
    icon: null,
    title: 'Build dataset for visualisation and create heatmap',
    description: `The mapped positions form the final dataset fed to the D3 heatmap renderer. It aggregates them into density cells and exposes a granularity slider that lets the facilitator move between a broad overview and fine-grained cluster detail.`,
    connectorLabel: '',
  },
]

// ── D3 Heatmaps ────────────────────────────────────────────
const hmCooking = ref<HTMLElement | null>(null)
const hmCuisines = ref<HTMLElement | null>(null)

type CellTriplet = [number, number, number]
interface HeatmapDef {
  title: string
  size: number
  xLabelMap: Record<string, string>
  yLabelMap: Record<string, string>
  cells: CellTriplet[]
  maxVal: number
}
type GranularityData = Record<string, HeatmapDef[]>

const granularityData = ref<GranularityData | null>(null)

function renderHeatmap(container: HTMLElement, def: HeatmapDef) {
  const { title, size, xLabelMap, yLabelMap, cells, maxVal } = def

  const cellSize = size <= 5 ? 90 : size <= 15 ? 38 : 4
  const gap = size >= 50 ? 0 : 2
  const fontSize = size <= 5 ? 11 : size <= 15 ? 10 : 13
  const margin = { top: 38, right: 20, bottom: 62, left: 88 }
  const gridW = size * cellSize
  const gridH = size * cellSize
  const svgW = gridW + margin.left + margin.right
  const svgH = gridH + margin.top + margin.bottom

  const colorFn = (v: number) =>
    v === 0 ? '#f0f0f0' : d3.interpolateBlues(0.15 + 0.85 * (v / maxVal))

  d3.select(container).selectAll('*').remove()

  const svg = d3
    .select(container)
    .append('svg')
    .attr('width', svgW)
    .attr('height', svgH)
    .attr('viewBox', `0 0 ${svgW} ${svgH}`)
    .style('width', '100%')
    .style('height', 'auto')
    .style('background', '#ffffff')
    .style('border-radius', '6px')
    .style('display', 'block')

  // Title
  svg
    .append('text')
    .attr('x', margin.left)
    .attr('y', 26)
    .attr('fill', '#1a1a1a')
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('font-size', 15)
    .attr('font-weight', 700)
    .text(title)

  const g = svg
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`)

  // Tooltip (rendered last so it floats above cells)
  const tip = svg.append('g').attr('display', 'none')
  const tipBg = tip
    .append('rect')
    .attr('rx', 3)
    .attr('fill', '#1a1a1a')
    .attr('stroke', '#e0e0e0')
    .attr('stroke-width', 0.5)
  const tipText = tip
    .append('text')
    .attr('fill', '#ffffff')
    .attr('font-size', Math.max(10, fontSize + 1))
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', 'middle')

  // Light background covering the full grid
  g.append('rect')
    .attr('x', 0).attr('y', 0)
    .attr('width', gridW).attr('height', gridH)
    .attr('fill', '#f0f0f0')

  // Only render non-zero cells
  for (const [ri, ci, val] of cells) {
    if (val === 0 || ri >= size || ci >= size) continue
    const cx = margin.left + ci * cellSize + (cellSize - gap) / 2
    const cy = margin.top + ri * cellSize + (cellSize - gap) / 2

    g.append('rect')
      .attr('x', ci * cellSize)
      .attr('y', ri * cellSize)
      .attr('width', Math.max(1, cellSize - gap))
      .attr('height', Math.max(1, cellSize - gap))
      .attr('fill', colorFn(val))
      .attr('rx', gap > 0 ? 2 : 0)
      .style('cursor', 'default')
      .on('mouseenter', function () {
        d3.select(this).attr('opacity', 0.72)
        const label = `${val} answer${val !== 1 ? 's' : ''}`
        tipText.text(label)
        const charW = fontSize * 0.62
        const padX = 8
        const padY = 5
        const tw = label.length * charW + padX * 2
        const th = fontSize + 2 + padY * 2
        let tx = cx
        let ty = cy - (cellSize - gap) / 2 - th / 2 - 4
        tx = Math.max(tw / 2 + 2, Math.min(svgW - tw / 2 - 2, tx))
        ty = Math.max(th / 2 + 2, ty)
        tipBg.attr('x', tx - tw / 2).attr('y', ty - th / 2).attr('width', tw).attr('height', th)
        tipText.attr('x', tx).attr('y', ty)
        tip.attr('display', null)
      })
      .on('mouseleave', function () {
        d3.select(this).attr('opacity', 1)
        tip.attr('display', 'none')
      })
  }

  // Y-axis labels (only for positions defined in yLabelMap)
  for (const [key, label] of Object.entries(yLabelMap)) {
    const ri = Number(key)
    const isNumeric = /^\d+$/.test(label)
    g.append('text')
      .attr('x', -8)
      .attr('y', ri * cellSize + Math.max(1, cellSize - gap) / 2)
      .attr('text-anchor', 'end')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', fontSize)
      .attr('fill', isNumeric ? '#0a6b64' : '#6b6b6b')
      .attr('font-family', "'Space Grotesk', sans-serif")
      .text(label)
  }

  // X-axis labels (only for positions defined in xLabelMap)
  for (const [key, label] of Object.entries(xLabelMap)) {
    const ci = Number(key)
    const isNumeric = /^\d+$/.test(label)
    g.append('text')
      .attr('x', ci * cellSize + Math.max(1, cellSize - gap) / 2)
      .attr('y', size * cellSize + 12)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'hanging')
      .attr('font-size', fontSize)
      .attr('fill', isNumeric ? '#0a6b64' : '#6b6b6b')
      .attr('font-family', "'Space Grotesk', sans-serif")
      .text(label)
  }
}

function renderHeatmaps() {
  if (!granularityData.value) return
  const defs = granularityData.value[String(granularity.value)]
  if (!defs) return
  if (hmCooking.value && defs[0]) renderHeatmap(hmCooking.value, defs[0])
  if (hmCuisines.value && defs[1]) renderHeatmap(hmCuisines.value, defs[1])
}

const handleViewportChange = () => {
  renderHeatmaps()
}

onMounted(async () => {
  const res = await fetch('/data/granularity-data.json')
  granularityData.value = await res.json()
  renderHeatmaps()
  window.addEventListener('resize', handleViewportChange, { passive: true })
})
watch(granularity, renderHeatmaps)

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleViewportChange)
})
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
  font-family: 'Space Grotesk', sans-serif;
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
  box-shadow: 0 0 0.5rem rgba(0,0,0,0.12);
}

// --- App flow diagram ---
.app-flow-diagram {
  display: flex;
  align-items: center;
  gap: 0;
  margin: 0.5rem 0 2rem;
  padding: 1.5rem 1.25rem;
  border: 1px solid $border;
  border-radius: 0.75rem;
  background: $background-darker;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }
}

.afd-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.afd-col-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: $text-secondary;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.25rem;
  white-space: nowrap;
}

.afd-people {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  @media (max-width: 640px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
}

.afd-person {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: $text-secondary;
  transition: color 0.2s;

  svg {
    width: 1.6rem;
    height: 1.6rem;
    flex-shrink: 0;
  }

  &--active {
    color: $primary;
  }
}

.afd-person-label {
  font-size: 0.78rem;
  font-family: 'Space Mono', monospace;
  white-space: nowrap;
}

.afd-arrow-col {
  flex-shrink: 0;
  width: 70px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
}

.afd-arrows-svg {
  width: 70px;
  height: 220px;
  overflow: visible;
  display: block;

  @media (max-width: 640px) {
    display: none;
  }
}

.afd-down-arrow-svg {
  display: none;
  width: 20px;
  height: 40px;
  overflow: visible;

  @media (max-width: 640px) {
    display: block;
    margin: 0 auto;
  }
}

.afd-fan-path {
  stroke: $border;
  stroke-width: 1.5px;
  transition: stroke 0.2s;

  &--active {
    stroke: $primary;
  }
}

.afd-arrowhead {
  fill: $border;
  transition: fill 0.2s;

  &--active {
    fill: $primary;
  }
}

.afd-line {
  stroke: $border;
  transition: stroke 0.2s;

  &--active {
    stroke: $primary;
  }
}

.afd-straight-arrow {
  flex-shrink: 0;
  width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 640px) {
    width: 100%;
  }
}

.afd-horiz-arrow-svg {
  width: 60px;
  height: 20px;
  overflow: visible;
  display: block;

  @media (max-width: 640px) {
    display: none;
  }
}

.afd-box {
  border: 1.5px solid $border;
  border-radius: 0.5rem;
  padding: 0.9rem 1.25rem;
  min-width: 140px;
  background: $surface;
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: border-color 0.2s;

  &--active {
    border-color: $primary;
  }

  @media (max-width: 640px) {
    min-width: 0;
    width: 100%;
  }
}

.afd-box-title {
  font-size: 1rem;
  font-weight: 700;
  color: $text-primary;
  font-family: 'Space Grotesk', sans-serif;
  margin-bottom: 0.35rem;
}

.afd-box-desc {
  font-size: 0.82rem;
  line-height: 1.55;
  color: $text-secondary;
  margin: 0;
}

.afd-va-col {
  gap: 0.35rem;

  @media (max-width: 640px) {
    align-items: stretch;
  }
}

.afd-facilitator-icon {
  width: 2rem;
  height: 2rem;
  color: $text-secondary;
}

// --- Granularity toggle ---
.granularity-toggle {
  display: flex;
  gap: 0.5rem;
  margin: 1.25rem 0 1rem;
}

.gran-btn {
  padding: 0.45rem 1rem;
  border-radius: 2rem;
  border: 1.5px solid $border;
  background: $background-darker;
  font-size: 0.875rem;
  font-family: inherit;
  cursor: pointer;
  color: $text-secondary;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  &.active {
    background: $primary;
    color: $text-on-primary;
    border-color: $primary;
    font-weight: 600;
  }

  &:hover:not(.active) {
    border-color: $primary;
    color: $text-primary;
  }
}

.granularity-figure {
  margin: 0;
  max-width: none;
}

.heatmap-stack {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.heatmap-block {
  width: 100%;
  min-width: 0;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);

  svg {
    width: 100%;
    height: auto;
    display: block;
  }
}

// --- Inline image gallery ---
.inline-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.inline-gallery-item {
  margin: 0;

  img {
    width: 100%;
    border-radius: 0.5rem;
    border: 0.1rem solid $primary;
  }

  figcaption {
    padding: 0.4rem 0.25rem 0;
    font-size: 0.82rem;
    color: $text-secondary;
    font-style: italic;
  }
}

// --- Inline image gallery ---
.inline-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.inline-gallery-item {
  margin: 0;

  img {
    width: 100%;
    border-radius: 0.5rem;
    border: 0.1rem solid $primary;
  }

  figcaption {
    padding: 0.4rem 0.25rem 0;
    font-size: 0.82rem;
    color: $text-secondary;
    font-style: italic;
  }
}

// --- Data flow pipeline ---
.data-flow-intro {
  margin-bottom: 1.25rem;
  font-size: 0.95rem;
  line-height: 1.75;
  color: $text-primary;
}

.df-pipeline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.df-step-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 520px;
}

.df-node {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s, border-color 0.15s;

  &--source {
    border: 1.5px solid $border;
    background: $background-darker;
  }

  &--process {
    border: 1.5px solid rgba($primary, 0.35);
    background: rgba($primary, 0.06);
  }

  &--output {
    border: 1.5px solid $border;
    background: $background-darker;
  }

  &--active {
    border-color: $primary !important;
    background: $background !important;
  }

  &:hover:not(&--active) {
    border-color: $primary;
  }
}

.df-node-icon {
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  color: $text-secondary;

  svg {
    width: 100%;
    height: 100%;
  }
}

.df-node-title {
  flex: 1;
  font-size: 0.9rem;
  font-weight: 700;
  color: $text-primary;
  font-family: 'Space Grotesk', sans-serif;
}

.df-node-toggle {
  font-size: 0.65rem;
  color: $text-primary;
  flex-shrink: 0;
}

.df-node-desc {
  width: 100%;
  max-width: 520px;
  background: $background;
  border: 1px solid $primary;
  border-top: none;
  border-radius: 0 0 0.5rem 0.5rem;
  padding: 0.75rem 1.1rem;
  font-size: 0.88rem;
  line-height: 1.65;
  color: $text-primary;
}

.df-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 0.1rem 0;
}

.df-connector-line {
  width: 1.5px;
  height: 18px;
  background: $border;
}

.df-connector-label {
  font-size: 0.75rem;
  color: $text-primary;
  font-style: italic;
  padding: 0.1rem 0;
}

.df-connector-arrow {
  font-size: 0.6rem;
  color: $text-primary;
  line-height: 1;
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

  h4 {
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
