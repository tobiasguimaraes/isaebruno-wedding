<script setup>
import { ref, computed } from 'vue'
import QRCode from 'qrcode'

const currentPage = ref(1)
const perPage = 8
const chavePix = ref('')
const qrCodeUrl = ref('')

const gifts = ref([
  { id: 1, name: 'Lembrancinha de Buenos Aires', price: 'R$ 80,00', valor: 80, image: '🎁' },
  { id: 2, name: 'Comer empanadas Argentinas', price: 'R$ 90,00', valor: 90, image: '🥟' },
  { id: 3, name: 'Chocolate quente em dia de frio', price: 'R$ 100,00', valor: 100, image: '☕' },
  { id: 4, name: 'Doces argentinos (alfajor + dulce de leche)', price: 'R$ 110,00', valor: 110, image: '🍬' },
  { id: 5, name: 'Sorvete artesanal argentino', price: 'R$ 120,00', valor: 120, image: '🍦' },
  { id: 6, name: 'Cachecol, gorro ou luvas de inverno', price: 'R$ 125,00', valor: 125, image: '🧣' },
  { id: 7, name: 'Tábua de frios para curtir um momento à dois', price: 'R$ 130,00', valor: 130, image: '🧀' },
  { id: 8, name: 'Café histórico em San Telmo', price: 'R$ 140,00', valor: 140, image: '🏛️' },
  { id: 9, name: 'Um delicioso café da manhã', price: 'R$ 150,00', valor: 150, image: '🥐' },
  { id: 10, name: 'Tábua de frios para curtir um momento à dois', price: 'R$ 160,00', valor: 160, image: '🍷' },
  { id: 11, name: 'Chocolate artesanal de Bariloche', price: 'R$ 170,00', valor: 170, image: '🍫' },
  { id: 12, name: 'Uma garrafa de vinho para brindar a lua de mel', price: 'R$ 175,00', valor: 175, image: '🍾' },
  { id: 13, name: 'Almoço especial em Buenos Aires', price: 'R$ 180,00', valor: 180, image: '🍽️' },
  { id: 14, name: 'Uber/táxi para explorar a cidade sem pressa', price: 'R$ 190,00', valor: 190, image: '🚕' },
  { id: 15, name: 'Passeio pelo Caminito (La Boca)', price: 'R$ 200,00', valor: 200, image: '🎨' },
  { id: 16, name: 'Passeio pelas chocolaterias do centro', price: 'R$ 210,00', valor: 210, image: '🏪' },
  { id: 17, name: 'Experiência na Cervejaria Patagônia', price: 'R$ 220,00', valor: 220, image: '🍺' },
  { id: 18, name: 'Espumante argentino para brindar a lua de mel', price: 'R$ 230,00', valor: 230, image: '🥂' },
  { id: 19, name: 'Chocolate + vinho após um dia frio', price: 'R$ 240,00', valor: 240, image: '🫕' },
  { id: 20, name: 'Foto com o Messi', price: 'R$ 250,00', valor: 250, image: '⚽' },
  { id: 21, name: 'Passeio de teleférico', price: 'R$ 260,00', valor: 260, image: '🚡' },
  { id: 22, name: 'Visita aos estádios em Buenos Aires', price: 'R$ 270,00', valor: 270, image: '🏟️' },
  { id: 23, name: 'Almoço especial em Buenos Aires', price: 'R$ 280,00', valor: 280, image: '🥘' },
  { id: 24, name: 'Piquenique com vista para as montanhas', price: 'R$ 300,00', valor: 300, image: '🧺' },
  { id: 25, name: 'Aula de dança de tango', price: 'R$ 320,00', valor: 320, image: '💃' },
  { id: 26, name: 'Passeio charmoso no vilarejo da Colônia Suíça', price: 'R$ 340,00', valor: 340, image: '🏡' },
  { id: 27, name: 'Parada especial no Mirante do Lago Gutiérrez', price: 'R$ 350,00', valor: 350, image: '🏞️' },
  { id: 28, name: 'Almoço com vista para os lagos', price: 'R$ 360,00', valor: 360, image: '🌊' },
  { id: 29, name: 'Visita ao Cerro Catedral', price: 'R$ 380,00', valor: 380, image: '🏔️' },
  { id: 30, name: 'Passeio com vista panorâmica no Cerro Otto', price: 'R$ 400,00', valor: 400, image: '🚠' },
  { id: 31, name: 'Jantar em restaurante tradicional porteño', price: 'R$ 420,00', valor: 420, image: '🥩' },
  { id: 32, name: 'Subida ao Cerro Campanário', price: 'R$ 440,00', valor: 440, image: '⛰️' },
  { id: 33, name: 'Passeio na neve', price: 'R$ 450,00', valor: 450, image: '❄️' },
  { id: 34, name: 'Churrascaria na Argentina', price: 'R$ 460,00', valor: 460, image: '🔥' },
  { id: 35, name: 'Fondue para dois', price: 'R$ 480,00', valor: 480, image: '🫕' },
  { id: 36, name: 'Passeio no Circuito Chico', price: 'R$ 500,00', valor: 500, image: '🚗' },
  { id: 37, name: 'Jantar romântico à luz de velas', price: 'R$ 550,00', valor: 550, image: '🕯️' },
  { id: 38, name: 'Jaqueta para a neve', price: 'R$ 600,00', valor: 600, image: '🧥' },
  { id: 39, name: 'Jantar no Tango Porteño', price: 'R$ 650,00', valor: 650, image: '🎶' },
  { id: 40, name: 'Passeio de Ski', price: 'R$ 700,00', valor: 700, image: '⛷️' },
  { id: 41, name: 'Passeio de trenós em Piedras Blancas', price: 'R$ 750,00', valor: 750, image: '🛷' },
  { id: 42, name: 'Serviço para despachar a mala de viagem', price: 'R$ 800,00', valor: 800, image: '🧳' },
  { id: 43, name: 'Passeio noturno na neve', price: 'R$ 900,00', valor: 900, image: '🌙' },
  { id: 44, name: 'Ajuda com as passagens aéreas', price: 'R$ 1.000,00', valor: 1000, image: '✈️' },
])

