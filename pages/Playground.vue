<template>
  <div class="playground-page">
    <ClientOnly>
      <P5Background class="header-canvas" />
    </ClientOnly>
    <div class="playground-header">
      <div class="header-content">
        <h1>Playground</h1>
        <p class="header-claim">
          Explorations in data visualization, interaction design, and creative coding. This is where I prototype and test ideas.
        </p>
      </div>
    </div>
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-4 col-md-6 col-sm-12">
          <TheBaseCard
            linkTo="/playground/radialMenu"
            imageAlt="Radial Menu"
            cardTitle="Radial Menu"
            cardDescription="Experimenting with radial menus to improve user experience by adding more interactivity."
            :cardHeight="0"
            :tags="['nuxt', 'vue', 'ui design', 'ux design', 'interactivity']"
          />
        </div>
        <div class="col-xl-4 col-md-6 col-sm-12">
          <TheBaseCard
            linkTo="/playground/internet-usage"
            imageSrc="/img/playground/wifi.svg"
            imageAlt="The Power of the Internet"
            cardTitle="The Power of the Internet"
            cardDescription="How did the percentage of people using the internet change from 1990 to 2022 in different countries/continents? Is there a correlation between internet usage and GDP of countries? Is there a correlation between internet usage and life satisfaction?"
            :cardHeight="0"
            :tags="['d3', 'nuxt', 'data visualization', 'information visualization', 'data exploration', 'line chart']"
          />
        </div>
        <div class="col-xl-4 col-md-6 col-sm-12">
          <TheBaseCard
            linkTo="#"
            imageAlt="This Portfolio — Built with AI"
            cardTitle="This Portfolio — Built with AI"
            cardDescription="Meta-exploration: this portfolio was restructured and updated with the help of an AI coding assistant, exploring how human-AI collaboration can accelerate creative development workflows."
            :cardHeight="0"
            :tags="['ai-assisted development', 'github copilot', 'nuxt', 'vue', 'meta']"
          />
        </div>
        <div class="col-xl-4 col-md-6 col-sm-12">
          <TheBaseCard
            linkTo="/playground/gaussian-blur"
            imageAlt="Gaussian Blur"
            cardTitle="Gaussian Blur"
            cardDescription="Visualizing Gaussian-blurred density distributions as interactive heatmaps. Sparse 100×100 grids with Gaussian-decayed clusters, rendered with D3."
            :cardHeight="0"
            :tags="['d3', 'nuxt', 'data visualization', 'heatmap', 'gaussian']"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.playground-page {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  background-color: $background;
}
.playground-header {
  position: relative;
  overflow: hidden;
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
}
</style>
