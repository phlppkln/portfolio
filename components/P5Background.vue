<template>
  <div class="p5-wrapper">
    <canvas ref="canvasRef" class="p5-background" />

    <Transition name="debug-fade">
      <div v-if="debugVisible" class="debug-panel">
        <div class="debug-chart-panel debug-chart-panel--drawer">
          <div class="debug-chart-title">Connections / particle</div>
          <svg
            :viewBox="`0 0 ${CHART_W} ${CHART_H}`"
            :width="CHART_W"
            :height="CHART_H"
            class="debug-chart-svg"
            preserveAspectRatio="none"
          >
            <path v-if="chartAreaPath" :d="chartAreaPath" class="chart-area" />
            <path v-if="chartLinePath" :d="chartLinePath" class="chart-line" />
          </svg>
          <div class="debug-chart-xaxis">
            <span
              v-for="lbl in chartXLabels"
              :key="lbl.label"
              :style="{ left: lbl.x + 'px' }"
            >{{ lbl.label }}</span>
          </div>
        </div>
        <div v-for="ctrl in controls" :key="ctrl.key" class="debug-row">
          <label class="debug-label">
            {{ ctrl.label }}
            <span class="debug-value">{{ (cfg as any)[ctrl.key] }}</span>
          </label>
          <input
            type="range"
            :min="ctrl.min"
            :max="ctrl.max"
            :step="ctrl.step"
            :value="(cfg as any)[ctrl.key]"
            @input="(cfg as any)[ctrl.key] = +($event.target as HTMLInputElement).value"
          />
        </div>
      </div>
    </Transition>

    <div class="debug-chart-wrap">
      <div class="debug-chart-title">Connections / particle</div>
      <svg
        :viewBox="`0 0 ${CHART_W} ${CHART_H}`"
        :width="CHART_W"
        :height="CHART_H"
        class="debug-chart-svg"
        preserveAspectRatio="none"
      >
        <path v-if="chartAreaPath" :d="chartAreaPath" class="chart-area" />
        <path v-if="chartLinePath" :d="chartLinePath" class="chart-line" />
      </svg>
      <div class="debug-chart-xaxis">
        <span
          v-for="lbl in chartXLabels"
          :key="lbl.label"
          :style="{ left: lbl.x + 'px' }"
        >{{ lbl.label }}</span>
      </div>
    </div>

    <div class="debug-stats">
      <span>Particles: <strong>{{ particleCount }}</strong></span>
      <span>Connections: <strong>{{ connectionCount }}</strong></span>
    </div>
    <button class="debug-toggle" @click="debugVisible = !debugVisible" title="Toggle debug panel">⚙</button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, reactive, watch, computed } from "vue";

const canvasRef = ref<HTMLCanvasElement | null>(null);

const props = defineProps<{
  contentRefs?: HTMLElement[];
}>();

let animationId: number | null = null;
const debugVisible = ref(false);
const particleCount = ref(0);
const connectionCount = ref(0);
const connDistribution = ref<number[]>([]);

const CHART_W = 200;
const CHART_H = 52;

function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return '';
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
  const hist = connDistribution.value;
  if (hist.length < 2) return [];
  const maxVal = Math.max(...hist, 1);
  const pad = 2;
  return hist.map((v, i) => ({
    x: (i / (hist.length - 1)) * CHART_W,
    y: CHART_H - pad - (v / maxVal) * (CHART_H - pad * 2),
  }));
});

const chartLinePath = computed(() => smoothPath(chartPoints.value));

const chartAreaPath = computed(() => {
  const pts = chartPoints.value;
  if (!pts.length) return '';
  const line = smoothPath(pts);
  return `${line} L ${CHART_W},${CHART_H} L 0,${CHART_H} Z`;
});

const chartXLabels = computed(() => {
  const hist = connDistribution.value;
  if (hist.length < 2) return [];
  const step = Math.ceil(hist.length / 5);
  return hist
    .map((_, i) => i)
    .filter(i => i % step === 0 || i === hist.length - 1)
    .map(i => ({ x: (i / (hist.length - 1)) * CHART_W, label: String(i) }));
});

const cfg = reactive({
  NUM_PARTICLES:         120,
  CONNECTION_DIST:       140,
  MOUSE_ATTRACT_RADIUS:  200,
  MOUSE_REPEL_RADIUS:    60,
  MAX_SPEED:             5,
  PARTICLE_RADIUS:       4,
  RANDOM_FORCE:          0.04,
  CONNECTION_LINE_WIDTH: 1.5,
  CONNECTION_ALPHA:      0.25,
  CONTENT_FADE_RADIUS:   40,
  PARTICLE_ALPHA_MIN:    0.15,
  PARTICLE_ALPHA_RANGE:  0.40,
  GRID_SQUARE_SIZE:      40,
  GRID_ALPHA:            0.20,
  GRID_LINE_WIDTH:       0.5,
});

