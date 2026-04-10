<template>
  <div class="p5-wrapper">
    <canvas ref="canvasRef" class="p5-background" />

    <!-- Always-visible stats (top-left) -->
    <div class="top-left-bar">
      <DebugStats :particle-count="particleCount" :connection-count="connectionCount" />
    </div>

    <!-- Standalone chart + settings button — desktop only, below stats -->
    <div class="chart-standalone">
      <DebugChart :distribution="connDistribution" />
      <button class="debug-toggle" @click.stop="debugVisible = !debugVisible">Settings</button>
    </div>

    <!-- Settings drawer (left side) -->
    <Transition name="debug-fade">
      <div v-if="debugVisible" ref="panelRef" class="debug-panel" @click.stop>
        <DebugPanel :distribution="connDistribution" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, shallowRef, watch } from "vue";
import { cfg } from "~/composables/useParticleConfig";
import DebugChart from "./p5/DebugChart.vue";
import DebugPanel from "./p5/DebugPanel.vue";
import DebugStats from "./p5/DebugStats.vue";

const canvasRef = ref<HTMLCanvasElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);

const props = defineProps<{
  contentRefs?: HTMLElement[];
}>();

let animationId: number | null = null;
const debugVisible = ref(false);

const onClickOutside = (e: MouseEvent) => {
  if (debugVisible.value && panelRef.value && !panelRef.value.contains(e.target as Node)) {
    debugVisible.value = false;
  }
};
const particleCount = ref(0);
const connectionCount = ref(0);
const connDistribution = shallowRef<number[]>([]);

let _buildGrid: (() => void) | null = null;
let _initParticles: (() => void) | null = null;

