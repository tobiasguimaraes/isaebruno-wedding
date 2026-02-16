<script setup>
import { ref, computed } from 'vue'

const form = ref({
  name: '',
  rg: '',
  carModel: '',
  carPlate: ''
})

const submitted = ref(false)
const isSubmitting = ref(false)

const isFormValid = computed(() => {
  return form.value.name && form.value.rg
})

const submitForm = async () => {
  if (!isFormValid.value) return

  isSubmitting.value = true

  await new Promise(resolve => setTimeout(resolve, 1000))

  const message = `*Confirmação de Presença - Casamento Isabela & Bruno*

Nome: ${form.value.name}
RG: ${form.value.rg}
${form.value.carModel ? `Modelo do Carro: ${form.value.carModel}` : ''}
${form.value.carPlate ? `Placa do Carro: ${form.value.carPlate}` : ''}`.trim()

  const whatsappUrl = `https://wa.me/5541991119766?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank')

  submitted.value = true
  isSubmitting.value = false
}

const resetForm = () => {
  form.value = {
    name: '',
    rg: '',
    carModel: '',
    carPlate: ''
  }
  submitted.value = false
}
</script>

<template>
  <div class="min-h-screen bg-cream">

    <!-- ═══ Hero Banner ═══ -->
    <section class="confirm-hero relative flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&h=700&fit=crop"
        alt="Casamento"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-sage-dark/50 via-sage-dark/40 to-cream"></div>
      <div class="relative z-10 text-center pt-20">
        <p class="font-heading text-xs uppercase tracking-[0.4em] text-cream/80 mb-4">Confirme sua</p>
        <h1 class="font-script text-5xl sm:text-6xl md:text-7xl text-white mb-4 drop-shadow-sm">Presença</h1>
        <div class="flex items-center justify-center gap-3">
          <div class="h-px w-12 bg-white/30"></div>
          <svg viewBox="0 0 24 24" class="w-4 h-4 text-gold-light/70">
            <ellipse cx="12" cy="12" rx="9" ry="4.5" fill="currentColor" transform="rotate(-45 12 12)"/>
          </svg>
          <div class="h-px w-12 bg-white/30"></div>
        </div>
      </div>
    </section>

    <!-- ═══ Info Section ═══ -->
    <section class="bg-cream py-14 md:py-16">
      <div class="section-container max-w-3xl text-center">
        <div class="detail-icon-wrap mx-auto mb-4">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-lg mx-auto mb-2">
          Por favor, confirme sua presença até o dia <strong class="text-sage-dark">15 de Fevereiro de 2026</strong>.
        </p>
        <p class="font-body text-text-dark/60 text-xs leading-relaxed max-w-md mx-auto">
          Ao confirmar, você será redirecionado para o WhatsApp para enviar a confirmação.
        </p>
      </div>
    </section>

    <!-- ═══ Form Section ═══ -->
    <section class="bg-cream-light py-16 md:py-20">
      <div class="section-container max-w-2xl">

        <!-- Success Message -->
        <div v-if="submitted" class="text-center">
          <div class="w-20 h-20 bg-sage/15 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-10 h-10 text-sage-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 class="font-script text-4xl md:text-5xl text-sage-dark mb-5">Obrigado!</h2>
          <div class="flex items-center gap-3 mb-6 justify-center">
            <div class="h-px w-8 bg-gold/40"></div>
            <svg viewBox="0 0 30 12" class="w-5 text-sage/30">
              <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
              <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
            </svg>
            <div class="h-px w-8 bg-gold/40"></div>
          </div>
          <p class="font-body text-text-dark/80 text-sm leading-[1.9] max-w-md mx-auto mb-8">
            Sua confirmação foi enviada via WhatsApp. Agradecemos por fazer parte deste momento especial!
          </p>
          <button
            @click="resetForm"
            class="inline-flex items-center gap-2 text-sage-dark hover:text-gold transition-colors font-heading text-xs uppercase tracking-[0.18em]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
            Fazer nova confirmação
          </button>
        </div>

        <!-- Form -->
        <form v-else @submit.prevent="submitForm">
          <!-- Form Header -->
          <div class="text-center mb-10">
            <div class="detail-icon-wrap mx-auto mb-4">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h2 class="font-script text-3xl md:text-4xl text-sage-dark mb-3">Seus Dados</h2>
            <div class="flex items-center gap-3 justify-center">
              <div class="h-px w-8 bg-gold/40"></div>
              <svg viewBox="0 0 20 20" class="w-4 text-sage/25">
                <path d="M10,2 Q14,10 10,18" stroke="currentColor" fill="none" stroke-width="0.8"/>
                <ellipse cx="7" cy="7" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(-40 7 7)"/>
                <ellipse cx="13" cy="13" rx="4" ry="2" fill="currentColor" opacity="0.5" transform="rotate(40 13 13)"/>
              </svg>
              <div class="h-px w-8 bg-gold/40"></div>
            </div>
          </div>

          <!-- Nome -->
          <div class="mb-6">
            <label class="block font-heading text-xs uppercase tracking-[0.18em] text-sage-dark mb-2.5">
              Nome Completo <span class="text-gold">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              required
              class="confirm-input"
              placeholder="Seu nome"
            >
          </div>

          <!-- RG -->
          <div class="mb-6">
            <label class="block font-heading text-xs uppercase tracking-[0.18em] text-sage-dark mb-2.5">
              RG <span class="text-gold">*</span>
            </label>
            <input
              v-model="form.rg"
              type="text"
              required
              class="confirm-input"
              placeholder="00.000.000-0"
            >
          </div>

          <!-- Divider -->
          <div class="flex items-center gap-4 my-9">
            <div class="flex-1 h-px bg-gold/15"></div>
            <svg viewBox="0 0 30 12" class="w-5 text-sage/20">
              <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
              <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
            </svg>
            <div class="flex-1 h-px bg-gold/15"></div>
          </div>

          <!-- Veículo -->
          <p class="font-body text-text-dark/60 text-xs text-center mb-6">
            Se for de carro, preencha os dados abaixo para o controle de acesso.
          </p>

          <div class="grid sm:grid-cols-2 gap-5 mb-9">
            <div>
              <label class="block font-heading text-xs uppercase tracking-[0.18em] text-sage-dark mb-2.5">
                Modelo do Carro
              </label>
              <input
                v-model="form.carModel"
                type="text"
                class="confirm-input"
                placeholder="Ex: Civic, Onix, HB20..."
              >
            </div>
            <div>
              <label class="block font-heading text-xs uppercase tracking-[0.18em] text-sage-dark mb-2.5">
                Placa do Carro
              </label>
              <input
                v-model="form.carPlate"
                type="text"
                class="confirm-input"
                placeholder="ABC-1234"
              >
            </div>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="!isFormValid || isSubmitting"
            class="w-full bg-sage-dark text-cream py-4 rounded-sm font-heading uppercase tracking-[0.2em] text-xs hover:bg-sage transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 hover:shadow-lg hover:shadow-sage/10"
          >
            <svg v-if="isSubmitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {{ isSubmitting ? 'Enviando...' : 'Confirmar via WhatsApp' }}
          </button>

          <p class="text-center mt-5 font-body text-xs text-sage/50">
            Ao confirmar, você será redirecionado para o WhatsApp
          </p>
        </form>
      </div>
    </section>

    <!-- ═══ Contact Alternative ═══ -->
    <section class="bg-cream py-14 md:py-16">
      <div class="section-container max-w-3xl text-center">
        <div class="detail-icon-wrap mx-auto mb-4">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
          </svg>
        </div>
        <p class="font-body text-text-dark/70 text-sm mb-3">Prefere confirmar por telefone?</p>
        <a href="tel:+5541991119766" class="font-heading text-sage-dark hover:text-gold transition-colors text-lg tracking-wider">
          (41) 99111-9766
        </a>
      </div>
    </section>

    <!-- ═══ Closing Banner ═══ -->
    <section class="closing-banner relative flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&h=600&fit=crop"
        alt="Celebração"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-sage-dark/55"></div>
      <div class="relative z-10 text-center section-container py-20 md:py-24">
        <p class="font-heading text-xs uppercase tracking-[0.35em] text-cream/60 mb-5">28 de Fevereiro de 2026</p>
        <h2 class="font-script text-4xl sm:text-5xl md:text-6xl text-white mb-6 leading-tight drop-shadow-sm">
          Contamos com você!
        </h2>
        <div class="flex items-center justify-center gap-3">
          <div class="h-px w-12 bg-white/25"></div>
          <svg viewBox="0 0 30 12" class="w-5 text-white/30">
            <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
            <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
          </svg>
          <div class="h-px w-12 bg-white/25"></div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* ─── Hero Banner ─── */
.confirm-hero {
  height: 50vh;
  min-height: 22rem;
  max-height: 28rem;
}

/* ─── Icon wrap (same as DetailsView) ─── */
.detail-icon-wrap {
  width: 2.75rem;
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-sage);
  opacity: 0.7;
}

/* ─── Form Inputs ─── */
.confirm-input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid color-mix(in srgb, var(--color-sage-light) 25%, transparent);
  border-radius: 2px;
  background: var(--color-cream);
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--color-text-dark);
  transition: border-color 0.3s ease;
}

.confirm-input::placeholder {
  color: color-mix(in srgb, var(--color-sage-light) 50%, transparent);
}

.confirm-input:focus {
  outline: none;
  border-color: var(--color-sage-dark);
}

/* ─── Closing Banner ─── */
.closing-banner {
  min-height: 18rem;
}
</style>