const controls: { key: keyof typeof cfg; label: string; min: number; max: number; step: number }[] = [
  { key: 'NUM_PARTICLES',         label: 'Particles',             min: 10,   max: 400,  step: 1     },
  { key: 'CONNECTION_DIST',       label: 'Connection dist',       min: 20,   max: 400,  step: 5     },
  { key: 'CONNECTION_ALPHA',      label: 'Connection alpha',      min: 0,    max: 1,    step: 0.01  },
  { key: 'CONNECTION_LINE_WIDTH', label: 'Connection line width', min: 0.25, max: 5,    step: 0.25  },
  { key: 'MOUSE_ATTRACT_RADIUS',  label: 'Mouse attract radius',  min: 50,   max: 600,  step: 10    },
  { key: 'MOUSE_REPEL_RADIUS',    label: 'Mouse repel radius',    min: 10,   max: 200,  step: 5     },
  { key: 'MAX_SPEED',             label: 'Max speed',             min: 0.5,  max: 20,   step: 0.5   },
  { key: 'PARTICLE_RADIUS',       label: 'Particle radius',       min: 1,    max: 20,   step: 1     },
  { key: 'PARTICLE_ALPHA_MIN',    label: 'Particle alpha min',    min: 0,    max: 1,    step: 0.01  },
  { key: 'PARTICLE_ALPHA_RANGE',  label: 'Particle alpha range',  min: 0,    max: 1,    step: 0.01  },
  { key: 'RANDOM_FORCE',          label: 'Random force',          min: 0,    max: 0.3,  step: 0.005 },
  { key: 'CONTENT_FADE_RADIUS',   label: 'Content fade radius',   min: 0,    max: 200,  step: 5     },
  { key: 'GRID_SQUARE_SIZE',      label: 'Grid square size',      min: 10,   max: 200,  step: 5     },
  { key: 'GRID_ALPHA',            label: 'Grid alpha',            min: 0,    max: 1,    step: 0.01  },
  { key: 'GRID_LINE_WIDTH',       label: 'Grid line width',       min: 0.25, max: 3,    step: 0.25  },
];