watch(() => [cfg.GRID_SQUARE_SIZE, cfg.GRID_ALPHA, cfg.GRID_LINE_WIDTH], () => _buildGrid?.());
watch(() => cfg.NUM_PARTICLES, () => _initParticles?.());

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let mouse = { x: -9999, y: -9999 };
  let frameCount = 0;

  interface Particle {
    x: number; y: number;
    vx: number; vy: number;
    radius: number; alpha: number;
  }

  const particles: Particle[] = [];
  let gridCanvas: HTMLCanvasElement | null = null;

  const buildGrid = () => {
    if (width === 0 || height === 0) return;
    const gc = document.createElement("canvas");
    gc.width = width;
    gc.height = height;
    const gctx = gc.getContext("2d")!;
    gctx.strokeStyle = `rgba(196, 68, 62, ${cfg.GRID_ALPHA})`;
    gctx.lineWidth = cfg.GRID_LINE_WIDTH;
    const cols = Math.ceil(width / cfg.GRID_SQUARE_SIZE);
    const rows = Math.ceil(height / cfg.GRID_SQUARE_SIZE);
    for (let c = 0; c <= cols; c++) {
      const x = c * cfg.GRID_SQUARE_SIZE;
      gctx.beginPath(); gctx.moveTo(x, 0); gctx.lineTo(x, height); gctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = r * cfg.GRID_SQUARE_SIZE;
      gctx.beginPath(); gctx.moveTo(0, y); gctx.lineTo(width, y); gctx.stroke();
    }
    gridCanvas = gc;
  };
  _buildGrid = buildGrid;

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    buildGrid();
  };

  const initParticles = () => {
    particles.length = 0;
    for (let i = 0; i < cfg.NUM_PARTICLES; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * cfg.PARTICLE_RADIUS + 1,
        alpha: Math.random() * cfg.PARTICLE_ALPHA_RANGE + cfg.PARTICLE_ALPHA_MIN,
      });
    }
  };
  _initParticles = initParticles;

  const onMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  };
  const onMouseLeave = () => { mouse.x = -9999; mouse.y = -9999; };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    if (gridCanvas && gridCanvas.width > 0 && gridCanvas.height > 0)
      ctx.drawImage(gridCanvas, 0, 0);

    type Zone = { left: number; top: number; right: number; bottom: number };
    const contentZones: Zone[] = [];
    if (props.contentRefs?.length) {
      const cr = canvas.getBoundingClientRect();
      for (const el of props.contentRefs) {
        const r = el.getBoundingClientRect();
        contentZones.push({ left: r.left - cr.left, top: r.top - cr.top, right: r.right - cr.left, bottom: r.bottom - cr.top });
      }
    }
    const getParticleFade = (x: number, y: number): number => {
      if (!contentZones.length) return 1;
      let minFade = 1;
      for (const zone of contentZones) {
        const dx = Math.max(zone.left - x, 0, x - zone.right);
        const dy = Math.max(zone.top  - y, 0, y - zone.bottom);
        const fade = Math.min(1, Math.sqrt(dx * dx + dy * dy) / cfg.CONTENT_FADE_RADIUS);
        if (fade < minFade) minFade = fade;
      }
      return minFade;
    };

    for (const p of particles) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < cfg.MOUSE_REPEL_RADIUS && dist > 0) {
        const force = (cfg.MOUSE_REPEL_RADIUS - dist) / cfg.MOUSE_REPEL_RADIUS * 0.06;
        p.vx -= (dx / dist) * force;
        p.vy -= (dy / dist) * force;
      } else if (dist < cfg.MOUSE_ATTRACT_RADIUS && dist > 0) {
        p.vx += (dx / dist) * 0.008;
        p.vy += (dy / dist) * 0.008;
      }
      p.vx += (Math.random() - 0.5) * cfg.RANDOM_FORCE;
      p.vy += (Math.random() - 0.5) * cfg.RANDOM_FORCE;
      p.vx *= 0.99; p.vy *= 0.99;
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > cfg.MAX_SPEED) { p.vx = (p.vx / speed) * cfg.MAX_SPEED; p.vy = (p.vy / speed) * cfg.MAX_SPEED; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = width;  if (p.x > width)  p.x = 0;
      if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
    }

    let connCount = 0;
    const connPerParticle = new Array(particles.length).fill(0);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i]; const b = particles[j];
        if (!a || !b) continue;
        const dx = a.x - b.x; const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < cfg.CONNECTION_DIST) {
          connCount++;
          connPerParticle[i]++; connPerParticle[j]++;
          const lineAlpha = (1 - dist / cfg.CONNECTION_DIST) * cfg.CONNECTION_ALPHA
            * Math.min(getParticleFade(a.x, a.y), getParticleFade(b.x, b.y));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(10, 107, 100, ${lineAlpha})`;
          ctx.lineWidth = cfg.CONNECTION_LINE_WIDTH;
          ctx.stroke();
        }
      }
    }

    particleCount.value = particles.length;
    connectionCount.value = connCount;

    if (frameCount % 3 === 0) {
      const maxConn = connPerParticle.reduce((m, v) => Math.max(m, v), 0);
      const hist = new Array(maxConn + 1).fill(0);
      for (const c of connPerParticle) hist[c]++;
      connDistribution.value = hist;
    }
    frameCount++;

    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10, 107, 100, ${p.alpha * getParticleFade(p.x, p.y)})`;
      ctx.fill();
    }

    animationId = requestAnimationFrame(draw);
  };

  const resizeObserver = new ResizeObserver(() => { resize(); initParticles(); });
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseleave", onMouseLeave);
  document.addEventListener("click", onClickOutside);
  resizeObserver.observe(canvas);
  resize(); initParticles(); draw();

  onBeforeUnmount(() => {
    if (animationId !== null) cancelAnimationFrame(animationId);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseleave", onMouseLeave);
    document.removeEventListener("click", onClickOutside);
    resizeObserver.disconnect();
  });
});
</script>

<style scoped>
.p5-wrapper {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.p5-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.top-left-bar {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

.chart-standalone {
  position: absolute;
  top: 42px;
  left: 8px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  pointer-events: none;
}

@media (max-width: 768px) {
  .chart-standalone { display: none; }
}

.debug-toggle {
  pointer-events: auto;
  background: rgba(250, 250, 250, 0.85);
  border: 1px solid #0a6b64;
  border-radius: 6px;
  padding: 4px 12px;
  font-size: 11px;
  font-family: monospace;
  line-height: 1.4;
  cursor: pointer;
  color: #0a6b64;
}

.debug-panel {
  position: absolute;
  top: 182px;
  left: 8px;
  z-index: 10;
  pointer-events: auto;
  width: 280px;
  max-height: calc(100% - 56px);
  overflow-y: auto;
  background: rgba(248, 250, 249, 0.95);
  border: 1px solid rgba(10, 107, 100, 0.45);
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  padding: 10px 14px;
  font-family: monospace;
  font-size: 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.debug-fade-enter-active,
.debug-fade-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.debug-fade-enter-from,
.debug-fade-leave-to     { opacity: 0; transform: translateY(-4px); }
</style>
