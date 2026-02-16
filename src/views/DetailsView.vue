<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isFlipped = ref(false)
let flipInterval = null

onMounted(() => {
  flipInterval = setInterval(() => {
    isFlipped.value = !isFlipped.value
  }, 3500)
})

onUnmounted(() => {
  clearInterval(flipInterval)
})
</script>

<template>
  <div class="min-h-screen bg-cream">

    <!-- ═══ Hero Banner ═══ -->
    <section class="details-hero relative flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&h=700&fit=crop&crop=bottom"
        alt="Chácara"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-sage-dark/50 via-sage-dark/40 to-cream"></div>
      <div class="relative z-10 text-center pt-20">
        <p class="font-heading text-xs uppercase tracking-[0.4em] text-cream/80 mb-4">Informações</p>
        <h1 class="font-script text-5xl sm:text-6xl md:text-7xl text-white mb-4 drop-shadow-sm">Detalhes do Evento</h1>
        <div class="flex items-center justify-center gap-3">
          <div class="h-px w-12 bg-white/30"></div>
          <svg viewBox="0 0 24 24" class="w-4 h-4 text-gold-light/70">
            <ellipse cx="12" cy="12" rx="9" ry="4.5" fill="currentColor" transform="rotate(-45 12 12)"/>
          </svg>
          <div class="h-px w-12 bg-white/30"></div>
        </div>
      </div>
    </section>

    <!-- ═══ 1. Venue / Location + Horário ═══ -->
    <section class="bg-cream py-16 md:py-20">
      <div class="section-container max-w-5xl">
        <div class="flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <!-- Photo -->
          <div class="flex-1 w-full md:w-auto">
            <div class="venue-photo rounded-xl overflow-hidden border-2 border-gold/15 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1510076857177-7470076d4098?w=700&h=500&fit=crop"
                alt="Chácara em Piraquara"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
          <!-- Info -->
          <div class="flex-1 text-center md:text-left">
            <p class="font-heading text-xs uppercase tracking-[0.3em] text-sage mb-3">Local do Evento</p>
            <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Chácara em Piraquara</h2>
            <div class="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div class="h-px w-8 bg-gold/40"></div>
              <svg viewBox="0 0 30 12" class="w-5 text-sage/30">
                <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
                <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
              </svg>
              <div class="h-px w-8 bg-gold/40"></div>
            </div>
            <p class="font-body text-text-dark/80 text-sm leading-relaxed mb-1">
              R. João Batista de Souza Maceno, 59
            </p>
            <p class="font-body text-text-dark/60 text-sm mb-5">
              Borda do Campo, Piraquara/PR
            </p>
            <a
              href="https://maps.google.com/?q=R.+Jo%C3%A3o+Batista+de+Souza+Maceno,+59+-+Borda+do+Campo,+Piraquara+-+PR"
              target="_blank"
              class="inline-flex items-center gap-2 bg-sage-dark text-cream px-7 py-3 font-heading uppercase tracking-[0.18em] text-xs hover:bg-sage transition-all duration-300 rounded-sm hover:shadow-lg hover:shadow-sage/10 mb-7"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Ver no Google Maps
            </a>

            <!-- Horário de Chegada — merged here -->
            <div class="flex items-start gap-3 justify-center md:justify-start pt-5 border-t border-gold/15">
              <svg class="w-4 h-4 text-sage/60 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <p class="font-body text-text-dark/70 text-sm leading-relaxed">
                Pedimos, se possível, que chegue a partir das <strong class="text-sage-dark">12h45</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ 2. Vestimenta — split layout with photo ═══ -->
    <section class="bg-cream-light py-16 md:py-20">
      <div class="section-container max-w-5xl">
        <div class="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-14">
          <!-- Flip Card -->
          <div class="flex-1 w-full md:w-auto">
            <div class="outfit-flip-scene" @click="isFlipped = !isFlipped">
              <div class="outfit-flip-card" :class="{ 'is-flipped': isFlipped }">
                <!-- Front: Social / Formal -->
                <div class="outfit-flip-face outfit-flip-front rounded-xl overflow-hidden border-2 border-gold/15 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&h=550&fit=crop"
                    alt="Vestimenta social"
                    class="w-full h-full object-cover"
                  />
                  <div class="outfit-flip-label">
                    <span class="font-heading text-xs uppercase tracking-[0.25em] text-white/90">Social</span>
                  </div>
                </div>
                <!-- Back: Casual -->
                <div class="outfit-flip-face outfit-flip-back rounded-xl overflow-hidden border-2 border-gold/15 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1523199455310-87b16c0eed11?w=700&h=550&fit=crop"
                    alt="Vestimenta casual"
                    class="w-full h-full object-cover"
                  />
                  <div class="outfit-flip-label">
                    <span class="font-heading text-xs uppercase tracking-[0.25em] text-white/90">Casual</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Text -->
          <div class="flex-1 text-center md:text-left">
            <div class="detail-icon-wrap mb-4 mx-auto md:mx-0">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </div>
            <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Vestimenta</h2>
            <div class="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div class="h-px w-8 bg-gold/40"></div>
              <svg viewBox="0 0 20 20" class="w-4 text-sage/25">
                <path d="M10,2 Q14,10 10,18" stroke="currentColor" fill="none" stroke-width="0.8"/>
                <ellipse cx="7" cy="7" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(-40 7 7)"/>
                <ellipse cx="13" cy="13" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(40 13 13)"/>
              </svg>
              <div class="h-px w-8 bg-gold/40"></div>
            </div>
            <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-md mx-auto md:mx-0 mb-4">
              Os noivos estarão sociais, mas fique totalmente à vontade para ir como se sentir melhor e mais confortável.
            </p>
            <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-md mx-auto md:mx-0 mb-5">
              Nós também trocaremos de roupa ao decorrer do dia.
            </p>

            <!-- Dicas extras -->
            <div class="pt-5 border-t border-gold/15 space-y-3 max-w-md mx-auto md:mx-0">
              <div class="flex items-start gap-2.5 justify-center md:justify-start">
                <svg class="w-4 h-4 text-sage/60 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                </svg>
                <p class="font-body text-text-dark/70 text-sm leading-relaxed">
                  Leve <strong class="text-sage-dark">mudas de roupa extra</strong> — pode rolar brincadeira com água!
                </p>
              </div>
              <div class="flex items-start gap-2.5 justify-center md:justify-start">
                <svg class="w-4 h-4 text-sage/60 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 6.2c0-.7.4-1.2 1-1.2h2l1-3h10l1 3h2c.6 0 1 .5 1 1.2V10c0 3-3 6-6 7.5v2.5h4v2H5v-2h4v-2.5C6 16 3 13 3 10V6.2z"/>
                </svg>
                <p class="font-body text-text-dark/70 text-sm leading-relaxed">
                  A chácara tem <strong class="text-sage-dark">chuveiro</strong> disponível para todos.
                </p>
              </div>
              <div class="flex items-start gap-2.5 justify-center md:justify-start">
                <svg class="w-4 h-4 text-sage/60 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 000 20 14.5 14.5 0 000-20"/><path d="M2 12h20"/>
                </svg>
                <p class="font-body text-text-dark/70 text-sm leading-relaxed">
                  Quem quiser jogar futebol, traga a <strong class="text-sage-dark">chuteira</strong>!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ 3. Atividades e Lazer ═══ -->
    <section class="bg-cream py-16 md:py-20">
      <div class="section-container max-w-3xl text-center">
        <div class="detail-icon-wrap mx-auto mb-4">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
            <line x1="9" y1="9" x2="9.01" y2="9"/>
            <line x1="15" y1="9" x2="15.01" y2="9"/>
          </svg>
        </div>
        <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Atividades e Lazer</h2>
        <div class="flex items-center gap-3 mb-8 justify-center">
          <div class="h-px w-8 bg-gold/40"></div>
          <svg viewBox="0 0 30 12" class="w-5 text-sage/30">
            <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
            <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
          </svg>
          <div class="h-px w-8 bg-gold/40"></div>
        </div>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto mb-4">
          A chácara conta com quadra de vôlei, quadra de futebol <span class="text-text-dark/60 italic">(sim, a sua camisa de time está liberadíssima nesse momento!)</span>, mesa de ping-pong, air hockey e sinuca.
        </p>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto">
          Se o clima ajudar, também teremos atividades com água. Por isso, sugerimos levar uma troca de roupa, para aproveitar tudo sem preocupação!
        </p>
      </div>
    </section>

    <!-- ═══ Photo Strip ═══ -->
    <section class="bg-cream-light py-14 md:py-16 overflow-hidden">
      <div class="section-container max-w-5xl">
        <div class="grid grid-cols-3 gap-3 sm:gap-5">
          <div class="photo-strip-item rounded-lg overflow-hidden border border-gold/15">
            <img
              src="https://images.unsplash.com/photo-1528495612343-9ca9f4a4de28?w=500&h=350&fit=crop"
              alt="Atividades ao ar livre"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="photo-strip-item rounded-lg overflow-hidden border border-gold/15">
            <img
              src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500&h=350&fit=crop"
              alt="Futebol"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="photo-strip-item rounded-lg overflow-hidden border border-gold/15">
            <img
              src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=500&h=350&fit=crop"
              alt="Vôlei"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ 4. Comida e Duração ═══ -->
    <section class="bg-cream py-16 md:py-20">
      <div class="section-container max-w-3xl text-center">
        <div class="detail-icon-wrap mx-auto mb-4">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8h1a4 4 0 010 8h-1"/>
            <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
            <line x1="6" y1="1" x2="6" y2="4"/>
            <line x1="10" y1="1" x2="10" y2="4"/>
            <line x1="14" y1="1" x2="14" y2="4"/>
          </svg>
        </div>
        <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Comida e Duração</h2>
        <div class="flex items-center gap-3 mb-8 justify-center">
          <div class="h-px w-8 bg-gold/40"></div>
          <svg viewBox="0 0 20 20" class="w-4 text-sage/25">
            <path d="M10,2 Q14,10 10,18" stroke="currentColor" fill="none" stroke-width="0.8"/>
            <ellipse cx="7" cy="7" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(-40 7 7)"/>
            <ellipse cx="13" cy="13" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(40 13 13)"/>
          </svg>
          <div class="h-px w-8 bg-gold/40"></div>
        </div>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto">
          A comida começará a ser servida a partir das <strong class="text-sage-dark">13h</strong>, e poderemos utilizar a chácara até por volta das <strong class="text-sage-dark">22h</strong>. Teremos refeições ao longo do dia, além de água, sucos, refrigerantes e chope.
        </p>
      </div>
    </section>

    <!-- ═══ 5. Presentes ═══ -->
    <section class="bg-cream-light py-16 md:py-20">
      <div class="section-container max-w-3xl text-center">
        <div class="detail-icon-wrap mx-auto mb-4">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 12 20 22 4 22 4 12"/>
            <rect x="2" y="7" width="20" height="5"/>
            <line x1="12" y1="22" x2="12" y2="7"/>
            <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/>
            <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
          </svg>
        </div>
        <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Presentes</h2>
        <div class="flex items-center gap-3 mb-8 justify-center">
          <div class="h-px w-8 bg-gold/40"></div>
          <svg viewBox="0 0 30 12" class="w-5 text-sage/30">
            <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
            <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
          </svg>
          <div class="h-px w-8 bg-gold/40"></div>
        </div>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto mb-3">
          Sua presença é o nosso maior presente! Mas se desejar nos presentear, preparamos uma lista com carinho.
        </p>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto mb-8">
          Você também pode contribuir via <strong class="text-sage-dark">PIX</strong> para nos ajudar na nossa lua de mel na Argentina.
        </p>

        <router-link
          to="/presentes"
          class="inline-flex items-center gap-2 bg-sage-dark text-cream px-8 py-3 font-heading uppercase tracking-[0.18em] text-xs hover:bg-sage transition-all duration-300 rounded-sm hover:shadow-lg hover:shadow-sage/10 mb-8"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 12 20 22 4 22 4 12"/>
            <rect x="2" y="7" width="20" height="5"/>
            <line x1="12" y1="22" x2="12" y2="7"/>
            <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/>
            <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
          </svg>
          Ver Lista de Presentes
        </router-link>

        <!-- Argentina visual hint -->
        <div class="argentina-hint mx-auto">
          <div class="relative rounded-lg overflow-hidden border border-gold/20">
            <img
              src="https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=600&h=250&fit=crop"
              alt="Buenos Aires, Argentina"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-sage-dark/60 via-transparent to-transparent"></div>
            <div class="absolute bottom-3 left-0 right-0 text-center">
              <p class="font-script text-xl text-white/90 drop-shadow-sm">Buenos Aires nos espera</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ Closing Banner ═══ -->
    <section class="closing-banner relative flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&h=600&fit=crop"
        alt="Celebração"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-sage-dark/55"></div>
      <div class="relative z-10 text-center section-container py-20 md:py-24">
        <p class="font-heading text-xs uppercase tracking-[0.35em] text-cream/60 mb-5">28 de Fevereiro de 2026</p>
        <h2 class="font-script text-4xl sm:text-5xl md:text-6xl text-white mb-8 leading-tight drop-shadow-sm">
          Mal podemos esperar para<br class="hidden sm:block"> celebrar com vocês!
        </h2>
        <router-link
          to="/confirmacao"
          class="inline-block bg-white/95 text-sage-dark px-10 py-3.5 font-heading uppercase tracking-[0.2em] text-xs hover:bg-gold hover:text-white transition-all duration-300 rounded-sm shadow-lg"
        >
          Confirmar Presença
        </router-link>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* ─── Hero Banner ─── */
