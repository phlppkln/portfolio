<template>
  <div class="container">
    <h1>Gaussian Blur</h1>
    <p class="description">
      Exploring how Gaussian-blurred density distributions look when rendered as a heatmap.
      Each cell represents the number of responses placed in that region of a 100×100 grid,
      with values falling off from cluster centres following a Gaussian decay.
    </p>

    <GaussianBlur />
  </div>
</template>

<script setup lang="ts">
import GaussianBlur from '@/components/playground/GaussianBlur.vue'
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  font-family: 'Space Grotesk', sans-serif;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.description {
  color: #6b6b6b;
  line-height: 1.65;
  margin-bottom: 2rem;
  max-width: 680px;
}
</style>
