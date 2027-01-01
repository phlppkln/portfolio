<template>
  <section class="project-section phase-section">
    <h4 class="phase-heading"><span class="phase-num">3</span> Analyze</h4>
    <p>
      Once responses are collected, the facilitator triggers a D3-powered heatmap inside a Miro modal. Sticky note
      positions are aggregated into a density map — the group's collective perspective made visible at a glance. A
      key design decision is the <strong>granularity</strong> of the heatmap grid: a coarser grid surfaces broad
      patterns across the whole plane, while a finer grid reveals where responses cluster at a local level. Both
      views expose different truths in the same dataset.
    </p>
    <div class="granularity-toggle" role="group" aria-label="Heatmap granularity">
      <button :class="['gran-btn', { active: granularity === 2 }]" @click="granularity = 2">Granularity 2 — overview</button>
      <button :class="['gran-btn', { active: granularity === 7 }]" @click="granularity = 7">Granularity 7 — detail</button>
    </div>
    <figure class="granularity-figure">
      <p v-if="loadError">{{ loadError }}</p>
      <div class="heatmap-stack">
        <div ref="hmCooking" class="heatmap-block"></div>
        <div ref="hmCuisines" class="heatmap-block"></div>
      </div>
      <figcaption class="image-description">
        <span v-if="granularity === 2">Granularity 2: a coarse 2×2 grid reads the board at a glance — broad patterns across the whole plane are immediately visible.</span>
        <span v-else>Granularity 7: a 7×7 grid reveals where responses cluster at a local level and exposes the internal structure of the group's answers.</span>
      </figcaption>
    </figure>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as d3 from 'd3'

import {
  CHART_BORDER,
  CHART_PRIMARY,
  CHART_SURFACE_MUTED,
  CHART_TEXT_PRIMARY,
  CHART_TEXT_SECONDARY,
} from '@/utils/chartTokens'

const granularity = ref<2 | 7>(2)
const hmCooking = ref<HTMLElement | null>(null)
const hmCuisines = ref<HTMLElement | null>(null)

type CellTriplet = [number, number, number]
interface HeatmapDef {
  title: string
  size: number
  xLabelMap: Record<string, string>
  yLabelMap: Record<string, string>
  cells: CellTriplet[]
  maxVal: number
}
type GranularityData = Record<string, HeatmapDef[]>

const granularityData = ref<GranularityData | null>(null)
const loadError = ref('')