const totalPages = computed(() => Math.ceil(gifts.value.length / perPage))

const paginatedGifts = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return gifts.value.slice(start, start + perPage)
})

const goToPage = (page) => {
  currentPage.value = page
  window.scrollTo({ top: document.getElementById('gift-grid').offsetTop - 100, behavior: 'smooth' })
}

const selectedGift = ref(null)
const showModal = ref(false)
const pixCopiado = ref(false)

const selectGift = async (gift) => {
  selectedGift.value = gift
  qrCodeUrl.value = ''
  chavePix.value = ''
  pixCopiado.value = false
  showModal.value = true
  await abrirPix(gift)
}

const closeModal = () => {
  showModal.value = false
  selectedGift.value = null
  qrCodeUrl.value = ''
  chavePix.value = ''
  pixCopiado.value = false
}

const copiarPix = async () => {
  try {
    await navigator.clipboard.writeText(chavePix.value)
    pixCopiado.value = true
    setTimeout(() => { pixCopiado.value = false }, 2500)
  } catch {
    // Fallback
    const input = document.createElement('textarea')
    input.value = chavePix.value
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    pixCopiado.value = true
    setTimeout(() => { pixCopiado.value = false }, 2500)
  }
}

const abrirPix = async (presente) => {
  const codigoPix = gerarPix(presente.valor)
  chavePix.value = codigoPix

  try {
    qrCodeUrl.value = await QRCode.toDataURL(codigoPix, {
      width: 300,
      margin: 2,
      color: {
        dark: '#4A6741',
        light: '#FFFFFF'
      }
    })
  } catch (error) {
    console.error('Erro ao gerar QR Code:', error)
  }
}

