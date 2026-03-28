<template>
  <div class="playground-page">
    <p class="intro-menu-page">
      Explorations in data visualization, interaction design, and creative coding. This is where I prototype ideas and test boundaries.
    </p>
    <div class="projects-grid">
      <TheBaseCard
        linkTo="/playground/three"
        imageAlt="Three.js Experiments"
        cardTitle="Three.js Experiments"
        cardDescription="Exploring the possibilities of Three.js."
        :cardHeight="0"
        v-if="false"
      />

      <TheBaseCard
        linkTo="/playground/radialMenu"
        imageAlt="Radial Menu"
        cardTitle="Radial Menu"
        cardDescription="Experimenting with radial menus to improve user experience by adding more interactivity."
        :cardHeight="0"
        :tags="['nuxt', 'vue', 'ui design', 'ux design', 'interactivity']"
      />

      <TheBaseCard
        linkTo="/playground/p5"
        imageAlt="p5.js Experiments"
        cardTitle="p5.js Experiments"
        cardDescription="Experimenting with p5.js to improve user experience by adding more interactivity."
        :cardHeight="0"
        :tags="['nuxt', 'vue', 'ui design', 'p5.js', 'ux design', 'interactivity']"
      />

      <TheBaseCard
        linkTo="/playground/internetUsage"
        imageSrc="/img/playground/wifi.svg"
        imageAlt="The Power of the Internet"
        cardTitle="The Power of the Internet"
        cardDescription="How did the percentage of people using the internet change from 1990 to 2022 in different countries/continents? 
        Is there a correlation between internet usage and GDP of countries? 
        Is there a correlation between internet usage and life satisfaction?"
        :cardHeight="0"
        :tags="['d3', 'nuxt', 'data visualization', 'information visualization', 'data exploration', 'line chart']"
      />

      <TheBaseCard
        linkTo="#"
        imageAlt="This Portfolio — Built with AI"
        cardTitle="This Portfolio — Built with AI"
        cardDescription="Meta-exploration: this portfolio was restructured and updated with the help of an AI coding assistant, exploring how human-AI collaboration can accelerate creative development workflows."
        :cardHeight="0"
        :tags="['ai-assisted development', 'github copilot', 'nuxt', 'vue', 'meta']"
      />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.playground-page {
  padding: 0 2rem;
}
</style>
