<template>
  <div class="container">
    <h1>Online Self Assessment (OSA)</h1>

    <TheBaseProjectInfo
      role="Development, Design, Research"
      timeRange="2020 – 2024"
    />

    <section class="project-section">
      <h2>The Problem</h2>
      <p>
        At TU Wien, the gap between prospective students' expectations and the
        reality of studying computer science was significant. Many students
        arrived underprepared — not because of ability, but because they had no
        way to realistically preview study content before enrolling.
      </p>
      <p>
        Das Online Self Assessment ist jedoch nicht als Test zu verstehen, der
        vor dem Studienbeginn absolviert und bestanden werden muss. Stattdessen
        soll das OSA mehr Klarheit über Studien- und Berufsalltag vermitteln und
        so eine Möglichkeit bieten, Eignung und Begeisterung für das Studium und
        dessen Inhalte selbst besser einschätzen zu können.
      </p>
      <h2>Wie es funktioniert</h2>
      <p>
        Für das OSA ist keine fachliche Vorbereitung notwendig. Teilnehmer:innen
        wählen ein OSA für ein bestimmtes Studium aus um in diesem mehrere
        voneinander unabhängige Module bearbeiten zu können. Einige dieser
        Module stellen die Experimente dar, die jeweils aus folgenden drei
        Punkten bestehen:
      </p>

      <ul>
        <li>einer kurzen Einführung in einen Themenbereich des Studiums,</li>
        <li>
          interaktiv zu bearbeitenden Aufgabenstellungen aus diesem Bereich,
        </li>
        <li>als auch zu weiterführenden Informationen</li>
      </ul>

      <h2>Experimentierbeispiele</h2>
      <p>
        Die Experimentierbeispiele stellen den Hauptteil des OSA dar. Sie dienen
        dazu, die Bewerber:innen durch interaktive Aufgaben und weiterführende
        Informationen über Inhalte und Tätigkeiten im Studienalltag zu
        informieren.
      </p>
      <p>
              Das Online Self Assessment (kurz OSA) der Technischen Universität Wien
        ist eine Unterstützung bei der Studienwahl, die bequem von zu Hause aus
        durchgeführt werden kann. Ziel des OSA ist es, eine Einschätzung der
        eigenen Interessen und Fähigkeiten zu ermöglichen sowie zur
        Selbstreflexion anzuregen.
      </p>
      <p>
        Teilnehmer:innen bearbeiten mehrere voneinander unabhängige Module, die
        Inhalte aus dem Studienalltag vorstellen. Die Experimentierbeispiele —
        interaktive Aufgaben aus verschiedenen Themenbereichen — bilden den
        Hauptteil. Sie sind so gestaltet, dass alle Aufgaben abgeschlossen
        werden können: wird eine Aufgabe mehrfach falsch bearbeitet, wird die
        korrekte Lösung gezeigt.
      </p>  
      <p>
        In unterschiedlichen Themenbereichen können Teilnehmer:innen eine einfache 
        Aufgaben bearbeiten. Diese sind so gestaltet, dass es immer möglich ist, diese abzuschließen.
        So wird nach einer mehrmaligen falschen Bearbeitung, die korrekte Lösung angezeigt.
      </p>
      <p>
        Das OSA ist kein Test, der bestanden werden muss — es ist ein
        Orientierungsangebot, das mehr Klarheit über den Studien- und
        Berufsalltag vermitteln soll.
      </p>
    </section>

    <div class="row image-gallery-container">
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/osa/mit_sicherheit_assign1.png" />
        <p class="image-description">Ein Kryptographie-Experiment: Teilnehmer:innen lösen interaktive Verschlüsselungsaufgaben.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/osa/mit_sicherheit_assign2.png" />
        <p class="image-description">Schrittweise Rückmeldung führt durch die Aufgabe — kein Vorwissen erforderlich.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/osa/sortieren_mit_system.png" />
        <p class="image-description">Sortieraufgaben vermitteln algorithmisches Denken spielerisch.</p>
      </div>
      <div class="col-md-6 col-sm-12">
        <NuxtImg class="image" src="/img/projects/osa/mit_sicherheit.png" />
        <p class="image-description">Einführungsseite in ein Modul — Kontext vor der interaktiven Aufgabe.</p>
      </div>
    </div>

    <section class="project-section">
      <h2>Impact</h2>
      <p>
        The OSA was first deployed as a mandatory component of TU Wien's
        computer science admissions in 2024. It serves as both a study-preparation 
        tool and a signal for prospective students to reflect on fit before committing to a programme.
      </p>
    </section>

    <section class="project-section">
      <h2>Tools &amp; Languages</h2>
      <ul>
        <li>Vue.js</li>
        <li>Strapi</li>
        <li>JavaScript</li>
        <li>D3.js</li>
        <li>Chart.js</li>
        <li>Figma</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts"></script>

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
  margin: 1rem 0;
  border-radius: 0.5rem;
  box-shadow: 0 0 1rem $secondary;
  border: 0.3rem solid $primary;
  padding: 0.5rem;
  background-color: white;
}

.image-description {
  padding: 0.5rem 0 1rem;
  font-size: 0.9rem;
  color: $text-secondary;
  font-style: italic;
}
</style>
