<template>
  <div class="hero-section">
    <div class="hero-content">
      <h1 class="hero-name">Philipp Klein</h1>
      <h2 class="hero-title">UX Engineer & Product Designer</h2>
      <p class="hero-tagline">Creating interactive, human-centered digital experiences that blend design, technology, and user insights.</p>
      <div class="hero-bio">
        <p>With a Master's in Media and Human-Centered Computing, I specialize in building data-driven interfaces that empower users to explore, understand, and make informed decisions. My work spans UX/UI design, frontend engineering, and interaction design, always prioritizing accessibility and innovation.</p>
      </div>
      <div class="hero-ctas">
        <NuxtLink to="/projects" class="cta-button primary">View Projects</NuxtLink>
        <NuxtLink to="/playground" class="cta-button secondary">Explore Playground</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No script needed for static content
</script>

<style scoped lang="scss">
.hero-section {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-image: url('/img/background.png');
  background-size: cover;
  background-position: center;
  background-color: $background;
  padding: 2rem;
}

.hero-content {
  text-align: center;
  max-width: 800px;
}

.hero-name {
  font-size: 3rem;
  font-weight: bold;
  color: $primary;
  margin-bottom: 0.5rem;
}

.hero-title {
  font-size: 1.5rem;
  font-weight: normal;
  color: $secondary;
  margin-bottom: 1rem;
}

.hero-tagline {
  font-size: 1.2rem;
  color: black;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.hero-bio {
  font-size: 1rem;
  color: black;
  margin-bottom: 2rem;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-ctas {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-button {
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background-color 0.3s ease;

  &.primary {
    background-color: $primary;
    color: white;

    &:hover {
      background-color: color.scale(#036, $lightness: -30%);;
    }
  }

  &.secondary {
    background-color: transparent;
    color: $secondary;
    border: 2px solid $secondary;

    &:hover {
      background-color: $secondary;
      color: white;
    }
  }
}

@media (max-width: 768px) {
  .hero-name {
    font-size: 2.5rem;
  }

  .hero-title {
    font-size: 1.3rem;
  }

  .hero-tagline {
    font-size: 1.1rem;
  }

  .hero-bio {
    font-size: 0.95rem;
  }

  .cta-button {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }
}
</style>