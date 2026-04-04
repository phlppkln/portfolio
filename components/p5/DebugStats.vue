<template>
  <div class="debug-stats">
    <span>Particles: <strong>{{ particleCount }}</strong></span>
    <span>Connections: <strong>{{ connectionCount }}</strong></span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  particleCount: number;
  connectionCount: number;
}>();
</script>

<style scoped>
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
}

.debug-stats strong {
  color: #0a6b64;
}
</style>
