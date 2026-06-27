"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"

const wheelItems = [
  { icon: "1️⃣", label: "1 Punto", color: "bg-blue-500" },
  { icon: "2️⃣", label: "2 Puntos", color: "bg-purple-500" },
  { icon: "3️⃣", label: "3 Puntos", color: "bg-pink-500" },
  { icon: "5️⃣0️⃣", label: "50 Puntos", color: "bg-yellow-500" },
  { icon: "🍕", label: "Pizza Grande", color: "bg-orange-500" },
  { icon: "👨‍👩‍👧‍👦", label: "Pizza Familiar", color: "bg-green-500" },
  { icon: "🎁", label: "Regalo Sorpresa", color: "bg-red-500" },
  { icon: "📉", label: "-25%", color: "bg-gray-500" },
  { icon: "📈", label: "50%", color: "bg-teal-500" },
]

// Crear array con cada item repetido 3 veces
const wheelItemsRepeated = wheelItems.flatMap(item => [item, item, item])

interface SpinWheelContentProps {
  onBack: () => void
}

export function SpinWheelContent({ onBack }: SpinWheelContentProps) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [winner, setWinner] = useState<(typeof wheelItems)[0] | null>(null)

  const handleSpin = () => {
    if (isSpinning) return

    setIsSpinning(true)
    setWinner(null)

    const itemHeight = 64 // Altura de cada item en px
    const totalItems = wheelItemsRepeated.length
    const randomIndex = Math.floor(Math.random() * totalItems)
    
    // Calcular rotación: múltiples vueltas + posición final
    const spins = 12 // Muchas vueltas para efecto sorpresa
    const totalRotation = (spins * totalItems * itemHeight) + (randomIndex * itemHeight)

    setRotation(-totalRotation) // Negativo para mover hacia arriba

    setTimeout(() => {
      setWinner(wheelItemsRepeated[randomIndex])
      setIsSpinning(false)
    }, 4000) // 4 segundos de giro
  }

  return (
    <>
      <Button variant="outline" className="mb-6 w-full" onClick={onBack}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver
      </Button>

      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
            🎡 Rulita de la Suerte
          </CardTitle>
          <CardDescription className="mt-2 text-base">
            Gira la ruleta y gana increíbles premios. ¡Que comience la suerte!
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-8 pb-8">
          {/* Ruleta Container */}
          <div className="w-full max-w-sm">
            {/* Header - Premio Ganado */}
            <div className="text-center mb-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold">Premio Ganado</p>
              <div className="relative h-20 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl border-4 border-cyan-300 flex items-center justify-center font-bold text-white shadow-2xl shadow-cyan-500/60 overflow-hidden">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                <div className="text-6xl z-10 animate-bounce">
                  {winner ? winner.icon : "?"}
                </div>
              </div>
              {winner && (
                <p className="mt-2 text-sm font-bold text-primary animate-pulse">
                  ✨ {winner.label} ✨
                </p>
              )}
            </div>

            {/* Wheel Container with Arrows */}
            <div className="flex items-center justify-center gap-2">
              {/* Left Arrow */}
              <div className="flex flex-col">
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-yellow-400 border-b-[15px] border-b-transparent animate-pulse" />
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-yellow-500 border-b-[15px] border-b-transparent -mt-1 animate-pulse" />
              </div>

              {/* Ruleta Principal */}
              <div className="relative">
                {/* Marco exterior casino */}
                <div className="absolute -inset-3 bg-gradient-to-b from-yellow-400 via-yellow-500 to-orange-500 rounded-2xl animate-pulse opacity-50 blur-sm" />
                
                <div className="relative w-64 h-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 rounded-xl border-4 border-yellow-400 overflow-hidden shadow-2xl">
                  {/* Ventana de visualización */}
                  <div
                    className="w-full flex flex-col"
                    style={{
                      transform: `translateY(${rotation}px)`,
                      transitionDuration: isSpinning ? "4s" : "0s",
                      transitionTimingFunction: "cubic-bezier(0.17, 0.67, 0.35, 0.96)",
                    }}
                  >
                    {/* Repetir items para loop infinito */}
                    {[...wheelItemsRepeated, ...wheelItemsRepeated].map((item, idx) => (
                      <div
                        key={idx}
                        className={`w-full h-16 flex items-center justify-center text-5xl font-black border-b-2 border-slate-700/50 ${item.color} relative group`}
                      >
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/20 transition-all" />
                        <span className="relative z-10 drop-shadow-lg">{item.icon}</span>
                      </div>
                    ))}
                  </div>

                  {/* Selector central - línea de victoria */}
                  <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 pointer-events-none z-20">
                    <div className="h-16 border-y-4 border-yellow-300 bg-yellow-400/10 backdrop-blur-sm" />
                    <div className="absolute inset-0 h-16 bg-gradient-to-r from-transparent via-yellow-300/50 to-transparent animate-pulse" />
                  </div>

                  {/* Gradientes top/bottom para fade */}
                  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-slate-900 to-transparent pointer-events-none z-10" />
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none z-10" />
                </div>
              </div>

              {/* Right Arrow */}
              <div className="flex flex-col">
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-yellow-400 border-b-[15px] border-b-transparent animate-pulse" />
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-yellow-500 border-b-[15px] border-b-transparent -mt-1 animate-pulse" />
              </div>
            </div>

            {/* Spin Button */}
            <Button
              onClick={handleSpin}
              disabled={isSpinning}
              size="lg"
              className="w-full mt-8 h-16 text-xl font-black bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSpinning ? (
                <>
                  <span className="animate-spin mr-2">🎰</span>
                  Girando...
                </>
              ) : (
                <>
                  🎰 ¡GIRAR AHORA!
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