function renderHeatmap(container: HTMLElement, def: HeatmapDef) {
  const { title, size, xLabelMap, yLabelMap, cells, maxVal } = def

  const cellSize = size <= 5 ? 90 : size <= 15 ? 38 : 4
  const gap = size >= 50 ? 0 : 2
  const fontSize = size <= 5 ? 11 : size <= 15 ? 10 : 13
  const margin = { top: 38, right: 20, bottom: 62, left: 88 }
  const gridW = size * cellSize
  const gridH = size * cellSize
  const svgW = gridW + margin.left + margin.right
  const svgH = gridH + margin.top + margin.bottom

  const colorFn = (v: number) =>
    v === 0 ? CHART_SURFACE_MUTED : d3.interpolateBlues(0.15 + 0.85 * (v / maxVal))

  d3.select(container).selectAll('*').remove()

  const svg = d3
    .select(container)
    .append('svg')
    .attr('width', svgW)
    .attr('height', svgH)
    .attr('viewBox', `0 0 ${svgW} ${svgH}`)
    .style('width', '100%')
    .style('height', 'auto')
    .style('background', '#ffffff')
    .style('border-radius', '6px')
    .style('display', 'block')

  // Title
  svg
    .append('text')
    .attr('x', margin.left)
    .attr('y', 26)
    .attr('fill', CHART_TEXT_PRIMARY)
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('font-size', 15)
    .attr('font-weight', 700)
    .text(title)

  const g = svg
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`)

  // Tooltip (rendered last so it floats above cells)
  const tip = svg.append('g').attr('display', 'none')
  const tipBg = tip
    .append('rect')
    .attr('rx', 3)
    .attr('fill', CHART_TEXT_PRIMARY)
    .attr('stroke', CHART_BORDER)
    .attr('stroke-width', 0.5)
  const tipText = tip
    .append('text')
    .attr('fill', '#ffffff')
    .attr('font-size', Math.max(10, fontSize + 1))
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', 'middle')

  // Light background covering the full grid
  g.append('rect')
    .attr('x', 0).attr('y', 0)
    .attr('width', gridW).attr('height', gridH)
    .attr('fill', CHART_SURFACE_MUTED)

  // Only render non-zero cells
  for (const [ri, ci, val] of cells) {
    if (val === 0 || ri >= size || ci >= size) continue
    const cx = margin.left + ci * cellSize + (cellSize - gap) / 2
    const cy = margin.top + ri * cellSize + (cellSize - gap) / 2

    g.append('rect')
      .attr('x', ci * cellSize)
      .attr('y', ri * cellSize)
      .attr('width', Math.max(1, cellSize - gap))
      .attr('height', Math.max(1, cellSize - gap))
      .attr('fill', colorFn(val))
      .attr('rx', gap > 0 ? 2 : 0)
      .style('cursor', 'default')
      .on('mouseenter', function () {
        d3.select(this).attr('opacity', 0.72)
        const label = `${val} answer${val !== 1 ? 's' : ''}`
        tipText.text(label)
        const charW = fontSize * 0.62
        const padX = 8
        const padY = 5
        const tw = label.length * charW + padX * 2
        const th = fontSize + 2 + padY * 2
        let tx = cx
        let ty = cy - (cellSize - gap) / 2 - th / 2 - 4
        tx = Math.max(tw / 2 + 2, Math.min(svgW - tw / 2 - 2, tx))
        ty = Math.max(th / 2 + 2, ty)
        tipBg.attr('x', tx - tw / 2).attr('y', ty - th / 2).attr('width', tw).attr('height', th)
        tipText.attr('x', tx).attr('y', ty)
        tip.attr('display', null)
      })
      .on('mouseleave', function () {
        d3.select(this).attr('opacity', 1)
        tip.attr('display', 'none')
      })
  }

  // Y-axis labels
  for (const [key, label] of Object.entries(yLabelMap)) {
    const ri = Number(key)
    const isNumeric = /^\d+$/.test(label)
    g.append('text')
      .attr('x', -8)
      .attr('y', ri * cellSize + Math.max(1, cellSize - gap) / 2)
      .attr('text-anchor', 'end')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', fontSize)
      .attr('fill', isNumeric ? CHART_PRIMARY : CHART_TEXT_SECONDARY)
      .attr('font-family', "'Space Grotesk', sans-serif")
      .text(label)
  }

  // X-axis labels
  for (const [key, label] of Object.entries(xLabelMap)) {
    const ci = Number(key)
    const isNumeric = /^\d+$/.test(label)
    g.append('text')
      .attr('x', ci * cellSize + Math.max(1, cellSize - gap) / 2)
      .attr('y', size * cellSize + 12)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'hanging')
      .attr('font-size', fontSize)
      .attr('fill', isNumeric ? CHART_PRIMARY : CHART_TEXT_SECONDARY)
      .attr('font-family', "'Space Grotesk', sans-serif")
      .text(label)
  }
}

function renderHeatmaps() {
  if (!granularityData.value) return
  const defs = granularityData.value[String(granularity.value)]
  if (!defs) return
  if (hmCooking.value && defs[0]) renderHeatmap(hmCooking.value, defs[0])
  if (hmCuisines.value && defs[1]) renderHeatmap(hmCuisines.value, defs[1])
}

onMounted(async () => {
  try {
    const res = await fetch('/data/granularity-data.json')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    granularityData.value = await res.json()
  } catch {
    loadError.value = 'Could not load the heatmap data. Please reload the page.'
    return
  }
  renderHeatmaps()
  window.addEventListener('resize', renderHeatmaps, { passive: true })
})

watch(granularity, renderHeatmaps)

onBeforeUnmount(() => {
  window.removeEventListener('resize', renderHeatmaps)
})
</script>

<style scoped lang="scss">
.project-section {
  margin: 2.5rem 0;
  overflow: auto;
}

.phase-section {
  border-left: 3px solid $border;
  padding-left: 1.25rem;
  margin-left: 0.25rem;
}

.phase-heading {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: $text-primary;
  margin-bottom: 1rem;
  font-family: 'Space Grotesk', sans-serif;
}

.phase-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 50%;
  font-size: 0.8rem;
  font-weight: 700;
  background: $primary;
  color: $text-on-primary;
  flex-shrink: 0;
}

.granularity-toggle {
  display: flex;
  gap: 0.5rem;
  margin: 1.25rem 0 1rem;
}

.gran-btn {
  padding: 0.45rem 1rem;
  border-radius: 2rem;
  border: 1.5px solid $border;
  background: $background-darker;
  font-size: 0.875rem;
  font-family: inherit;
  cursor: pointer;
  color: $text-secondary;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  &.active {
    background: $primary;
    color: $text-on-primary;
    border-color: $primary;
    font-weight: 600;
  }

  &:hover:not(.active) {
    border-color: $primary;
    color: $text-primary;
  }
}

.granularity-figure {
  margin: 0;
  max-width: none;
}

.heatmap-stack {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.heatmap-block {
  width: 100%;
  min-width: 0;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);

  svg {
    width: 100%;
    height: auto;
    display: block;
  }
}

.image-description {
  padding: 0.5rem 1rem 1rem;
  font-size: 0.9rem;
  color: $text-secondary;
  font-style: italic;
}
</style>
