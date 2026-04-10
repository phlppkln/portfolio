<template>
  <div class="container">
    <h1>Online Self Assessment (OSA)</h1>
    <div class="h1-subtitle">
      A Study-Choice Support Tool for Prospective Students at TU Wien
    </div>

    <p class="project-meta">TU Wien &middot; Development, Design, Research &middot; 2020 – 2024</p>

    <p class="project-hook">
      The Online Self Assessment (OSA) of TU Wien is a study-choice support tool that can be completed
      from home. It aims to bring the content of a study programme closer to prospective students and thereby
      advise them in their study decision. Its goal is to enable an assessment of one's own interests and abilities
      and to encourage self-reflection. Through interactive tasks and information materials, participants get to
      know content from a study programme and gain a first insight into various areas. Designed for all programmes,
      it has so far been deployed for Computer Science.
    </p>

    <!-- Introduction -->
    <section class="project-section">
      <h2>Introduction</h2>
      <figure class="float-right">
        <NuxtImg src="/img/projects/osa/TU-Wien-Online-Self-Assessment.png"
          alt="TU Wien Online Self Assessment overview" />
        <figcaption>The OSA landing page introducing prospective students to the self-assessment process.</figcaption>
      </figure>
      <!-- TODO: Add your own introductory text about the problem space — why the OSA was needed, what gap it fills for prospective students at TU Wien. Replace this placeholder with your perspective on the problem. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Your own introductory text about the problem space — why the OSA was needed,
        what gap it fills for prospective students at TU Wien, and how the idea for the project came about.
      </div>
      <p>
        The Online Self Assessment is not to be understood as a test that must be completed and passed
        before starting one's studies. Instead, the OSA aims to provide more clarity about everyday study
        and professional life and thus offer an opportunity to better assess one's own suitability and
        enthusiasm for the programme and its content.
      </p>
      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">What is an OSA?</span>
          <span class="bg-summary-sub">Self-assessment, not an entrance exam</span>
        </summary>
        <div class="bg-body">
          <p>
            The Online Self Assessment is not to be understood as a test that must be completed and passed
            before starting one's studies. Instead, the OSA aims to provide more clarity about everyday study
            and professional life and thus offer an opportunity to better assess one's own suitability and
            enthusiasm for the programme and its content.
          </p>
          <p>
            Within the OSA, participants get to know fundamental information and tasks of a study programme
            at TU Wien. With the help of interactive examples, they review their personal interests and should
            thereby recognise whether they bring the appropriate motivation for learning and working on the
            content and problems of their desired programme.
          </p>
          <p>
            To this end, participants are introduced to individual subject areas of a programme through
            independent modules, work on corresponding tasks, and can provide a self-assessment of their
            abilities and interests. After completing all modules, an individualised feedback is presented
            that can be incorporated into a well-founded study decision.
          </p>
        </div>
      </details>
    </section>

    <!-- Motivation -->
    <section class="project-section">
      <h2>Motivation</h2>
      <!-- TODO: Add your personal motivation — why you worked on the OSA, why you think it is important, what drove you to invest years into this project. This should be explanatory and motivational text in your own voice. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Personal motivation text — why you worked on the OSA, why you believe it is important,
        and what drove you to invest years into this project. This should be explanatory and motivational text in your own voice.
      </div>
    </section>

    <!-- Approach -->
    <section class="project-section">
      <h2>Overall Approach</h2>
      <p>
        The overall approach was conducted as a design thinking process, iterating through several stages:
        a literature review to understand existing self-assessment tools and pedagogical frameworks, a proof
        of concept to validate the core interactive idea, expert interviews with professors to gather direction
        and ideas for the experiments, a first prototype of the full OSA, and a user study that helped identify
        areas for improvement and guided subsequent implementations.
      </p>
      <h3>Expert Interviews</h3>
      <p>
        Expert interviews with professors were conducted to gather ideas and direction for the experiments.
        These interviews helped identify which topics are most representative of the informatics study programme
        and how they could be translated into interactive, self-contained modules for the OSA.
      </p>
      <!-- TODO: Add details about the expert interviews — how many professors were interviewed, which faculties/departments, what key insights emerged, how their input shaped the choice of experiment topics (Variablen, Mit Sicherheit, Datenbanken, Graphen, Sortieren mit System). Add any relevant quotes or findings. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Details about the expert interviews — how many professors were interviewed, which
        faculties/departments, what key insights emerged, how their input shaped the choice of experiment topics.
        Add any relevant quotes or findings.
      </div>
      <!-- TODO: Add more detail about your design thinking approach — how the stages connected, what you learned at each step, any diagrams or timelines that illustrate the process. Describe how the iterative nature of the approach shaped the final product. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Expand on the design thinking approach — how the stages connected, what you learned
        at each step, any diagrams or timelines that illustrate the process. Describe how the iterative nature
        of the approach shaped the final product.
      </div>
    </section>

    <!-- Proof of Concept -->
    <section class="project-section">
      <h2>Proof of Concept: Selection Sort</h2>
      <p>
        The starting point for the proof of concept was the book <em>Abenteuer Informatik</em>, which provided
        inspiration for how informatics topics can be made tangible and interactive. This early prototype
        explores the idea of turning a sorting algorithm into a hands-on experience that requires no prior
        programming knowledge.
      </p>
      <!-- TODO: Expand on how "Abenteuer Informatik" specifically inspired the proof of concept — which ideas or examples from the book were most influential, and how they translated into the interactive prototype below. Also describe what this prototype demonstrates and how it relates to the later OSA experiments. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Expand on how <em>Abenteuer Informatik</em> specifically inspired the proof of concept
        — which ideas or examples from the book were most influential, and how they translated into the interactive
        prototype. Also describe what this prototype demonstrates and how it relates to the later OSA experiments.
      </div>
      <div class="prototype-embed">
        <iframe
          src="https://phlppkln.github.io/selection-sort-osa/"
          title="Selection Sort OSA Prototype"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          class="prototype-iframe"
        ></iframe>
        <p class="prototype-fallback">
          <a href="https://phlppkln.github.io/selection-sort-osa/" target="_blank" rel="noopener">
            Open the Selection Sort prototype in a new tab &rarr;
          </a>
        </p>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════ -->
    <!-- The OSA — the finished product                         -->
    <!-- ═══════════════════════════════════════════════════════ -->
    <section class="project-section">
      <h2>The OSA</h2>
      <p>
        The following presents the finished and released Online Self Assessment — the product that emerged
        from the design thinking process, proof of concept, expert interviews, and user study. It shows what
        the OSA includes, what participants must do, and how the results are presented.
      </p>
      <!-- TODO: Add your own introductory text for this section — set the scene for showing the finished product. You could describe how it felt to see it deployed, what the final scope turned out to be, etc. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Your own introductory text for this section — set the scene for showing the
        finished product. You could describe how it felt to see it deployed, what the final scope turned out
        to be, etc.
      </div>
    </section>

    <!-- The OSA: How It Works -->
    <section class="project-section">
      <h3>How It Works</h3>
      <p>
        No specialised preparation is required for the OSA. The OSA can be interrupted and resumed later,
        but it is recommended to complete it in one sitting. For a full completion, participants should
        allow approximately 90–120 minutes.
      </p>
      <p>
        After selecting the OSA for a programme, participants see a group of independent modules that must
        be fully completed. The individual modules can be worked through in any order, but since some content
        may build on previous modules, it is recommended to follow the suggested order. The information
        sections and results can be reviewed at any time, but the tasks and questionnaires cannot be
        repeated.
      </p>
      <p>
        The OSA Computer Science consists of four parts:
      </p>

      <!-- Four Parts -->
      <div class="pillars pillars--four">
        <div class="pillar">
          <div class="pillar-num">1</div>
          <h4>About Informatics</h4>
          <p>
            An introductory module providing an overview of the field and application area of informatics.
            Participants learn about the breadth of informatics as a discipline and what can be studied at
            the Faculty of Informatics at TU Wien.
          </p>
        </div>
        <div class="pillar">
          <div class="pillar-num">2</div>
          <h4>Experiments</h4>
          <p>
            Solving everyday problems using the tools of informatics. While working on these tasks,
            participants experience how informatics thinks and operates. They can check for themselves
            to what extent such requirements suit them.
          </p>
          <p class="pillar-note">
            At least four of the five experiment modules must be completed to unlock the results.
          </p>
        </div>
        <div class="pillar">
          <div class="pillar-num">3</div>
          <h4>Personal Questionnaire</h4>
          <p>
            <em>Fit für das Informatikstudium?!</em> — through this questionnaire, participants have the
            opportunity to learn about their expectations and motivation regarding an informatics programme
            and the informatics profession. Through well-chosen questions, they find out what suits them
            and what they find rather uninteresting.
          </p>
        </div>
        <div class="pillar">
          <div class="pillar-num">4</div>
          <h4>Results</h4>
          <p>
            After completing all modules of the OSA, participants find a detailed presentation of their
            results. It can be surprising or confirming to see what was accomplished throughout the OSA.
          </p>
        </div>
      </div>

      <!-- TODO: Add an image showing the four parts in context (e.g. a screenshot of the OSA module selection or an overview diagram). -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Image showing the four parts in context — e.g. a screenshot of the OSA module
        selection or an overview diagram illustrating how the parts relate.
      </div>
    </section>

    <!-- The OSA: Experiments -->
    <section class="project-section">
      <h2>Experiments</h2>
      <p>
        The experiments form the main part of the OSA. Each experiment interactively shows prospective students
        a specific representative topic of the informatics study programme and professional field. They serve
        to inform applicants about content and activities in everyday study life through interactive tasks and
        further information. The tasks are designed so that it is always possible to complete them — after
        multiple incorrect attempts, the correct solution is displayed.
      </p>
      <p>The following experiments were created for the OSA:</p>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Variablen</span>
          <span class="bg-summary-sub">Variables as fundamental building blocks of programming</span>
        </summary>
        <div class="bg-body">
          <p>
            In informatics, variables play a fundamental role as basic building blocks of programming and
            data processing. Variables serve as storage locations in a computer's working memory where values
            can be stored and retrieved or changed during the runtime of a programme.
          </p>
          <p>
            In this module, participants learn what variables are and how they are constructed, where they
            are needed, how they can be meaningfully used in a programme, and how values can be swapped
            between variables — with interactive examples.
          </p>
        </div>
      </details>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Mit Sicherheit</span>
          <span class="bg-summary-sub">Encryption methods and how they are applied in informatics</span>
        </summary>
        <div class="bg-body">
          <p>
            Most people have heard of hacking attacks. They know that caution is required with sensitive
            data on the internet. To protect such data, different methods of encryption are used. But how
            does encryption on the internet actually work?
          </p>
          <p>
            In this module, participants learn which encryption methods exist and how they are applied in
            informatics. They interactively try out decryption themselves.
          </p>
        </div>
      </details>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Datenbanken</span>
          <span class="bg-summary-sub">Fundamentals of databases and SQL</span>
        </summary>
        <div class="bg-body">
          <p>
            Databases enable the capture, storage, and provision of related, structured data with
            well-defined data formats. They support the efficient querying, modification, and analysis
            of this data to fulfil information needs in various application areas.
          </p>
          <p>
            In this module, participants explore the fundamentals of databases, including the structure
            of SQL (Structured Query Language), methods for adding and querying data, as well as essential
            DBMS statements and functions, with particular attention to syntax — through hands-on application.
          </p>
        </div>
      </details>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Graphen</span>
          <span class="bg-summary-sub">Structured representation of complex data through graphs</span>
        </summary>
        <div class="bg-body">
          <p>
            Complex data structures with countless connections between individual data points can quickly
            become confusing. Through graphs, we can represent this data in a structured and understandable
            way. They are therefore a nearly ubiquitous topic in informatics and allow data to be displayed
            in a visual form.
          </p>
          <p>
            In this module, participants learn how graphs are used in informatics and what different types
            of graphs exist. They learn the fundamentals applied in informatics to create and analyse graphs,
            and try to represent data in a new way.
          </p>
        </div>
      </details>

      <details class="background-collapsible">
        <summary>
          <span class="bg-summary-title">Sortieren mit System</span>
          <span class="bg-summary-sub">Teaching a computer how to sort</span>
        </summary>
        <div class="bg-body">
          <p>
            Humans are usually able to intuitively sort a few elements by a characteristic. But they quickly
            reach their limits with larger quantities. For a computer, however, it makes hardly any difference.
            But how do computer programmes actually sort?
          </p>
          <p>
            In this module, participants learn how to teach a computer to sort. To do this, they create a
            so-called sorting algorithm. It is interactive and fun.
          </p>
        </div>
      </details>
    </section>

    <!-- Experiment Flow -->
    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">1</span> Introductory Text &amp; Topic Description</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/osa/mit_sicherheit.png"
          alt="Introduction page of a module" />
        <p>
          Each experiment begins with an introductory text that describes the topic and provides context.
          Participants learn what the module is about and why the subject is relevant to informatics.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">2</span> Optional Interactive Tutorial</h4>
      <div class="phase-layout">
        <p>
          Some experiments include an optional interactive tutorial before the first task. This tutorial
          walks participants through the mechanics and concepts they will need, ensuring they can approach
          the task with confidence.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">3</span> First Interactive Task (Easy)</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/osa/mit_sicherheit_assign1.png"
          alt="An easy interactive task" />
        <p>
          The first interactive task introduces the core concept at a beginner-friendly level. Participants
          solve the task hands-on — no prior knowledge is required.
        </p>
        <p>
          Every interactive task uses a three-step feedback logic when a participant answers incorrectly:
        </p>
        <ol class="feedback-steps">
          <li><strong>Something is wrong</strong> — the participant is told that their answer is incorrect, without further detail.</li>
          <li><strong>What is wrong</strong> — the participant is told specifically what part of their answer is wrong.</li>
          <li><strong>The solution</strong> — the correct answer is revealed, so every participant can move forward.</li>
        </ol>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">4</span> Additional Information</h4>
      <div class="phase-layout">
        <p>
          After the first task, participants receive more information about the topic — deepening
          what was covered in the first task and providing general context for what follows.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">5</span> Introduction to Harder Task</h4>
      <div class="phase-layout">
        <p>
          A bridging section introduces the harder task. It explains what makes the next challenge
          more complex and what new concepts or techniques are involved.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">6</span> Optional Tutorial for Second Task</h4>
      <div class="phase-layout">
        <p>
          Again, an optional interactive tutorial may be provided to prepare participants for the
          harder task ahead.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">7</span> Second Interactive Task (Harder)</h4>
      <div class="phase-layout">
        <NuxtImg class="phase-image" src="/img/projects/osa/mit_sicherheit_assign2.png"
          alt="A harder interactive task" />
        <p>
          The second interactive task raises the difficulty. Participants apply what they have learned
          to a more challenging problem. The same three-step feedback logic applies here:
        </p>
        <ol class="feedback-steps">
          <li><strong>Something is wrong</strong> — the participant is told that their answer is incorrect.</li>
          <li><strong>What is wrong</strong> — the participant receives a specific hint about their mistake.</li>
          <li><strong>The solution</strong> — the correct answer is shown, ensuring everyone can complete the experiment.</li>
        </ol>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">8</span> Further Information</h4>
      <div class="phase-layout">
        <p>
          After the harder task, additional information is provided about the topic — covering details
          and broader context related to the tasks that were completed.
        </p>
      </div>
    </section>

    <section class="project-section phase-section">
      <h4 class="phase-heading"><span class="phase-num">9</span> Optional Appendix</h4>
      <div class="phase-layout">
        <p>
          Some experiments include an optional appendix with supplementary material about the topic
          for participants who want to explore further.
        </p>
      </div>
    </section>

    <!-- Results & Analysis -->
    <section class="project-section">
      <h2>Results &amp; Analysis</h2>
      <p>
        After completing all modules of the OSA, participants find a detailed presentation of their results.
        All modules above must have been completed first. It can be surprising or confirming to see what was
        accomplished throughout the OSA.
      </p>
      <p>
        After completing the experiments, the OSA provides participants with an analysis of how the experiments
        were solved. This gives prospective students feedback on their approach and helps them understand how
        they performed relative to the tasks.
      </p>
      <!-- TODO: Add further details about results and experiment analysis — what exactly they show (e.g. comparison with other participants, correctness rates, solving process visualization). Add a screenshot of the results/analysis view. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Further details about the results and experiment analysis — what exactly they show
        (e.g. comparison with other participants, correctness rates, solving process visualization). Add a
        screenshot of the results/analysis view.
      </div>
    </section>

    <!-- User Study -->
    <section class="project-section">
      <h2>User Study</h2>
      <!-- TODO: Add details about the user study — methodology, number of participants, key findings, what was learned, how it influenced the design of the OSA. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> User study details — methodology, number of participants, key findings, what was
        learned, and how it influenced the design of the OSA. Add any relevant images or diagrams from the study.
      </div>
    </section>

    <!-- Outcome, Impact & Future Directions -->
    <section class="project-section">
      <h2>Outcome, Impact &amp; Future Directions</h2>
      <p>
        The OSA was first deployed as a mandatory component of TU Wien's
        computer science admissions in 2024. It serves as both a study-preparation
        tool and a signal for prospective students to reflect on fit before committing to a programme.
      </p>
      <!-- TODO: Add further details — usage statistics, student feedback, how it influenced admissions, expansion plans to other programmes, personal reflections on the project, and future directions. -->
      <div class="content-placeholder">
        <strong>TODO:</strong> Further details — usage statistics, student feedback, how it influenced
        admissions outcomes, expansion plans to other programmes, personal reflections, and future directions.
      </div>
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
      <a href="https://phlppkln.github.io/selection-sort-osa/" target="_blank" rel="noopener">Selection Sort Prototype (GitHub Pages)</a>
    </div>
    <!-- TODO: Add link to the GitHub repository and any other relevant resources (e.g. the live OSA, publications, etc.) -->
    <div class="content-placeholder">
      <strong>TODO:</strong> Add link to the GitHub repository and any other relevant resources (e.g. the live OSA, publications, etc.)
    </div>
  </div>
</template>

<script setup lang="ts">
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
    font-family: 'Space Grotesk', sans-serif;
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
  font-family: 'Space Grotesk', sans-serif;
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
</style>
