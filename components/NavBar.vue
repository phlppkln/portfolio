<template>
  <div class="nav-bar-container">
    <div class="navbar">
      <NuxtLink to="/" class="brand">
        <div class="brand-link">Philipp Klein</div>
      </NuxtLink>
      <div class="navbar-toggler" type="button" @click="toggleNavBar">
        <div :class="{ 'toggler-icon': true, 'toggler-icon-collapsed': isCollapsed }"></div>
      </div>
      <div class="navbar-nav" :class="{ 'nav-collapsed': isCollapsed }">
        <NuxtLink to="/projects">
          <div class="nav-link">Projects</div>
        </NuxtLink>
        <NuxtLink to="/playground">
          <div class="nav-link">Playground</div>
        </NuxtLink>
        <NuxtLink to="/blog">
          <div class="nav-link">Blog</div>
        </NuxtLink>
        <NuxtLink to="/about">
          <div class="nav-link">About</div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref } from "vue";

const isCollapsed = ref(true);

const toggleNavBar = () => {
	isCollapsed.value = !isCollapsed.value;
};
</script>

<style scoped lang="scss">
.nav-bar-container { 
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 1rem 0;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  padding: 0 2rem;
}

.brand {
  text-decoration: none;
  flex-shrink: 0;
}

.brand-link {
  font-weight: bold;
  font-size: 1.1rem;
  color: black;

  &:hover {
    color: $secondary;
  }
}

.navbar-nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  flex-wrap: nowrap;
}

.navbar-toggler {
  display: none !important;
}

.nav-link {
  padding: 0.3em;
  color: black;
  font-weight: normal;
  font-size: 1rem;
  text-decoration: none;
  margin: 0 0.3rem;

  &:hover {
    cursor: pointer;
  }
}

a {
  text-decoration: none;

  &:hover {
    color: $secondary;
  }

  &.router-link-active {
    color: $secondary;
  }
}

@media (max-width: 768px) {
  .navbar {
    flex-wrap: wrap;
    padding: 1rem;
  }

  .brand {
    flex: 1 1 auto;
    margin-right: auto;
  }

  .navbar-toggler {
    display: block !important;
    flex: 0 0 auto;
  }

  .navbar-nav {
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 0;
    margin-top: 0.5rem;

    &.nav-collapsed {
      display: none !important;
    }
  }

  .nav-link {
    margin-bottom: 3px;
  }
}

.toggler-icon {
  width: 25px;
  height: 15px;
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease;

  &::before,
  &::after,
  & > div {
    content: '';
    position: absolute;
    width: 100%;
    height: 3px;
    background-color: black;
    transition: all 0.3s ease;
  }

  &::before {
    top: 0;
  }

  & > div {
    top: 5px;
  }

  &::after {
    top: 10px;
  }
}

.toggler-icon-collapsed {
  transform: rotate(45deg);

  &::before {
    top: 5px;
    transform: rotate(90deg);
  }

  & > div {
    background-color: transparent;
  }

  &::after {
    top: 5px;
    transform: rotate(90deg);
  }
}

.nav-link {
  padding: 0.3em;
  color: black;
  font-weight: normal;
  font-size: 1rem;
  text-decoration: none;
  margin: 0rem 0.3rem 0rem 0.3rem;

  &:hover {
    cursor: pointer;
  }
}

a {
  text-decoration: none;

  &.router-link-active {
    color: $secondary;
  }
}
</style>