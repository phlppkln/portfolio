<template>
  <div class="container">
    <div class="row intro-menu-page">
      Here you'll find a selection of projects that I've worked on over the
      years.
    </div>
    <div class="projects-grid row">
      <div class="col-xl-3 col-md-5 col-sm-12" ref="cardReimaginingDesignRef">
        <TheBaseCard
          linkTo="/projects/reimagining-design"
          imageSrc="/img/projects/reimagining-design/infinite_canvas_3d-space.png"
          imageAlt="Reimagining Design"
          cardTitle="Reimagining Design"
          cardDescription="Award-winning master thesis investigating infinite canvas interfaces for collaborative, interactive articles. Recognised at IConCMT 2024."
          timeRange="2021 – 2023"
          :tags="['word2vec', 'information visualization', 'HCI research']"
          :cardHeight="cardMaxHeight"
        />
      </div>
      <div class="col-xl-3 col-md-5 col-sm-12" ref="cardOSARef">
        <TheBaseCard
          linkTo="/projects/osa"
          imageSrc="/img/projects/osa/osa_logo.png"
          imageAlt="OSA Logo"
          cardTitle="Online Self Assessment (OSA)"
          cardDescription="Interactive e-learning platform helping prospective students discover study programmes through self-reflection tasks and information visualisation. Deployed in TU Wien's 2024 admissions process."          timeRange="2020 – 2024"
          :tags="['design thinking', 'vue.js', 'e-learning']"
          :cardHeight="cardMaxHeight"
        />
      </div>
    </div> 
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

const cardOSARef = ref(null);
const cardSeeMoreRef = ref(null);
const cardReimaginingDesignRef = ref(null);

const cardMaxHeight = ref(0);

onMounted(() => {
	getCardMaxHeight();
});

const getCardMaxHeight = () => {
	const cardOSAElement: HTMLElement | null =
		cardOSARef.value as HTMLElement | null;
	const cardReimaginingDesignElement: HTMLElement | null =
		cardReimaginingDesignRef.value as HTMLElement | null;

	// find the card with the largest height
	const cardElements = [
		cardOSAElement,
		cardReimaginingDesignElement,
	];
	let maxHeight = 0;
	for (const cardElement of cardElements) {
		if (cardElement) {
			const { height } = cardElement.getBoundingClientRect();
			if (height > maxHeight) {
				maxHeight = height;
			}
		}
	}

	cardMaxHeight.value = maxHeight;
};
</script>

<style scoped lang="scss">
</style>
