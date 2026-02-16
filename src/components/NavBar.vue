<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const navItemsLeft = [
  { name: 'Início', path: '/' },
  { name: 'Detalhes', path: '/detalhes' }
]

const navItemsRight = [
  { name: 'Presentes', path: '/presentes' },
  { name: 'Confirmar Presença', path: '/confirmacao' }
]
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sage-light/20">
    <div class="px-4">
      <div class="relative flex items-center justify-center h-20">
        <!-- Desktop Navigation: Left + Logo + Right -->
        <div class="hidden md:flex items-center gap-4">
          <!-- Left Nav Items (fixed width, right-aligned) -->
          <div class="flex items-center justify-end gap-6 w-60">
            <router-link
              v-for="item in navItemsLeft"
              :key="item.path"
              :to="item.path"
              class="font-heading text-sm uppercase tracking-wider text-text-dark hover:text-sage-dark transition-colors"
              active-class="text-sage-dark border-b-2 border-gold"
            >
              {{ item.name }}
            </router-link>
          </div>

          <!-- Center Logo -->
          <router-link to="/" class="mx-12 text-center">
            <span class="font-script text-4xl text-sage-dark hover:text-gold transition-colors leading-none whitespace-nowrap">
              Isabela & Bruno
            </span>
          </router-link>

          <!-- Right Nav Items (fixed width, left-aligned) -->
          <div class="flex items-center justify-start gap-6 w-60">
            <router-link
              v-for="item in navItemsRight"
              :key="item.path"
              :to="item.path"
              class="font-heading text-sm uppercase tracking-wider text-text-dark hover:text-sage-dark transition-colors"
              active-class="text-sage-dark border-b-2 border-gold"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>

        <!-- Mobile: Logo centered -->
        <router-link to="/" class="md:hidden text-center">
          <span class="font-script text-3xl text-sage-dark hover:text-gold transition-colors leading-none whitespace-nowrap">
            Isabela & Bruno
          </span>
        </router-link>

        <!-- Mobile Menu Button -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden p-2 text-sage-dark"
          aria-label="Menu"
        >
          <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        v-show="isMenuOpen"
        class="md:hidden pb-4"
      >
        <router-link
          v-for="item in [...navItemsLeft, ...navItemsRight]"
          :key="item.path"
          :to="item.path"
          class="block py-3 font-heading text-sm uppercase tracking-wider text-text-dark hover:text-sage-dark transition-colors"
          active-class="text-sage-dark"
          @click="isMenuOpen = false"
        >
          {{ item.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>
