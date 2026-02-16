<script setup>
import { ref, onMounted } from 'vue'

const targetDate = new Date('2026-02-28T13:00:00')
const countdown = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 })

const updateCountdown = () => {
  const now = new Date()
  const diff = targetDate - now

  if (diff > 0) {
    countdown.value = {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000)
    }
  }
}

onMounted(() => {
  updateCountdown()
  setInterval(updateCountdown, 1000)
})
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero Section (Split Layout) -->
    <section class="relative min-h-screen flex items-center bg-cream overflow-hidden">
      <!-- Decorative SVG Top Right — delicate botanical -->
      <div class="absolute -top-4 right-[38%] w-64 h-64 opacity-15 pointer-events-none">
        <svg viewBox="0 0 200 200" class="w-full h-full text-sage">
          <path d="M100,10 Q130,40 115,80 Q100,120 130,150" stroke="currentColor" fill="none" stroke-width="1" opacity="0.7"/>
          <ellipse cx="115" cy="30" rx="18" ry="8" fill="currentColor" opacity="0.12" transform="rotate(-35 115 30)"/>
          <ellipse cx="125" cy="55" rx="15" ry="6" fill="currentColor" opacity="0.15" transform="rotate(25 125 55)"/>
          <ellipse cx="108" cy="75" rx="14" ry="6" fill="currentColor" opacity="0.1" transform="rotate(-20 108 75)"/>
          <circle cx="100" cy="10" r="3" fill="currentColor" opacity="0.2"/>
        </svg>
      </div>

      <!-- Decorative SVG Bottom Left — mirrored botanical -->
      <div class="absolute bottom-0 left-4 w-56 h-56 opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" class="w-full h-full text-sage">
          <path d="M50,190 Q20,160 35,120 Q50,80 20,50" stroke="currentColor" fill="none" stroke-width="1" opacity="0.7"/>
          <ellipse cx="35" cy="170" rx="18" ry="8" fill="currentColor" opacity="0.12" transform="rotate(35 35 170)"/>
          <ellipse cx="25" cy="145" rx="15" ry="6" fill="currentColor" opacity="0.15" transform="rotate(-25 25 145)"/>
          <circle cx="50" cy="190" r="3" fill="currentColor" opacity="0.2"/>
        </svg>
      </div>

      <!-- Subtle dot accent -->
      <!-- <div class="absolute top-24 left-[10%] w-2 h-2 rounded-full bg-gold/20 pointer-events-none"></div>
      <div class="absolute bottom-32 right-[12%] w-1.5 h-1.5 rounded-full bg-sage/15 pointer-events-none"></div> -->

      <div class="relative z-10 section-container pt-28 pb-16 md:pt-0 md:pb-0">
        <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-8 xl:gap-12">
          <!-- Left: Text Content -->
          <div class="flex-1 text-center lg:text-left lg:max-w-lg">
            <p class="font-heading text-xs uppercase tracking-[0.35em] text-sage mb-5! hero-fade hero-fade-1">Vamos nos casar</p>

            <h1 class="font-script text-sage-dark leading-[0.85] mb-8 hero-fade hero-fade-2">
              <span class="block text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem]">Isabela</span>
              <span class="block text-3xl md:text-4xl text-gold my-2 lg:my-3 pl-32!">&</span>
              <span class="block text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem]">Bruno</span>
            </h1>

            <div class="flex items-center gap-4 mb-8 justify-center lg:justify-start hero-fade hero-fade-3">
              <div class="h-px w-10 bg-gold/60"></div>
              <p class="font-heading text-base uppercase tracking-[0.2em] text-text-dark">28 . 02 . 2026</p>
              <div class="h-px w-10 bg-gold/60"></div>
            </div>

            <p class="font-body text-text-dark/80 max-w-sm mx-auto lg:mx-0 mb-10 leading-relaxed text-sm hero-fade hero-fade-4">
              Vamos oficializar nossa união e ficaremos muito felizes em celebrar esse momento especial com você!
            </p>

            <router-link
              to="/confirmacao"
              class="hero-fade hero-fade-5 inline-block bg-sage-dark text-cream px-10 py-3.5 font-heading uppercase tracking-[0.2em] text-xs hover:bg-sage transition-all duration-300 rounded-sm hover:shadow-lg hover:shadow-sage/10"
            >
              Confirmar Presença
            </router-link>
          </div>

          <!-- Right: 3-Photo Fan Collage -->
          <div class="flex-1 flex justify-center lg:justify-end">
            <div class="photo-collage relative hero-fade hero-fade-3">
              <!-- Photo 1 — left, rotated counter-clockwise -->
              <div class="photo-card photo-left">
                <div class="photo-inner">
                  <img
                    src="../assets/capa1.jpeg"
                    alt="Isabela & Bruno"
                    class="w-full h-full object-cover"
                  />
                </div>
              </div>

              <!-- Photo 2 — center, straight, slightly taller -->
              <div class="photo-card photo-center">
                <div class="photo-inner photo-inner-tall">
                  <img
                    src="../assets/capa2.jpeg"
                    alt="Isabela & Bruno"
                    class="w-full h-full object-cover"
                  />
                </div>
              </div>

              <!-- Photo 3 — right, rotated clockwise -->
              <div class="photo-card photo-right">
                <div class="photo-inner">
                  <img
                    src="../assets/capa3.jpeg"
                    alt="Isabela & Bruno"
                    class="w-full h-full object-cover"
                  />
                </div>
              </div>

              <!-- Decorative flourish under the photos -->
              <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 opacity-20 pointer-events-none">
                <svg viewBox="0 0 200 40" class="w-full text-sage-dark">
                  <path d="M20,20 Q50,5 100,20 Q150,35 180,20" stroke="currentColor" fill="none" stroke-width="1"/>
                  <path d="M40,20 Q70,32 100,20 Q130,8 160,20" stroke="currentColor" fill="none" stroke-width="0.8" opacity="0.6"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Countdown Section -->
    <section class="relative bg-cream-light py-20 md:py-28 overflow-hidden">
      <div class="section-container">
        <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <!-- Left: Hexagonal Photo with Floral Frame -->
          <div class="relative flex-shrink-0 countdown-photo-wrap">
            <!-- Outer floral ornaments -->
            <svg class="absolute -top-8 -left-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] pointer-events-none" viewBox="0 0 320 320">
              <!-- Top-right roses cluster -->
              <g transform="translate(220, 30)">
                <circle cx="0" cy="0" r="10" fill="var(--color-gold-light)" opacity="0.5"/>
                <circle cx="0" cy="0" r="6" fill="var(--color-gold)" opacity="0.35"/>
                <circle cx="-18" cy="8" r="7" fill="var(--color-gold-light)" opacity="0.4"/>
                <circle cx="-18" cy="8" r="4" fill="var(--color-gold)" opacity="0.3"/>
                <circle cx="10" cy="15" r="5" fill="var(--color-gold-light)" opacity="0.35"/>
              </g>
              <!-- Top-right leaves -->
              <g transform="translate(240, 60)" opacity="0.5">
                <ellipse cx="0" cy="0" rx="14" ry="5" fill="var(--color-sage)" transform="rotate(-50)"/>
                <ellipse cx="15" cy="10" rx="11" ry="4" fill="var(--color-sage-light)" transform="rotate(-30)"/>
                <path d="M-2,2 Q10,8 20,15" stroke="var(--color-sage-dark)" fill="none" stroke-width="0.8"/>
              </g>
              <!-- Bottom-left eucalyptus branch -->
              <g transform="translate(40, 240)" opacity="0.45">
                <path d="M0,0 Q20,25 10,55" stroke="var(--color-sage)" fill="none" stroke-width="1.2"/>
                <ellipse cx="5" cy="12" rx="10" ry="5" fill="var(--color-sage-light)" transform="rotate(30 5 12)"/>
                <ellipse cx="15" cy="28" rx="9" ry="4.5" fill="var(--color-sage)" transform="rotate(-20 15 28)"/>
                <ellipse cx="8" cy="42" rx="10" ry="5" fill="var(--color-sage-light)" transform="rotate(25 8 42)"/>
              </g>
              <!-- Bottom-left roses -->
              <g transform="translate(60, 260)">
                <circle cx="0" cy="0" r="8" fill="var(--color-gold-light)" opacity="0.45"/>
                <circle cx="0" cy="0" r="5" fill="var(--color-gold)" opacity="0.3"/>
                <circle cx="18" cy="-5" r="6" fill="var(--color-gold-light)" opacity="0.35"/>
              </g>
              <!-- Scattered dots -->
              <circle cx="70" cy="50" r="3" fill="var(--color-sage)" opacity="0.2"/>
              <circle cx="250" cy="240" r="2.5" fill="var(--color-sage)" opacity="0.18"/>
              <circle cx="55" cy="200" r="2" fill="var(--color-gold)" opacity="0.2"/>
              <!-- Gold geometric accent lines around hexagon -->
              <polygon
                points="160,45 245,95 245,195 160,245 75,195 75,95"
                fill="none"
                stroke="var(--color-gold)"
                stroke-width="0.7"
                opacity="0.25"
              />
            </svg>

            <!-- Hexagonal photo clip -->
            <div class="hex-photo">
              <img
                src="../assets/time.jpeg"
                alt="Isabela e Bruno"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <!-- Right: Names + Countdown -->
          <div class="flex-1 text-center lg:text-left">
            <!-- Names heading with line -->
            <div class="flex items-center justify-center lg:justify-start gap-5 mb-10">
              <h2 class="font-script text-4xl md:text-5xl text-sage-dark">Isabela &nbsp;&nbsp;& &nbsp;&nbsp;Bruno</h2>
              <div class="hidden sm:block h-px w-16 bg-sage/30"></div>
            </div>

            <!-- Countdown row -->
            <div class="flex items-center justify-center lg:justify-start gap-3 sm:gap-5 md:gap-7">
              <!-- Days -->
              <div class="text-center">
                <span class="countdown-number font-heading text-sage-dark">{{ countdown.days }}</span>
                <span class="block font-heading text-xs uppercase tracking-[0.2em] text-sage mt-1">Dias</span>
              </div>

              <!-- Botanical divider 1 — small rose -->
              <div class="countdown-divider">
                <svg viewBox="0 0 30 40" class="w-5 h-7 md:w-6 md:h-8">
                  <path d="M15,5 Q20,15 15,25 Q10,15 15,5" fill="var(--color-gold-light)" opacity="0.6"/>
                  <path d="M15,5 Q22,12 15,20 Q8,12 15,5" fill="var(--color-gold)" opacity="0.3"/>
                  <line x1="15" y1="22" x2="15" y2="38" stroke="var(--color-sage)" stroke-width="0.8" opacity="0.5"/>
                  <ellipse cx="11" cy="30" rx="5" ry="2.5" fill="var(--color-sage)" opacity="0.3" transform="rotate(-30 11 30)"/>
                  <ellipse cx="19" cy="33" rx="4.5" ry="2" fill="var(--color-sage-light)" opacity="0.3" transform="rotate(25 19 33)"/>
                </svg>
              </div>

              <!-- Hours -->
              <div class="text-center">
                <span class="countdown-number font-heading text-sage-dark">{{ countdown.hours }}</span>
                <span class="block font-heading text-xs uppercase tracking-[0.2em] text-sage mt-1">Horas</span>
              </div>

              <!-- Botanical divider 2 — leaf branch -->
              <div class="countdown-divider">
                <svg viewBox="0 0 24 44" class="w-4 h-7 md:w-5 md:h-8">
                  <path d="M12,2 Q14,22 12,42" stroke="var(--color-sage)" fill="none" stroke-width="0.9" opacity="0.6"/>
                  <ellipse cx="8" cy="12" rx="6" ry="3" fill="var(--color-sage)" opacity="0.35" transform="rotate(-40 8 12)"/>
                  <ellipse cx="16" cy="20" rx="5.5" ry="2.5" fill="var(--color-sage-light)" opacity="0.35" transform="rotate(35 16 20)"/>
                  <ellipse cx="9" cy="30" rx="5" ry="2.5" fill="var(--color-sage)" opacity="0.3" transform="rotate(-35 9 30)"/>
                </svg>
              </div>

              <!-- Minutes -->
              <div class="text-center">
                <span class="countdown-number font-heading text-sage-dark">{{ countdown.minutes }}</span>
                <span class="block font-heading text-xs uppercase tracking-[0.2em] text-sage mt-1">Minutos</span>
              </div>

              <!-- Botanical divider 3 — eucalyptus sprig -->
              <div class="countdown-divider">
                <svg viewBox="0 0 26 44" class="w-4 h-7 md:w-5 md:h-8">
                  <path d="M13,2 Q11,22 13,42" stroke="var(--color-sage-dark)" fill="none" stroke-width="0.8" opacity="0.45"/>
                  <ellipse cx="9" cy="10" rx="5" ry="3" fill="var(--color-sage-light)" opacity="0.4" transform="rotate(-45 9 10)"/>
                  <ellipse cx="17" cy="18" rx="5" ry="2.5" fill="var(--color-sage)" opacity="0.35" transform="rotate(40 17 18)"/>
                  <ellipse cx="10" cy="27" rx="4.5" ry="2.5" fill="var(--color-sage-light)" opacity="0.35" transform="rotate(-40 10 27)"/>
                  <ellipse cx="16" cy="35" rx="4" ry="2" fill="var(--color-sage)" opacity="0.3" transform="rotate(35 16 35)"/>
                </svg>
              </div>

              <!-- Seconds -->
              <div class="text-center">
                <span class="countdown-number font-heading text-sage-dark">{{ countdown.seconds }}</span>
                <span class="block font-heading text-xs uppercase tracking-[0.2em] text-sage mt-1">Segundos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sobre Nós Section -->
    <section class="relative bg-cream py-20 md:py-28 overflow-hidden">
      <!-- Subtle botanical accent — top right -->
      <div class="absolute top-8 right-8 w-40 h-40 opacity-10 pointer-events-none">
        <svg viewBox="0 0 160 160" class="w-full h-full text-sage">
          <path d="M120,20 Q140,50 125,85 Q110,120 130,150" stroke="currentColor" fill="none" stroke-width="1" opacity="0.7"/>
          <ellipse cx="130" cy="35" rx="14" ry="6" fill="currentColor" opacity="0.15" transform="rotate(-40 130 35)"/>
          <ellipse cx="120" cy="60" rx="12" ry="5" fill="currentColor" opacity="0.12" transform="rotate(25 120 60)"/>
          <ellipse cx="128" cy="90" rx="11" ry="5" fill="currentColor" opacity="0.1" transform="rotate(-20 128 90)"/>
        </svg>
      </div>

      <div class="section-container">
        <div class="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

          <!-- Left: Text Content -->
          <div class="flex-1 text-center lg:text-left order-2 lg:order-1">
            <p class="font-heading text-xs uppercase tracking-[0.35em] text-sage mb-4">Nossa História</p>

            <h2 class="font-script text-5xl md:text-6xl text-sage-dark mb-6">Sobre Nós</h2>

            <!-- Decorative line with leaf -->
            <div class="flex items-center gap-3 mb-8 justify-center lg:justify-start">
              <div class="h-px w-8 bg-gold/50"></div>
              <svg viewBox="0 0 20 20" class="w-4 h-4 text-sage opacity-40">
                <ellipse cx="10" cy="10" rx="8" ry="4" fill="currentColor" transform="rotate(-45 10 10)"/>
              </svg>
              <div class="h-px w-8 bg-gold/50"></div>
            </div>

            <p class="font-body text-text-dark/80 leading-[1.9] text-sm max-w-lg mx-auto lg:mx-0 mb-6">
              Nós nos conhecemos no trabalho e, desde o começo, fomos nos dando bem de forma natural. Eu fui me apaixonando nas pequenas coisas da Isa: no jeito dela, nas conversas, nas risadas e na forma leve como tudo acontecia. Nossos gostos batiam, a sintonia era clara — inclusive a nossa banda favorita, o Guns N’ Roses, que acabou se tornando parte da nossa história.
            </p>

            <p class="font-body text-text-dark/80 leading-[1.9] text-sm max-w-lg mx-auto lg:mx-0 mb-8">
              Entre várias saídas antes de começarmos a namorar, teve um momento que marcou tudo pra mim: quando vi a Isa no show do Guns N’ Roses, no meio da chuva, me esperando com o braço levantado. Ali eu tive certeza de que era com ela que eu queria ficar — e que um dia me casaria. A gente acredita nas coisas simples, e por isso o nosso casamento também é assim: pequeno, verdadeiro e só com quem realmente importa. Queremos reunir essas pessoas para celebrar o nosso amor do jeito que ele é — simples, sincero e sem exageros.
            </p>

            <!-- Signature-style names -->
            <div class="flex items-center gap-3 justify-center lg:justify-start">
              <span class="font-script text-2xl text-gold">Isabela</span>
              <span class="font-heading text-gold/60 text-sm">&</span>
              <span class="font-script text-2xl text-gold">Bruno</span>
            </div>
          </div>

          <!-- Right: Overlapping Duo Photos -->
          <div class="flex-1 flex justify-center lg:justify-end order-1 lg:order-2">
            <div class="about-photos relative">
              <!-- Photo 1 — back, slightly rotated -->
              <div class="about-photo-back">
                <img
                  src="../assets/sobre1.jpeg"
                  alt="Isabela e Bruno"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Photo 2 — front, overlapping -->
              <div class="about-photo-front">
                <img
                  src="../assets/sobre2.jpeg"
                  alt="Isabela e Bruno"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Small botanical accent between photos -->
              <div class="absolute -bottom-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-25">
                <svg viewBox="0 0 80 30" class="w-16 text-sage-dark">
                  <path d="M10,15 Q25,5 40,15 Q55,25 70,15" stroke="currentColor" fill="none" stroke-width="0.8"/>
                  <ellipse cx="40" cy="12" rx="4" ry="2" fill="currentColor" opacity="0.3" transform="rotate(-10 40 12)"/>
                  <ellipse cx="40" cy="18" rx="4" ry="2" fill="currentColor" opacity="0.3" transform="rotate(10 40 18)"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Photo collage — fan arrangement */
