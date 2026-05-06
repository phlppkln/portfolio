<template>
  <div class="future-directions">
    <div v-for="direction in directions" :key="direction.title" class="future-direction">
      <h4>{{ direction.title }}</h4>
      <p>{{ direction.body }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const directions = [
  {
    title: 'Spatial Information',
    body: 'The infinite canvas encodes meaning through the location and size of elements. Further research could explore how spatial encodings can be leveraged more deliberately to enhance communication and interaction design.',
  },
  {
    title: 'Semantic Information',
    body: 'Words, annotations, and tags on the canvas form a latent semantic layer. Extracting and structuring this information could unlock novel collaborative applications beyond what sticky-note clustering currently enables.',
  },
  {
    title: 'Volume Visualization',
    body: 'The infinite canvas is inherently multidimensional — content can overlap, nest, and layer. This overlap with volume visualization techniques is largely unexplored territory for data-driven interactive articles.',
  },
  {
    title: 'Overview Visualization',
    body: 'Embedding traditional information visualization libraries within a Miro board could provide macro-level overviews of participant behavior and perspective — treating the board as a queryable visual database.',
  },
  {
    title: 'Gamestorming',
    body: 'Structured group activities and gamified frameworks introduce shared goals into open-ended canvas collaboration. Integrating gamestorming techniques could make the facilitation challenge more tractable.',
  },
  {
    title: 'Collaborative Storytelling',
    body: 'Narrative techniques and shared story structures could be woven into interactive articles on the canvas, creating more compelling and emotionally engaging participant experiences.',
  },
]
</script>

<style scoped lang="scss">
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
</style>
