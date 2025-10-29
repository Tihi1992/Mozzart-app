<template>
  <nav class="navbar">
    <v-img :src="logo" alt="Mozzart logo" class="logo" max-width="56" height="56" />
    <span class="ml-4 d-none d-md-inline-block">Welcome {{ user }}</span>
    <v-spacer />
    <v-tooltip text="Logout">
      <template v-slot:activator="{ props }">
        <v-btn @click="logout" v-bind="props" density="default" icon="mdi mdi-logout" />
      </template>
    </v-tooltip>
  </nav>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import logo from '@/assets/mozzart-logo.jpg'

const router = useRouter()

const user = localStorage.getItem('username')

const logout = () => {
  localStorage.clear()
  router.push({ name: 'login' })
}
</script>

<style scoped lang="scss">
.navbar {
  display: flex;
  align-items: center;
}
</style>