.photo-collage {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 2rem 0;
}

.photo-card {
  transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  flex-shrink: 0;
}

.photo-inner {
  width: 10rem;
  height: 14rem;
  border-radius: 1rem;
  overflow: hidden;
  border: 2px solid var(--color-gold);
  border-opacity: 0.25;
  border-color: color-mix(in srgb, var(--color-gold) 30%, transparent);
  box-shadow:
    0 8px 30px rgba(74, 103, 65, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04);
}

.photo-inner-tall {
  height: 16rem;
}

.photo-left {
  transform: rotate(-6deg) translateY(0.5rem);
  z-index: 1;
}

.photo-center {
  transform: translateY(-0.5rem);
  z-index: 2;
  margin: 0 -0.75rem;
}

.photo-right {
  transform: rotate(6deg) translateY(0.5rem);
  z-index: 1;
}

.photo-card:hover {
  z-index: 10;
}

.photo-left:hover {
  transform: rotate(-2deg) translateY(-0.25rem) scale(1.03);
}

.photo-center:hover {
  transform: translateY(-1rem) scale(1.03);
}

.photo-right:hover {
  transform: rotate(2deg) translateY(-0.25rem) scale(1.03);
}

/* Entrance animations */
.hero-fade {
  opacity: 0;
  transform: translateY(1.25rem);
  animation: heroFadeUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards;
}

