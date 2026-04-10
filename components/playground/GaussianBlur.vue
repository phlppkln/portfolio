<template>
  <div class="gaussian-blur-wrapper">
    <div v-if="loading" class="loading">Loading data…</div>
    <template v-else>
      <div class="variant-nav">
        <button
          v-for="(def, i) in allDefs"
          :key="i"
          :class="['variant-btn', { active: i === activeIndex }]"
          @click="selectVariant(i)"
        >{{ def.title }}</button>
      </div>
      <div ref="hmContainer" class="heatmap-block" />
    </template>
  </div>
</template>

<script setup lang="ts">
import * as d3 from 'd3'
import { nextTick, onMounted, ref, watch } from 'vue'

// ── Types ──────────────────────────────────────────────────
type CellTriplet = [number, number, number]

export interface HeatmapDef {
  title: string
  size: number
  xLabelMap: Record<string, string>
  yLabelMap: Record<string, string>
  cells: CellTriplet[]
  maxVal: number
}

// ── State ──────────────────────────────────────────────────
const loading = ref(true)
const allDefs = ref<HeatmapDef[]>([])
const activeIndex = ref(0)
const hmContainer = ref<HTMLElement | null>(null)

function selectVariant(i: number) {
  activeIndex.value = i
}

// ── Rendering ──────────────────────────────────────────────
function renderHeatmap(container: HTMLElement, def: HeatmapDef) {
  const { title, size, cells, maxVal } = def

  const cellSize = size <= 5 ? 90 : size <= 15 ? 38 : 4
  const gap = size >= 50 ? 0 : 2
  const margin = { top: 38, right: 12, bottom: 12, left: 12 }
  const gridW = size * cellSize
  const gridH = size * cellSize
  const svgW = gridW + margin.left + margin.right
  const svgH = gridH + margin.top + margin.bottom

  // Color scale — swap this out to experiment with different schemes
  const colorFn = (v: number) =>
    v === 0 ? '#f0f0f0' : d3.interpolateBlues(0.15 + 0.85 * (v / maxVal))

  d3.select(container).selectAll('*').remove()

  const svg = d3
    .select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${svgW} ${svgH}`)
    .style('width', '100%')
    .style('height', 'auto')
    .style('background', '#ffffff')
    .style('border-radius', '8px')
    .style('display', 'block')
    .style('box-shadow', '0 2px 12px rgba(0,0,0,0.10)')

  // Title
  svg
    .append('text')
    .attr('x', margin.left)
    .attr('y', 26)
    .attr('fill', '#1a1a1a')
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('font-size', 15)
    .attr('font-weight', 700)
    .text(title)

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

  // Tooltip
  const tip = svg.append('g').attr('display', 'none')
  const tipBg = tip
    .append('rect')
    .attr('rx', 3)
    .attr('fill', '#1a1a1a')
    .attr('stroke', '#e0e0e0')
    .attr('stroke-width', 0.5)
  const tipText = tip
    .append('text')
    .attr('fill', '#ffffff')
    .attr('font-size', 11)
    .attr('font-family', "'Space Grotesk', sans-serif")
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', 'middle')

  // Background grid fill
  g.append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', gridW)
    .attr('height', gridH)
    .attr('fill', '#f0f0f0')

  // Cells (sparse — only non-zero)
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
        d3.select(this).attr('opacity', 0.75)
        const label = `${val}`
        tipText.text(label)
        const charW = 11 * 0.62
        const padX = 8
        const padY = 5
        const tw = label.length * charW + padX * 2
        const th = 11 + 2 + padY * 2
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
}

function render() {
  const def = allDefs.value[activeIndex.value]
  if (def && hmContainer.value) renderHeatmap(hmContainer.value, def)
}

// ── Data loading ───────────────────────────────────────────
onMounted(async () => {
  const res = await fetch('/data/playground/gaussian-blur.json')
  allDefs.value = await res.json()
  loading.value = false
  await nextTick()
  render()
})

watch(activeIndex, render)
</script>

<style scoped>
.gaussian-blur-wrapper {
  width: 100%;
  font-family: 'Space Grotesk', sans-serif;
}

.loading {
  padding: 2rem;
  color: #6b6b6b;
}

.variant-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.variant-btn {
  padding: 0.35rem 0.85rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background: #ffffff;
  color: #1a1a1a;
  font-size: 0.8rem;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

.variant-btn:hover {
  border-color: #0a6b64;
  color: #0a6b64;
}

.variant-btn.active {
  background: #0a6b64;
  border-color: #0a6b64;
  color: #ffffff;
}

.heatmap-block {
  width: 100%;
}
</style>


