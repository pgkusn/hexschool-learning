<script setup lang="ts">
const isShowMenu = defineModel()
</script>

<template>
  <Transition name="fade">
    <div v-if="isShowMenu" class="absolute inset-0 bg-black/75" @click="isShowMenu = false"></div>
  </Transition>

  <Transition name="slide">
    <div v-if="isShowMenu" class="absolute right-0 w-[70%] top-0 bottom-0 bg-white">menu</div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
