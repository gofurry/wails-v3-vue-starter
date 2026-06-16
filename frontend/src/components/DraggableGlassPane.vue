<script setup lang="ts">
import { computed, reactive, ref } from "vue";

const position = reactive({ x: 0, y: 0 });
const dragStart = reactive({ pointerX: 0, pointerY: 0, x: 0, y: 0 });
const isDragging = ref(false);

const paneStyle = computed(() => ({
  transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
}));

function handlePointerDown(event: PointerEvent) {
  isDragging.value = true;
  dragStart.pointerX = event.clientX;
  dragStart.pointerY = event.clientY;
  dragStart.x = position.x;
  dragStart.y = position.y;
  event.currentTarget instanceof HTMLElement && event.currentTarget.setPointerCapture(event.pointerId);
}

function handlePointerMove(event: PointerEvent) {
  if (!isDragging.value) {
    return;
  }

  position.x = dragStart.x + event.clientX - dragStart.pointerX;
  position.y = dragStart.y + event.clientY - dragStart.pointerY;
}

function handlePointerEnd(event: PointerEvent) {
  isDragging.value = false;
  event.currentTarget instanceof HTMLElement && event.currentTarget.releasePointerCapture(event.pointerId);
}
</script>

<template>
  <div
    class="draggable-glass-pane"
    :class="{ 'draggable-glass-pane--dragging': isDragging }"
    :style="paneStyle"
    aria-label="Draggable placeholder"
    role="img"
    @pointerdown="handlePointerDown"
    @pointermove="handlePointerMove"
    @pointerup="handlePointerEnd"
    @pointercancel="handlePointerEnd"
  />
</template>
