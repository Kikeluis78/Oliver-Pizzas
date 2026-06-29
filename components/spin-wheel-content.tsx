"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Swal from "sweetalert2"
import { SlotMachine } from "@/components/slot-machine"
import { 
  Prize, 
  canSpin, 
  saveSpin, 
  saveLastWin, 
  getLastWin, 
  getRemainingTime, 
  formatTime,
  addPointsToUser 
} from "@/lib/spin-utils"

interface SpinWheelContentProps {
  onBack: () => void
}

export function SpinWheelContent({ onBack }: SpinWheelContentProps) {
  const [canSpinNow, setCanSpinNow] = useState(true)
  const [remainingTime, setRemainingTime] = useState(0)
  const [lastWin, setLastWin] = useState<Prize | null>(null)

  // Verificar estado inicial
  useEffect(() => {
    const checkSpinStatus = () => {
      setCanSpinNow(canSpin())
      setRemainingTime(getRemainingTime())
      setLastWin(getLastWin())
    }

    checkSpinStatus()

    // Actualizar contador cada segundo
    const interval = setInterval(() => {
      const remaining = getRemainingTime()
      setRemainingTime(remaining)
      
      if (remaining === 0 && !canSpinNow) {
        setCanSpinNow(true)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [canSpinNow])

  // Manejar victoria
  const handleWin = (prize: Prize) => {
    // Guardar el giro
    saveSpin()
    saveLastWin(prize)
    setLastWin(prize)
    setCanSpinNow(false)
    setRemainingTime(getRemainingTime())

    // Sumar puntos si corresponde
    if (prize.type === "points") {
      addPointsToUser(prize.value as number)
    }

    // Mostrar animación para premios grandes
    if (prize.type === "pizza" || prize.type === "gift" || (prize.type === "points" && typeof prize.value === "number" && prize.value >= 50)) {
      Swal.fire({
        title: "¡FELICIDADES! 🎉",
        html: `
          <div class="text-5xl mb-4">${prize.icon}</div>
          <p class="text-2xl font-bold">${prize.label}</p>
          ${prize.type === "points" ? '<p class="text-sm text-gray-500 mt-2">Sumado a tus puntos</p>' : ""}
        `,
        icon: "success",
        confirmButtonText: "¡Genial!",
        customClass: {
          popup: "animate-bounce"
        }
      })
    }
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
            🎰 Tragamonedas de la Suerte
          </CardTitle>
          <CardDescription className="mt-2 text-base">
            {canSpinNow 
              ? "¡Gira y gana increíbles premios!" 
              : `Próximo giro disponible en: ${formatTime(remainingTime)}`}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-6 pb-8">
          {/* Último premio ganado */}
          {lastWin && (
            <div className="text-center mb-4">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold">
                Último Premio
              </p>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-lg border border-cyan-300/30">
                <span className="text-4xl">{lastWin.icon}</span>
                <span className="font-bold text-lg">{lastWin.label}</span>
              </div>
            </div>
          )}

          {/* Tragamonedas */}
          <SlotMachine 
            onWin={handleWin} 
            disabled={!canSpinNow}
          />

          {/* Información de probabilidades */}
          <div className="w-full max-w-sm mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold text-center">
              Probabilidades
            </p>
            <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
              <div>1 Punto: 40%</div>
              <div>2 Puntos: 25%</div>
              <div>3 Puntos: 15%</div>
              <div>50 Puntos: 8%</div>
              <div>Pizza: 6%</div>
              <div>Descuentos: 5%</div>
              <div>Regalo: 1%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
