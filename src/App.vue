<script setup>
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div class="min-h-screen bg-cream font-body text-text-dark">
    <NavBar />
    <main>
      <router-view />
    </main>
    <!-- <FooterSection /> -->
  </div>
</template>

<style scoped>
</style>
