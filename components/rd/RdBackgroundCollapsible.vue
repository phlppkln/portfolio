<template>
  <details class="background-collapsible">
    <summary>
      <span class="bg-summary-title">{{ title }}</span>
      <span class="bg-summary-sub">{{ subtitle }}</span>
    </summary>
    <div class="bg-body">
      <slot />
    </div>
  </details>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
}>()
</script>

<style scoped lang="scss">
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

  :deep(p) {
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
    line-height: 1.75;
  }

  :deep(p:last-child) {
    margin-bottom: 0;
  }
}
</style>
