<template>
  <!-- Mobile-only chart inside the drawer -->
  <div class="drawer-chart">
    <DebugChart :distribution="distribution" />
  </div>

  <div v-for="ctrl in controls" :key="ctrl.key" class="debug-row">
    <label class="debug-label">
      {{ ctrl.label }}
      <span class="debug-value">{{ cfg[ctrl.key] }}</span>
    </label>
    <input
      type="range"
      :min="ctrl.min"
      :max="ctrl.max"
      :step="ctrl.step"
      :value="cfg[ctrl.key]"
      @input="cfg[ctrl.key] = +($event.target as HTMLInputElement).value"
    />
  </div>
</template>

<script setup lang="ts">
import DebugChart from "./DebugChart.vue";
import { cfg, controls } from "~/composables/useParticleConfig";

defineProps<{
  distribution: number[];
}>();
</script>

<style scoped>
.drawer-chart {
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e0e0e0;
}

/* On larger screens the standalone chart is shown — hide the in-drawer one */
@media (min-width: 769px) {
  .drawer-chart {
    display: none;
  }
}

.debug-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.debug-label {
  display: flex;
  justify-content: space-between;
  color: #1a1a1a;
}

.debug-value {
  color: #0a6b64;
  font-weight: bold;
  min-width: 40px;
  text-align: right;
}

input[type="range"] {
  width: 100%;
  accent-color: #0a6b64;
}
</style>