// Callbacks set inside onMounted, called from watchers outside it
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
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    alpha: number;
  }

  const particles: Particle[] = [];

  // Offscreen canvas for the static grid — rebuilt only on resize or grid config change
  let gridCanvas: HTMLCanvasElement | null = null;

  const buildGrid = () => {
    if (width === 0 || height === 0) return;
    const gc = document.createElement('canvas');
    gc.width = width;
    gc.height = height;
    const gctx = gc.getContext('2d')!;
    gctx.strokeStyle = `rgba(196, 68, 62, ${cfg.GRID_ALPHA})`;
    gctx.lineWidth = cfg.GRID_LINE_WIDTH;
    const cols = Math.ceil(width / cfg.GRID_SQUARE_SIZE);
    const rows = Math.ceil(height / cfg.GRID_SQUARE_SIZE);
    for (let c = 0; c <= cols; c++) {
      const x = c * cfg.GRID_SQUARE_SIZE;
      gctx.beginPath();
      gctx.moveTo(x, 0);
      gctx.lineTo(x, height);
      gctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = r * cfg.GRID_SQUARE_SIZE;
      gctx.beginPath();
      gctx.moveTo(0, y);
      gctx.lineTo(width, y);
      gctx.stroke();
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

  const onMouseLeave = () => {
    mouse.x = -9999;
    mouse.y = -9999;
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    // --- Draw cached grid ---
    if (gridCanvas && gridCanvas.width > 0 && gridCanvas.height > 0) ctx.drawImage(gridCanvas, 0, 0);

    // --- Compute content fade zones ---
    type Zone = { left: number; top: number; right: number; bottom: number };
    const contentZones: Zone[] = [];
    if (props.contentRefs?.length) {
      const canvasRect = canvas.getBoundingClientRect();
      for (const el of props.contentRefs) {
        const r = el.getBoundingClientRect();
        contentZones.push({
          left: r.left - canvasRect.left,
          top: r.top - canvasRect.top,
          right: r.right - canvasRect.left,
          bottom: r.bottom - canvasRect.top,
        });
      }
    }
    const getParticleFade = (x: number, y: number): number => {
      if (!contentZones.length) return 1;
      let minFade = 1;
      for (const zone of contentZones) {
        const dx = Math.max(zone.left - x, 0, x - zone.right);
        const dy = Math.max(zone.top - y, 0, y - zone.bottom);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const fade = Math.min(1, dist / cfg.CONTENT_FADE_RADIUS);
        if (fade < minFade) minFade = fade;
      }
      return minFade;
    };

    // --- Update particles ---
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
      p.vx *= 0.99;
      p.vy *= 0.99;

      // Speed cap applied last so it actually enforces the limit
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > cfg.MAX_SPEED) {
        p.vx = (p.vx / speed) * cfg.MAX_SPEED;
        p.vy = (p.vy / speed) * cfg.MAX_SPEED;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    }

    // --- Draw connections ---
    let connCount = 0;
    const connPerParticle = new Array(particles.length).fill(0);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        if (!a || !b) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < cfg.CONNECTION_DIST) {
          connCount++;
          connPerParticle[i]++;
          connPerParticle[j]++;
          const fadeA = getParticleFade(a.x, a.y);
          const fadeB = getParticleFade(b.x, b.y);
          const lineAlpha = (1 - dist / cfg.CONNECTION_DIST) * cfg.CONNECTION_ALPHA * Math.min(fadeA, fadeB);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(10, 107, 100, ${lineAlpha})`;
          ctx.lineWidth = cfg.CONNECTION_LINE_WIDTH;
          ctx.stroke();
        }
      }
    }
    particleCount.value = particles.length;
    connectionCount.value = connCount;

    // Update histogram every 30 frames
    if (frameCount % 30 === 0) {
      const maxConn = connPerParticle.reduce((m, v) => Math.max(m, v), 0);
      const hist = new Array(maxConn + 1).fill(0);
      for (const c of connPerParticle) hist[c]++;
      connDistribution.value = hist;
    }
    frameCount++;

    // --- Draw particles ---
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10, 107, 100, ${p.alpha * getParticleFade(p.x, p.y)})`;
      ctx.fill();
    }

    animationId = requestAnimationFrame(draw);
  };

  const resizeObserver = new ResizeObserver(() => {
    resize();
    initParticles();
  });

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseleave", onMouseLeave);
  resizeObserver.observe(canvas);

  resize();
  initParticles();
  draw();

  onBeforeUnmount(() => {
    if (animationId !== null) cancelAnimationFrame(animationId);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseleave", onMouseLeave);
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


.debug-chart-wrap {
  position: absolute;
  top: 36px;
  left: 8px;
  z-index: 10;
  pointer-events: none;
  background: rgba(250, 250, 250, 0.85);
  border: 1px solid #0a6b64;
  border-radius: 4px;
  padding: 6px 8px 14px;
  font-family: monospace;
  font-size: 10px;
  color: #1a1a1a;

  @media (max-width: 768px) {
    display: none;
  }
}

.debug-chart-panel {
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e0e0e0;
}

.debug-chart-panel--drawer {
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
}

.debug-chart-title {
  color: #6b6b6b;
  margin-bottom: 4px;
}

.debug-chart-svg {
  display: block;
  overflow: visible;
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

.debug-chart-xaxis {
  position: relative;
  height: 12px;
  width: 200px;

  span {
    position: absolute;
    transform: translateX(-50%);
    color: #6b6b6b;
  }
}

.debug-stats {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 10;
  pointer-events: none;
  background: rgba(250, 250, 250, 0.85);
  border: 1px solid #0a6b64;
  border-radius: 4px;
  padding: 3px 10px;
  font-family: monospace;
  font-size: 11px;
  color: #1a1a1a;
  display: flex;
  gap: 14px;

  strong {
    color: #0a6b64;
  }
}

.debug-toggle {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 10;
  pointer-events: auto;
  background: rgba(250, 250, 250, 0.85);
  border: 1px solid #0a6b64;
  border-radius: 4px;
  padding: 2px 7px;
  font-size: 14px;
  cursor: pointer;
  line-height: 1.6;
  color: #0a6b64;
}

.debug-panel {
  position: absolute;
  top: 36px;
  right: 8px;
  z-index: 10;
  pointer-events: auto;
  background: rgba(250, 250, 250, 0.93);
  border: 1px solid #0a6b64;
  border-radius: 4px;
  padding: 10px 14px;
  width: 280px;
  max-height: calc(100% - 52px);
  overflow-y: auto;
  font-family: monospace;
  font-size: 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.debug-panel input[type="range"] {
  width: 100%;
  accent-color: #0a6b64;
}

.debug-fade-enter-active,
.debug-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.debug-fade-enter-from,
.debug-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
