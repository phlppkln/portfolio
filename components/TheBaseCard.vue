<template>
  <div class="base-card-wrapper">
    <NuxtLink class="link" :to="linkTo">
      <div class="card" ref="card">
        <div class="image-container">
          <NuxtImg v-if="imageSrc" class="preview-image" :src="imageSrc" :alt="imageAlt" />
          <div v-else class="image-placeholder" />
        </div>
        <div class="card-body">
          <div class="card-title text">{{ cardTitle }}</div>
          <div class="card-text text">{{ cardDescription }}</div>
          <div class="card-time" v-if="timeRange">{{ timeRange }}</div>
          <div class="tags-container">
            <span class="tag" v-for="(tag, index) in tags" :key="index">{{ tag }}</span>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, toRefs } from "vue";

const props = defineProps({
	linkTo: {
		type: String,
		required: true,
	},
	imageSrc: {
		type: String,
		required: false,
	},
	imageAlt: {
		type: String,
		required: true,
	},
	cardTitle: {
		type: String,
		required: true,
	},
	cardDescription: {
		type: String,
		required: true,
	},
	timeRange: {
		type: String,
		required: false,
	},
	tags: {
		type: Array,
		required: false,
		default: null,
	},
	cardHeight: {
		type: [Number, String],
		required: false,
		default: "auto",
	},
});
const {
	imageSrc,
	imageAlt,
	cardTitle,
	cardDescription,
	timeRange,
	tags,
	cardHeight,
} = toRefs(props);

const card: Ref<HTMLElement | null> = ref(null);

const setCardHeight = () => {
	console.log(cardHeight.value);

	if (card.value) {
		if (cardHeight.value == 0) {
			card.value.style.height = "auto";
		} else {
			card.value.style.height = cardHeight.value + "px";
		}
	}
};

watch(() => cardHeight.value, setCardHeight);
</script>

<style scoped lang="scss">
.base-card-wrapper {
  display: contents;
}

.link {
  text-decoration: none;
  display: flex;
  height: 100%;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  outline: 2px solid $primary;
  border: 1px solid $primary;
  text-decoration: none;
  border-radius: 0rem;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, outline 0.25s ease, color 0.25s ease;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: $secondary;
    transform: translateY(100%);
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
  }

  & > * {
    position: relative;
    z-index: 1;
  }

  .image-container {
    width: 100%;
    height: 200px;
    flex-shrink: 0;
    overflow: hidden;
    background-color: $surface;
    border-bottom: 0.5px solid $primary;

    .preview-image,
    .preview-image :deep(picture),
    .preview-image :deep(img) {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      transition: transform 0.4s ease;
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      background-color: $background-darker;
    }
  }

  .card-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
  }

  .card-title {
    font-size: 1.5rem;
    font-weight: bolder;
  }
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  outline: 3px solid $primary;
  color: $background;

  &::after {
    transform: translateY(0);
  }

  .preview-image :deep(img) {
    transform: scale(1.04);
  }

  .card-title {
    text-decoration: underline;
  }

  .tag {
    background-color: $background;
    color: $secondary;
  }

  .card-time {
    color: rgba($background, 0.75);
    border-color: rgba($background, 0.3);
  }
}

.card-text {
  flex: 1;
}

.card-time{
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  font-size: 0.9rem;
  color: $text-secondary;
  transition: color 0.6s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 1rem;
  border-top: 1px solid $border;
}

.tags-container{
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.3rem;
  margin: 0.5rem 1rem 1rem 1rem;
}
.tag{
  display: inline-block;
  padding: 0.15rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: $secondary;
  color: $text-on-secondary;
  border-radius: 0.25rem;
  letter-spacing: 0.02em;
  transition: background-color 0.25s ease, color 0.25s ease;
}
</style>
