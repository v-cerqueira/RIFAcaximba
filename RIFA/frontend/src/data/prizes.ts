import { Gift, Award, Zap } from 'lucide-react'

export interface Prize {
  position: string
  name: string
  description: string
  icon: any
  color: string
  value?: string
  image?: string
  isIllustrative?: boolean
}

export const RIFA_PRIZES: Prize[] = [
  {
    position: "1º Lugar",
    name: "Alexa",
    description: "Assistente virtual inteligente",
    icon: Gift,
    color: "from-yellow-400 to-yellow-600",
    value: "R$ 200,00",
    image: "https://m.media-amazon.com/images/I/8120tVg3AcL._AC_SX679_.jpg",
    isIllustrative: true
  },
  {
    position: "2º Lugar",
    name: "Kit Paraná Banco",
    description: "Cooller + Garrafa + Mochila",
    icon: Award,
    color: "from-gray-400 to-gray-600",
    value: "R$ 150,00",
    image: "/images/PB premio.jpg"
  },
  {
    position: "3º Lugar",
    name: "PIX R$ 50,00",
    description: "Transferência direta para sua conta",
    icon: Zap,
    color: "from-green-400 to-green-600",
    value: "R$ 50,00"
  },
  {
    position: "4º Lugar",
    name: "Chaleira",
    description: "Chaleira elétrica para sua casa",
    icon: Gift,
    color: "from-blue-400 to-blue-600",
    value: "R$ 80,00"
  },
  {
    position: "5º Lugar",
    name: "Aquecedor",
    description: "Aquecedor portátil",
    icon: Gift,
    color: "from-red-400 to-red-600",
    value: "R$ 60,00"
  },
  {
    position: "6º Lugar",
    name: "Kit Copo",
    description: "Conjunto de copos para sua casa",
    icon: Gift,
    color: "from-purple-400 to-purple-600",
    value: "R$ 40,00"
  }
]

export const getPrizeByPosition = (position: string): Prize | undefined => {
  return RIFA_PRIZES.find(prize => prize.position === position)
}

export const getTotalPrizeValue = (): number => {
  return RIFA_PRIZES.reduce((total, prize) => {
    if (prize.value && prize.value.includes('R$')) {
      const value = parseFloat(prize.value.replace('R$', '').replace(',', '.').trim())
      return total + value
    }
    return total
  }, 0)
}
