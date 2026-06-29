// =============================================
// SPIN UTILS
// Motor de la ruleta profesional
// =============================================

export interface Prize {
  id: number
  icon: string
  label: string
  color: string
  weight: number
  type: "points" | "pizza" | "gift" | "discount"
  value: number | string
}

// =========================================
// CONFIGURACIÓN DE TIEMPO
// =========================================

// Desarrollo: 4 minutos
export const SPIN_COOLDOWN = 4 * 60 * 1000

// Producción: 24 horas
// export const SPIN_COOLDOWN = 24 * 60 * 60 * 1000

// =========================================
// PREMIOS CON PROBABILIDADES
// =========================================

export const prizes: Prize[] = [
  {
    id: 1,
    icon: "1️⃣",
    label: "1 Punto",
    color: "bg-blue-500",
    weight: 40,
    type: "points",
    value: 1,
  },
  {
    id: 2,
    icon: "2️⃣",
    label: "2 Puntos",
    color: "bg-purple-500",
    weight: 25,
    type: "points",
    value: 2,
  },
  {
    id: 3,
    icon: "3️⃣",
    label: "3 Puntos",
    color: "bg-pink-500",
    weight: 15,
    type: "points",
    value: 3,
  },
  {
    id: 4,
    icon: "5️⃣0️⃣",
    label: "50 Puntos",
    color: "bg-yellow-500",
    weight: 8,
    type: "points",
    value: 50,
  },
  {
    id: 5,
    icon: "🍕",
    label: "Pizza Grande",
    color: "bg-orange-500",
    weight: 4,
    type: "pizza",
    value: "grande",
  },
  {
    id: 6,
    icon: "👨‍👩‍👧‍👦",
    label: "Pizza Familiar",
    color: "bg-green-500",
    weight: 2,
    type: "pizza",
    value: "familiar",
  },
  {
    id: 7,
    icon: "🎁",
    label: "Regalo Sorpresa",
    color: "bg-red-500",
    weight: 1,
    type: "gift",
    value: "sorpresa",
  },
  {
    id: 8,
    icon: "📉",
    label: "-25%",
    color: "bg-gray-500",
    weight: 3,
    type: "discount",
    value: 25,
  },
  {
    id: 9,
    icon: "📈",
    label: "50%",
    color: "bg-teal-500",
    weight: 2,
    type: "discount",
    value: 50,
  },
]

// =========================================
// PROBABILIDADES (para referencia)
// =========================================
// 1 Punto:         40%
// 2 Puntos:        25%
// 3 Puntos:        15%
// 50 Puntos:        8%
// Pizza Grande:     4%
// -25%:             3%
// Pizza Familiar:   2%
// 50%:              2%
// Regalo Sorpresa:  1%

// =========================================
// PREMIO ALEATORIO USANDO PESOS
// =========================================

export function getRandomPrize(): Prize {
  const totalWeight = prizes.reduce((sum, item) => sum + item.weight, 0)
  let random = Math.random() * totalWeight

  for (const item of prizes) {
    random -= item.weight
    if (random <= 0) {
      return item
    }
  }

  return prizes[0]
}

// =========================================
// CONSTRUIR SECUENCIA DE GIRO
// =========================================

export function buildSpinSequence(winner: Prize, turns: number = 60): Prize[] {
  const sequence: Prize[] = []

  for (let i = 0; i < turns; i++) {
    const random = prizes[Math.floor(Math.random() * prizes.length)]
    sequence.push(random)
  }

  sequence.push(winner)

  return sequence
}

// =========================================
// LOCAL STORAGE
// =========================================

const STORAGE_KEY = "last_spin"
const LAST_WIN_KEY = "last_win"

export function saveSpin() {
  localStorage.setItem(STORAGE_KEY, Date.now().toString())
}

export function getLastSpin(): number | null {
  const value = localStorage.getItem(STORAGE_KEY)
  if (!value) return null
  return Number(value)
}

export function saveLastWin(prize: Prize) {
  localStorage.setItem(LAST_WIN_KEY, JSON.stringify(prize))
}

export function getLastWin(): Prize | null {
  const value = localStorage.getItem(LAST_WIN_KEY)
  if (!value) return null
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

// =========================================
// PUEDE GIRAR
// =========================================

export function canSpin(): boolean {
  const last = getLastSpin()
  if (last === null) return true
  return Date.now() - last >= SPIN_COOLDOWN
}

// =========================================
// TIEMPO RESTANTE
// =========================================

export function getRemainingTime(): number {
  const last = getLastSpin()
  if (last === null) return 0

  const remain = SPIN_COOLDOWN - (Date.now() - last)
  return Math.max(0, remain)
}

// =========================================
// FORMATO HH:MM:SS
// =========================================

export function formatTime(ms: number): string {
  const total = Math.floor(ms / 1000)
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60

  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}

// =========================================
// SUMAR PUNTOS AL USUARIO
// =========================================

export function addPointsToUser(points: number) {
  const currentRewards = JSON.parse(localStorage.getItem("rewardsData") || '{"points":0}')
  const newRewards = { ...currentRewards, points: currentRewards.points + points }
  localStorage.setItem("rewardsData", JSON.stringify(newRewards))
  return newRewards.points
}
