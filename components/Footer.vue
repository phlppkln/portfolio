<template>
  <div class="footer">
    <div class="footer-text">
      <div class="footer-text-item"><a href="https://github.com/phlppkln/portfolio" target="_blank">About this page</a></div>
    </div>
    <div class="footer-text">
      <div class="footer-text-item">Contact</div>
      <div class="footer-text-item"><a href="mailto:klein.philipp@posteo.at">
            <i class="bi bi-envelope"></i> klein.philipp@posteo.at</a></div>
    </div>
    <div class="footer-text">
      <div class="footer-text-item">last updated: 03/2026</div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">

.footer {
  margin-top: 0.5rem;
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: center;
  gap: 1rem;
  border-top: 1px solid $border;
  padding: 1.5rem 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.75rem;
  }
}

.footer-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  color: $text-secondary;

  a {
    color: $text-secondary;
    font-weight: 500;
    text-decoration-color: transparent;
    transition: color $transition-fast;

    &:hover {
      color: $primary;
    }
  }
}
</style>