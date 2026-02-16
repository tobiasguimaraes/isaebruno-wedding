<script setup>
</script>

<template>
  <footer class="bg-sage-dark text-cream py-12">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <p class="font-script text-4xl mb-4">Isabela & Bruno</p>
      <p class="font-heading text-lg mb-6">28 de Fevereiro de 2026</p>
      <div class="flex justify-center gap-6 mb-8">
        <router-link to="/" class="font-body text-sm hover:text-gold transition-colors">Início</router-link>
        <router-link to="/detalhes" class="font-body text-sm hover:text-gold transition-colors">Detalhes</router-link>
        <router-link to="/presentes" class="font-body text-sm hover:text-gold transition-colors">Presentes</router-link>
        <router-link to="/confirmacao" class="font-body text-sm hover:text-gold transition-colors">Confirmar</router-link>
      </div>
      <p class="font-body text-xs text-cream/70">
        Feito com amor para celebrar nossa união
      </p>
    </div>
  </footer>
</template>