const gerarPix = (valor) => {

  // 000201
  // 26
  // 360014br.gov.bcb.pix0114+5541991119766
  // 520400005303986540580.005802BR5925ISABELA CAROLINA MACHADO 6008CURITIBA62580520SAN2026021815304391150300017br.gov.bcb.brcode01051.0.063047AE6
  const chave = '09294807916';
  const nome = 'ISABELA CAROLINA MACHADO';
  const cidade = 'CURITIBA';
  const valorFormatado = valor.toFixed(2);

  // Gera um ID de transação único de 10 caracteres
  const txid = Math.random().toString(36).substring(2, 12).toUpperCase();

  // Monta o campo 26 (Merchant Account Information)
  const campo26 = "0014BR.GOV.BCB.PIX01" + chave.length.toString().padStart(2, "0") + chave;

  // Monta o campo 62 (Additional Data Field Template)
  const campo62 = "05" + txid.length.toString().padStart(2, "0") + txid;

  // Monta o payload sem o CRC
  let payload =
    "000201" + // Payload Format Indicator
    "26360014br.gov.bcb.pix0114+5541991119766" + // + campo26.length.toString().padStart(2, "0") + campo26 + // Merchant Account Information
    "52040000" + // Merchant Category Code
    "5303986" + // Transaction Currency (986 = BRL)
    "54" + valorFormatado.length.toString().padStart(2, "0") + valorFormatado + // Transaction Amount
    "5802BR" + // Country Code
    "59" + nome.length.toString().padStart(2, "0") + nome + // Merchant Name
    "60" + cidade.length.toString().padStart(2, "0") + cidade + // Merchant City
    "62" + campo62.length.toString().padStart(2, "0") + campo62 + // Additional Data Field Template
    "6304"; // CRC16 placeholder

  // Calcula CRC16
  const crc16 = calcularCRC16(payload);

  return payload + crc16;
}

// Função para calcular CRC16 CCITT
const calcularCRC16 = (payload) => {
  let crc = 0xFFFF;

  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;

    for (let j = 0; j < 8; j++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc = crc << 1;
      }
    }
  }

  crc = crc & 0xFFFF;
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

</script>

