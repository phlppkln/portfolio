<template>
  <canvas ref="canvasRef" class="p5-background"></canvas>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

const canvasRef = ref<HTMLCanvasElement | null>(null);

const props = defineProps<{
  contentRefs?: HTMLElement[];
}>();

let animationId: number | null = null;

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let mouse = { x: -9999, y: -9999 };

  const NUM_PARTICLES = 120;
  const CONNECTION_DIST = 140;
  const MOUSE_ATTRACT_RADIUS = 200;
  const MOUSE_REPEL_RADIUS = 60;
  const MAX_SPEED = 5;
  const PARTICLE_RADIUS = 4; // base radius; each particle gets radius in [PARTICLE_RADIUS, PARTICLE_RADIUS * 2]
  const RANDOM_FORCE = 0.04; // magnitude of random jitter added each frame
  const CONNECTION_LINE_WIDTH = 1.5; // thickness of lines drawn between nearby particles
  const CONTENT_FADE_RADIUS = 40; // fade transition distance (px) around UI content elements

  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    alpha: number;
  }

  const particles: Particle[] = [];

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  };

  const initParticles = () => {
    particles.length = 0;
    for (let i = 0; i < NUM_PARTICLES; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * PARTICLE_RADIUS + 1,
        alpha: Math.random() * 0.4 + 0.15,
      });
    }
  };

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

    // --- Compute per-element content fade zones ---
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
        const fade = Math.min(1, dist / CONTENT_FADE_RADIUS);
        if (fade < minFade) minFade = fade;
      }
      return minFade;
    };

    // --- Update particles ---
    for (const p of particles) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_REPEL_RADIUS && dist > 0) {
        // Strong repulsion when cursor is very close
        const force = (MOUSE_REPEL_RADIUS - dist) / MOUSE_REPEL_RADIUS * 0.06;
        p.vx -= (dx / dist) * force;
        p.vy -= (dy / dist) * force;
      } else if (dist < MOUSE_ATTRACT_RADIUS && dist > 0) {
        // Gentle attraction in the outer ring
        p.vx += (dx / dist) * 0.008;
        p.vy += (dy / dist) * 0.008;
      }

      // Speed cap
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > MAX_SPEED) {
        p.vx = (p.vx / speed) * MAX_SPEED;
        p.vy = (p.vy / speed) * MAX_SPEED;
      }

      // Random jitter
      p.vx += (Math.random() - 0.5) * RANDOM_FORCE;
      p.vy += (Math.random() - 0.5) * RANDOM_FORCE;

      // Dampen velocity
      p.vx *= 0.99;
      p.vy *= 0.99;

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    }

    // --- Draw connections ---
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        if (!a || !b) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DIST) {
          const fadeA = getParticleFade(a.x, a.y);
          const fadeB = getParticleFade(b.x, b.y);
          const lineAlpha = (1 - dist / CONNECTION_DIST) * 0.25 * Math.min(fadeA, fadeB);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(10, 107, 100, ${lineAlpha})`;
          ctx.lineWidth = CONNECTION_LINE_WIDTH;
          ctx.stroke();
        }
      }
    }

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
.p5-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
