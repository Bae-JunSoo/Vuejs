<!-- src/App.vue -->
<template>
  <NavBar />
  <RouterView />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import { RouterView } from 'vue-router'
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>
