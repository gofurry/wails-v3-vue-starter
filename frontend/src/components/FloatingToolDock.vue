<script setup lang="ts">
import { ref } from "vue";

import collapseIcon from "../assets/svgs/tool-collapse.svg";
import expandIcon from "../assets/svgs/tool-expand.svg";

const expanded = ref(false);

function toggleExpanded() {
  expanded.value = !expanded.value;
}
</script>

<template>
  <aside class="floating-tool-dock" :class="{ 'floating-tool-dock--expanded': expanded }" aria-label="Floating tools">
    <div class="floating-tool-dock__items" aria-hidden="true">
      <div class="floating-tool-dock__item" />
      <div class="floating-tool-dock__item" />
      <div class="floating-tool-dock__item" />
    </div>

    <button
      class="floating-tool-dock__toggle"
      type="button"
      :aria-expanded="expanded"
      aria-label="Toggle tools"
      @click="toggleExpanded"
    >
      <img class="floating-tool-dock__icon floating-tool-dock__icon--expand" :src="expandIcon" alt="" aria-hidden="true" />
      <img class="floating-tool-dock__icon floating-tool-dock__icon--collapse" :src="collapseIcon" alt="" aria-hidden="true" />
    </button>
  </aside>
</template>
