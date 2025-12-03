<script setup>
import Nav from '@/components/Home/Nav.vue'
</script>

<template>
  <Nav />
  <div class="container">
    <router-view />
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
}
</style>
