<template>
  <svg
    :viewBox="`0 0 ${W} ${H}`"
    :width="W"
    :height="H"
    class="chart-svg"
  >
    <!-- Y axis label (rotated) -->
    <text
      :x="8"
      :y="TOP + PLOT_H / 2"
      class="axis-label"
      text-anchor="middle"
      dominant-baseline="middle"
      :transform="`rotate(-90, 8, ${TOP + PLOT_H / 2})`"
    >Particles</text>

    <!-- Y axis ticks -->
    <line :x1="LEFT" :y1="TOP"              :x2="LEFT - 3" :y2="TOP"              class="tick-line" />
    <text :x="LEFT - 5" :y="TOP"              text-anchor="end" dominant-baseline="middle" class="tick-label">{{ maxCount }}</text>

    <line :x1="LEFT" :y1="TOP + PLOT_H / 2" :x2="LEFT - 3" :y2="TOP + PLOT_H / 2" class="tick-line" />
    <text :x="LEFT - 5" :y="TOP + PLOT_H / 2" text-anchor="end" dominant-baseline="middle" class="tick-label">{{ Math.round(maxCount / 2) }}</text>

    <line :x1="LEFT" :y1="TOP + PLOT_H"     :x2="LEFT - 3" :y2="TOP + PLOT_H"     class="tick-line" />
    <text :x="LEFT - 5" :y="TOP + PLOT_H"     text-anchor="end" dominant-baseline="middle" class="tick-label">0</text>

    <!-- Axes -->
    <line :x1="LEFT" :y1="TOP" :x2="LEFT" :y2="TOP + PLOT_H" class="axis-line" />
    <line :x1="LEFT" :y1="TOP + PLOT_H" :x2="LEFT + PLOT_W" :y2="TOP + PLOT_H" class="axis-line" />

    <!-- X axis ticks -->
    <template v-for="lbl in xTicks" :key="lbl.label">
      <line
        :x1="LEFT + lbl.xPos" :y1="TOP + PLOT_H"
        :x2="LEFT + lbl.xPos" :y2="TOP + PLOT_H + 3"
        class="tick-line"
      />
      <text :x="LEFT + lbl.xPos" :y="TOP + PLOT_H + 11" text-anchor="middle" class="tick-label">{{ lbl.label }}</text>
    </template>

    <!-- X axis label -->
    <text
      :x="LEFT + PLOT_W / 2"
      :y="H - 1"
      text-anchor="middle"
      class="axis-label"
    >Connections</text>

    <!-- Area fill and line -->
    <path v-if="areaPath" :d="areaPath" class="chart-area" />
    <path v-if="linePath" :d="linePath" class="chart-line" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  distribution: number[];
}>();

// Layout constants
const W      = 220;
const H      = 94;
const LEFT   = 28;
const RIGHT  = 4;
const TOP    = 4;
const BOTTOM = 28;
const PLOT_W = W - LEFT - RIGHT;
const PLOT_H = H - TOP - BOTTOM;

const maxCount = computed(() => Math.max(...props.distribution, 0));

function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0]!.x.toFixed(2)},${pts[0]!.y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)},${cp1y.toFixed(2)} ${cp2x.toFixed(2)},${cp2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

const chartPoints = computed(() => {
  const hist = props.distribution;
  if (hist.length < 2) return [];
  const maxVal = Math.max(...hist, 1);
  return hist.map((v, i) => ({
    x: LEFT + (i / (hist.length - 1)) * PLOT_W,
    y: TOP + PLOT_H - (v / maxVal) * PLOT_H,
  }));
});

const linePath = computed(() => smoothPath(chartPoints.value));

const areaPath = computed(() => {
  const pts = chartPoints.value;
  if (!pts.length) return "";
  const line = smoothPath(pts);
  return `${line} L ${LEFT + PLOT_W},${TOP + PLOT_H} L ${LEFT},${TOP + PLOT_H} Z`;
});

const xTicks = computed(() => {
  const hist = props.distribution;
  if (hist.length < 2) return [];
  const step = Math.ceil(hist.length / 5);
  return hist
    .map((_, i) => i)
    .filter(i => i === 0 || i % step === 0 || i === hist.length - 1)
    .map(i => ({
      xPos: (i / (hist.length - 1)) * PLOT_W,
      label: String(i),
    }));
});
</script>

<style scoped>
.chart-svg {
  display: block;
  overflow: visible;
  font-family: monospace;
}

.axis-line {
  stroke: #aaa;
  stroke-width: 0.75;
}

.tick-line {
  stroke: #aaa;
  stroke-width: 0.75;
}

.tick-label {
  font-size: 8px;
  fill: #6b6b6b;
}

.axis-label {
  font-size: 8px;
  fill: #6b6b6b;
}

.chart-area {
  fill: rgba(10, 107, 100, 0.12);
  stroke: none;
}

.chart-line {
  fill: none;
  stroke: #0a6b64;
  stroke-width: 1.5;
  stroke-linejoin: round;
  stroke-linecap: round;
}
</style>
