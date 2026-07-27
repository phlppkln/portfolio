<template>
  <article class="project-entry" :class="{ 'image-right': imageOnRight }">
    <div class="entry-image-col">
      <NuxtLink :to="linkTo" class="image-link" tabindex="-1" aria-hidden="true">
        <div class="entry-image-wrapper">
          <NuxtImg class="entry-image" :src="imageSrc" :alt="imageAlt" />
        </div>
      </NuxtLink>
    </div>
    <div class="entry-content-col">
      <div class="entry-meta">
        <span class="entry-time">{{ timeRange }}</span>
        <span class="entry-separator" aria-hidden="true">·</span>
        <span class="entry-role">{{ role }}</span>
      </div>
      <NuxtLink :to="linkTo" class="title-link">
        <h2 class="entry-title">{{ title }}</h2>
      </NuxtLink>
      <p v-if="subtitle" class="entry-subtitle">{{ subtitle }}</p>
      <p class="entry-tldr">{{ tldr }}</p>
      <div class="tags-container">
        <span class="tag" v-for="(tag, i) in tags" :key="i">{{ tag }}</span>
      </div>
      <NuxtLink :to="linkTo" class="entry-cta">
        View Project <span class="cta-arrow" aria-hidden="true">→</span>
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps({
  linkTo: {
    type: String,
    required: true,
  },
  imageSrc: {
    type: String,
    required: true,
  },
  imageAlt: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: false,
  },
  tldr: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  timeRange: {
    type: String,
    required: true,
  },
  tags: {
    type: Array as () => string[],
    required: false,
    default: () => [],
  },
  imageOnRight: {
    type: Boolean,
    required: false,
    default: false,
  },
});
</script>

<style scoped lang="scss">
.project-entry {
  display: grid;
  grid-template-columns: 260px 1fr;
  height: 180px;
  border-top: 1px solid $border;
  transition: background-color $transition-base;

  &:last-child {
    border-bottom: 1px solid $border;
  }

  &:hover {
    background-color: $background-darker;
  }

  &.image-right {
    .entry-image-col {
      order: 2;
    }
    .entry-content-col {
      order: 1;
    }
  }
}

.entry-image-col {
  overflow: hidden;
  background-color: $surface;
  height: 100%;
  padding: 0.75rem;
}

.image-link {
  display: block;
  height: 100%;
}

.entry-image-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: $radius-md;

  .entry-image,
  .entry-image :deep(picture),
  .entry-image :deep(img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }
}

.entry-image-col:hover .entry-image :deep(img),
.entry-image-col:hover .entry-image {
  transform: scale(1.04);
}

.entry-content-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1rem 1.75rem;
  overflow: hidden;
}

.entry-meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: $text-secondary;
  margin-bottom: 0.5rem;
  font-family: "Space Grotesk", sans-serif;
}

.entry-separator {
  color: $secondary;
}

.title-link {
  text-decoration: none !important;

  &:hover .entry-title {
    text-decoration: underline;
    text-decoration-color: $secondary;
  }
}

.entry-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: $primary !important;
  margin: 0 0 0.35rem 0;
  padding-top: 0 !important;
  font-family: "Space Grotesk", sans-serif;
  line-height: 1.2;
  transition: color 0.2s ease;
}

.entry-subtitle {
  font-size: 0.85rem;
  color: $text-secondary;
  font-style: italic;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.entry-tldr {
  color: $text-primary;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 0.75rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags-container {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-bottom: 1rem;
}

.tag {
  display: inline-block;
  padding: 0.15rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: $secondary;
  color: $text-on-secondary;
  border-radius: 0.25rem;
  letter-spacing: 0.02em;
}

.entry-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: "Space Grotesk", sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  color: $primary !important;
  text-decoration: none !important;
  border-bottom: 2px solid $primary;
  padding-bottom: 0.1rem;
  width: fit-content;
  transition: color 0.2s ease, border-color 0.2s ease, gap 0.2s ease;

  &:hover {
    color: $secondary !important;
    border-color: $secondary;
    gap: 0.7rem;
  }
}

.cta-arrow {
  transition: transform 0.2s ease;
}

.entry-cta:hover .cta-arrow {
  transform: translateX(3px);
}

@media (max-width: 900px) {
  .project-entry {
    grid-template-columns: 1fr;
    height: auto;

    &.image-right {
      .entry-image-col {
        order: 1;
      }
      .entry-content-col {
        order: 2;
      }
    }
  }

  .entry-image-col {
    height: 200px;
  }

  .entry-content-col {
    padding: 1rem 1.25rem;
  }
}
</style>
