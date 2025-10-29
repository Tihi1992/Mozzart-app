<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style>
html {
  font-size: 62.5%; /* 1rem = 10px */
}

body {
  background-color: #1e2733;
  color: rgba(255, 255, 255, 0.6);
  padding: 1.6rem;
}

@media screen and (max-width: 900px) {
  html {
    font-size: 12px !important;
  }
}
</style>
