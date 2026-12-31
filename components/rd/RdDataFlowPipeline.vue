<template>
  <div>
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
        <button
          type="button"
          :class="['df-node', `df-node--${step.type}`, { 'df-node--active': activeDataStep === i }]"
          @click="activeDataStep = activeDataStep === i ? null : i"
          :aria-expanded="activeDataStep === i"
        >
          <span v-if="step.icon" class="df-node-icon" v-html="step.icon"></span>
          <span class="df-node-title">{{ step.title }}</span>
          <span class="df-node-toggle">{{ activeDataStep === i ? '▲' : '▼' }}</span>
        </button>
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
</template>

<script setup lang="ts">
import { ref } from 'vue'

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
</script>

<style scoped lang="scss">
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
  color: inherit;
  text-align: left;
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
    border-color: $primary;
    background: $background;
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
</style>