.hero-fade-1 { animation-delay: 0.15s; }
.hero-fade-2 { animation-delay: 0.3s; }
.hero-fade-3 { animation-delay: 0.5s; }
.hero-fade-4 { animation-delay: 0.65s; }
.hero-fade-5 { animation-delay: 0.8s; }

@keyframes heroFadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ─── Countdown Section ─── */
.countdown-photo-wrap {
  width: 16rem;
  height: 16rem;
  position: relative;
}

.hex-photo {
  width: 14rem;
  height: 14rem;
  margin: 1rem auto;
  clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(74, 103, 65, 0.1);
}

.countdown-number {
  font-size: 2.75rem;
  line-height: 1;
  font-weight: 500;
  display: block;
  min-width: 2.5rem;
  font-variant-numeric: tabular-nums;
}

.countdown-divider {
  opacity: 0.75;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

@media (min-width: 640px) {
  .countdown-photo-wrap {
    width: 18rem;
    height: 18rem;
  }
  .hex-photo {
    width: 16rem;
    height: 16rem;
  }
  .countdown-number {
    font-size: 3.5rem;
  }
}

@media (min-width: 1024px) {
  .countdown-photo-wrap {
    width: 20rem;
    height: 20rem;
  }
  .hex-photo {
    width: 17rem;
    height: 17rem;
    margin: 1.5rem auto;
  }
  .countdown-number {
    font-size: 4rem;
  }
}

/* Responsive photo sizing */
@media (min-width: 640px) {
  .photo-inner {
    width: 11rem;
    height: 16rem;
  }
  .photo-inner-tall {
    height: 18rem;
  }
}

@media (min-width: 1024px) {
  .photo-inner {
    width: 12.5rem;
    height: 18rem;
  }
  .photo-inner-tall {
    height: 21rem;
  }
  .photo-collage {
    gap: 1rem;
  }
}

/* ─── About Section — overlapping duo photos ─── */
.about-photos {
  width: 18rem;
  height: 22rem;
}

.about-photo-back,
.about-photo-front {
  position: absolute;
  border-radius: 0.75rem;
  overflow: hidden;
  border: 2px solid color-mix(in srgb, var(--color-gold) 30%, transparent);
  box-shadow:
    0 10px 35px rgba(74, 103, 65, 0.1),
    0 2px 10px rgba(0, 0, 0, 0.04);
  transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.about-photo-back {
  width: 13rem;
  height: 17rem;
  top: 0;
  left: 0;
  transform: rotate(-4deg);
  z-index: 1;
}

.about-photo-front {
  width: 13rem;
  height: 17rem;
  bottom: 0;
  right: 0;
  transform: rotate(3deg);
  z-index: 2;
}

.about-photo-back:hover {
  transform: rotate(-1deg) scale(1.02);
  z-index: 3;
}

.about-photo-front:hover {
  transform: rotate(1deg) scale(1.02);
  z-index: 3;
}

@media (min-width: 640px) {
  .about-photos {
    width: 22rem;
    height: 26rem;
  }
  .about-photo-back,
  .about-photo-front {
    width: 15rem;
    height: 20rem;
  }
}

@media (min-width: 1024px) {
  .about-photos {
    width: 26rem;
    height: 28rem;
  }
  .about-photo-back,
  .about-photo-front {
    width: 17rem;
    height: 22rem;
  }
}
</style>