.details-hero {
  height: 50vh;
  min-height: 22rem;
  max-height: 28rem;
}

/* ─── Split-layout Photos ─── */
.venue-photo {
  height: 18rem;
}

@media (min-width: 768px) {
  .venue-photo {
    height: 22rem;
  }
}

/* ─── Outfit Flip Card ─── */
.outfit-flip-scene {
  perspective: 1000px;
  height: 18rem;
  cursor: pointer;
}

@media (min-width: 768px) {
  .outfit-flip-scene {
    height: 22rem;
  }
}

.outfit-flip-card {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.9s cubic-bezier(0.4, 0.2, 0.2, 1);
  transform-style: preserve-3d;
}

.outfit-flip-card.is-flipped {
  transform: rotateY(180deg);
}

.outfit-flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.outfit-flip-back {
  transform: rotateY(180deg);
}

.outfit-flip-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.75rem 1rem;
  background: linear-gradient(to top, rgba(74, 103, 65, 0.65), transparent);
  text-align: center;
}

/* ─── Icon wrap ─── */
.detail-icon-wrap {
  width: 2.75rem;
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-sage);
  opacity: 0.7;
}

/* ─── Photo Strip ─── */
.photo-strip-item {
  height: 10rem;
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.photo-strip-item:hover {
  transform: scale(1.02);
}

@media (min-width: 640px) {
  .photo-strip-item {
    height: 13rem;
  }
}

@media (min-width: 1024px) {
  .photo-strip-item {
    height: 16rem;
  }
}

/* ─── Argentina hint ─── */
.argentina-hint {
  max-width: 22rem;
  height: 8rem;
}

@media (min-width: 640px) {
  .argentina-hint {
    max-width: 26rem;
    height: 9rem;
  }
}

/* ─── Closing Banner ─── */
.closing-banner {
  min-height: 20rem;
}
</style>
