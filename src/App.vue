<script setup lang="ts">
const isShowMenu = ref(false)
</script>

<template>
  <Menu v-model="isShowMenu" />
  <main>
    <Navbar v-model="isShowMenu" />
    <RouterView />
  </main>
</template>