<template>
  <div class="min-h-screen bg-cream pt-24 pb-16">
    <div class="section-container max-w-6xl">
      <!-- Header -->
      <div class="text-center mb-14">
        <p class="font-heading text-xs uppercase tracking-[0.35em] text-sage mb-4">Nossa</p>
        <h1 class="font-script text-5xl md:text-6xl text-sage-dark mb-5">Lista de Presentes</h1>
        <div class="flex items-center justify-center gap-3 mb-6">
          <div class="h-px w-10 bg-gold/40"></div>
          <svg viewBox="0 0 30 12" class="w-5 text-sage/30">
            <ellipse cx="10" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(-20 10 6)"/>
            <ellipse cx="20" cy="6" rx="7" ry="3.5" fill="currentColor" transform="rotate(20 20 6)" opacity="0.7"/>
          </svg>
          <div class="h-px w-10 bg-gold/40"></div>
        </div>
        <p class="font-body text-text-dark/80 text-sm leading-relaxed max-w-xl mx-auto">
          Sua presença é o nosso maior presente! Mas se desejar nos presentear,
          preparamos uma lista com carinho para nos ajudar na nossa lua de mel.
        </p>
      </div>

      <!-- PIX Option -->
      <div class="bg-cream-light border border-gold/15 p-8 rounded-lg mb-14 text-center max-w-xl mx-auto">
        <h3 class="font-heading text-lg text-sage-dark mb-3">Prefere contribuir via PIX?</h3>
        <p class="font-body text-text-dark/70 text-sm mb-4">
          Você pode contribuir com qualquer valor para nos ajudar na viagem.
        </p>
        <div class="bg-cream p-4 rounded-lg">
          <p class="font-body text-xs text-sage/70 mb-1.5 uppercase tracking-wider">Chave PIX (Telefone)</p>
          <p class="font-heading text-lg text-sage-dark">(41) 99111-9766</p>
        </div>
      </div>

      <!-- Gift Grid -->
      <div id="gift-grid" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="gift in paginatedGifts"
          :key="gift.id"
          @click="selectGift(gift)"
          class="gift-card bg-cream-light border border-gold/10 p-6 rounded-lg text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-gold/25 cursor-pointer"
        >
          <div class="text-4xl mb-3">{{ gift.image }}</div>
          <h3 class="font-heading text-base text-sage-dark mb-1.5 leading-snug">{{ gift.name }}</h3>
          <p class="font-heading text-gold text-sm mt-2">{{ gift.price }}</p>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-12">
        <button
          @click="goToPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="w-9 h-9 flex items-center justify-center rounded-sm border border-gold/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:border-sage hover:bg-sage-dark/5"
        >
          <svg class="w-4 h-4 text-sage-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          v-for="page in totalPages"
          :key="page"
          @click="goToPage(page)"
          class="w-9 h-9 flex items-center justify-center rounded-sm font-heading text-xs tracking-wider transition-all duration-300 border"
          :class="page === currentPage
            ? 'bg-sage-dark text-cream border-sage-dark'
            : 'border-gold/20 text-sage-dark hover:border-sage hover:bg-sage-dark/5'"
        >
          {{ page }}
        </button>

        <button
          @click="goToPage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="w-9 h-9 flex items-center justify-center rounded-sm border border-gold/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:border-sage hover:bg-sage-dark/5"
        >
          <svg class="w-4 h-4 text-sage-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <!-- Counter -->
      <p class="text-center mt-6 font-body text-xs text-sage/60">
        Mostrando {{ (currentPage - 1) * perPage + 1 }}–{{ Math.min(currentPage * perPage, gifts.length) }} de {{ gifts.length }} itens
      </p>

      <!-- Note -->
      <div class="text-center mt-10">
        <p class="font-body text-sm text-sage/70">
          * Esta é uma lista sugestiva. Fique à vontade para escolher o presente que desejar.
        </p>
      </div>
    </div>

    <!-- Modal PIX -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal"
    >
      <div class="bg-cream-light rounded-lg p-8 max-w-md w-full border border-gold/15">
        <div class="text-center">
          <div class="text-5xl mb-3">{{ selectedGift?.image }}</div>
          <h3 class="font-heading text-xl text-sage-dark mb-1">{{ selectedGift?.name }}</h3>
          <p class="font-heading text-lg text-gold mb-5">{{ selectedGift?.price }}</p>

          <!-- QR Code -->
          <div class="bg-white rounded-lg p-4 mb-4 inline-block">
            <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="QR Code PIX" class="w-48 h-48 mx-auto" />
            <div v-else class="w-48 h-48 flex items-center justify-center">
              <svg class="w-8 h-8 text-sage/40 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          </div>

          <p class="font-body text-xs text-text-dark/50 mb-4">
            Escaneie o QR Code ou copie o código PIX abaixo
          </p>

          <!-- Copiar código PIX -->
          <button
            v-if="chavePix"
            @click="copiarPix"
            class="w-full flex items-center justify-center gap-2 bg-sage-dark text-cream px-6 py-3 rounded-sm font-heading text-xs uppercase tracking-[0.18em] hover:bg-sage transition-all duration-300"
          >
            <svg v-if="!pixCopiado" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
            <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7"/>
            </svg>
            {{ pixCopiado ? 'Código copiado!' : 'Copiar código PIX' }}
          </button>

          <button
            @click="closeModal"
            class="block w-full mt-4 py-2 font-heading text-xs uppercase tracking-wider text-sage-dark hover:text-sage transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gift-card {
  animation: fadeUp 0.4s ease both;
}

.gift-card:nth-child(1) { animation-delay: 0s; }
.gift-card:nth-child(2) { animation-delay: 0.05s; }
.gift-card:nth-child(3) { animation-delay: 0.1s; }
.gift-card:nth-child(4) { animation-delay: 0.15s; }
.gift-card:nth-child(5) { animation-delay: 0.2s; }
.gift-card:nth-child(6) { animation-delay: 0.25s; }
.gift-card:nth-child(7) { animation-delay: 0.3s; }
.gift-card:nth-child(8) { animation-delay: 0.35s; }

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
