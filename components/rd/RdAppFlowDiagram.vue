<template>
  <div class="app-flow-diagram" role="img" aria-label="Application flow diagram">
    <!-- Participants column -->
    <div
      class="afd-col afd-participants"
      @mouseenter="activeNode = 'participants'"
      @mouseleave="activeNode = null"
    >
      <div class="afd-col-label">Participants</div>
      <div class="afd-people">
        <div
          v-for="(p, i) in participants"
          :key="i"
          :class="['afd-person', { 'afd-person--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="afd-person-label">{{ p }}</span>
        </div>
      </div>
    </div>

    <!-- Fan arrows (desktop) / down arrow (mobile) -->
    <div class="afd-arrow-col">
      <svg class="afd-arrows-svg" viewBox="0 0 60 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          v-for="(p, i) in participants"
          :key="i"
          :d="`M 0 ${participantY(i)} C 30 ${participantY(i)} 30 110 58 110`"
          :class="['afd-fan-path', { 'afd-fan-path--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
          fill="none"
        />
        <polygon
          points="58,106 66,110 58,114"
          :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
        />
      </svg>
      <!-- Mobile: single down arrow -->
      <svg class="afd-down-arrow-svg" viewBox="0 0 20 40" xmlns="http://www.w3.org/2000/svg">
        <line x1="10" y1="0" x2="10" y2="32"
          :class="['afd-line', { 'afd-line--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
          stroke-width="1.5"/>
        <polygon
          points="6,30 10,40 14,30"
          :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'participants' || activeNode === 'ground-truth' }]"
        />
      </svg>
    </div>

    <!-- Ground Truth box -->
    <div
      :class="['afd-box', { 'afd-box--active': activeNode === 'ground-truth' }]"
      @mouseenter="activeNode = 'ground-truth'"
      @mouseleave="activeNode = null"
    >
      <div class="afd-box-title">Ground Truth</div>
      <p class="afd-box-desc">The Miro board acts as a visual database — sticky note positions, frame boundaries, and (spatial) relationships are the raw dataset.</p>
    </div>

    <!-- Straight arrow (desktop) / down arrow (mobile) -->
    <div class="afd-straight-arrow">
      <svg class="afd-horiz-arrow-svg" viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="10" x2="50" y2="10"
          :class="['afd-line', { 'afd-line--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
          stroke-width="1.5"/>
        <polygon
          points="50,6 60,10 50,14"
          :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
        />
      </svg>
      <svg class="afd-down-arrow-svg" viewBox="0 0 20 40" xmlns="http://www.w3.org/2000/svg">
        <line x1="10" y1="0" x2="10" y2="32"
          :class="['afd-line', { 'afd-line--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
          stroke-width="1.5"/>
        <polygon
          points="6,30 10,40 14,30"
          :class="['afd-arrowhead', { 'afd-arrowhead--active': activeNode === 'ground-truth' || activeNode === 'va-system' }]"
        />
      </svg>
    </div>

    <!-- VA System column -->
    <div
      class="afd-col afd-va-col"
      @mouseenter="activeNode = 'va-system'"
      @mouseleave="activeNode = null"
    >
      <div class="afd-col-label">Facilitator</div>
      <svg class="afd-facilitator-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <div :class="['afd-box', { 'afd-box--active': activeNode === 'va-system' }]">
        <div class="afd-box-title">VA System</div>
        <p class="afd-box-desc">The facilitator reads the heatmap and explores granularity to surface patterns in the group's collective responses.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeNode = ref<string | null>(null)
const participants = ['P1', 'P2', 'P3', 'P4', 'P5']

const participantY = (i: number) => {
  const total = participants.length
  const spacing = 200 / (total - 1)
  return 10 + i * spacing
}
</script>

<style scoped lang="scss">
.app-flow-diagram {
  display: flex;
  align-items: center;
  gap: 0;
  margin: 0.5rem 0 2rem;
  padding: 1.5rem 1.25rem;
  border: 1px solid $border;
  border-radius: 0.75rem;
  background: $background-darker;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }
}

.afd-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.afd-col-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: $text-secondary;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.25rem;
  white-space: nowrap;
}

.afd-people {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  @media (max-width: 640px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
}

.afd-person {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: $text-secondary;
  transition: color 0.2s;

  svg {
    width: 1.6rem;
    height: 1.6rem;
    flex-shrink: 0;
  }

  &--active {
    color: $primary;
  }
}

.afd-person-label {
  font-size: 0.78rem;
  font-family: 'Space Mono', monospace;
  white-space: nowrap;
}

.afd-arrow-col {
  flex-shrink: 0;
  width: 70px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
}

.afd-arrows-svg {
  width: 70px;
  height: 220px;
  overflow: visible;
  display: block;

  @media (max-width: 640px) {
    display: none;
  }
}

.afd-down-arrow-svg {
  display: none;
  width: 20px;
  height: 40px;
  overflow: visible;

  @media (max-width: 640px) {
    display: block;
    margin: 0 auto;
  }
}

.afd-fan-path {
  stroke: $border;
  stroke-width: 1.5px;
  transition: stroke 0.2s;

  &--active {
    stroke: $primary;
  }
}

.afd-arrowhead {
  fill: $border;
  transition: fill 0.2s;

  &--active {
    fill: $primary;
  }
}

.afd-line {
  stroke: $border;
  transition: stroke 0.2s;

  &--active {
    stroke: $primary;
  }
}

.afd-straight-arrow {
  flex-shrink: 0;
  width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 640px) {
    width: 100%;
  }
}

.afd-horiz-arrow-svg {
  width: 60px;
  height: 20px;
  overflow: visible;
  display: block;

  @media (max-width: 640px) {
    display: none;
  }
}

.afd-box {
  border: 1.5px solid $border;
  border-radius: 0.5rem;
  padding: 0.9rem 1.25rem;
  min-width: 140px;
  background: $surface;
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: border-color 0.2s;

  &--active {
    border-color: $primary;
  }

  @media (max-width: 640px) {
    min-width: 0;
    width: 100%;
  }
}

.afd-box-title {
  font-size: 1rem;
  font-weight: 700;
  color: $text-primary;
  font-family: 'Space Grotesk', sans-serif;
  margin-bottom: 0.35rem;
}

.afd-box-desc {
  font-size: 0.82rem;
  line-height: 1.55;
  color: $text-secondary;
  margin: 0;
}

.afd-va-col {
  gap: 0.35rem;

  @media (max-width: 640px) {
    align-items: stretch;
  }
}

.afd-facilitator-icon {
  width: 2rem;
  height: 2rem;
  color: $text-secondary;
}
</style>
