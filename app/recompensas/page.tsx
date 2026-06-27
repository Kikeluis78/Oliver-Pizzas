"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { useEffect, useState } from "react"
import { RewardsSocialContent } from "@/components/rewards-social-content"
import { DailyTasksContent } from "@/components/daily-tasks-content"
import { SpinWheelContent } from "@/components/spin-wheel-content"

interface RewardsData {
  points: number
  completedOnce: string[]
  dailyTasks: {
    [key: string]: string
  }
}

export default function RecompensasPage() {
  const [mounted, setMounted] = useState(false)
  const [view, setView] = useState<"menu" | "social" | "daily" | "wheel" | "game">("menu")
  const [rewards, setRewards] = useState<RewardsData>({
    points: 0,
    completedOnce: [],
    dailyTasks: {},
  })

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("rewardsData")
    if (saved) {
      setRewards(JSON.parse(saved))
    }
  }, [])

  const saveRewards = (newRewards: RewardsData) => {
    setRewards(newRewards)
    localStorage.setItem("rewardsData", JSON.stringify(newRewards))
  }

  const handleTaskComplete = (platform: string, points: number, type: "social" | "daily") => {
    if (type === "social") {
      const newRewards = {
        ...rewards,
        points: rewards.points + points,
        completedOnce: [...rewards.completedOnce, platform],
      }
      saveRewards(newRewards)
    } else if (type === "daily") {
      const today = new Date().toDateString()
      const taskKey = `like-${platform}`
      const newRewards = {
        ...rewards,
        points: rewards.points + points,
        dailyTasks: {
          ...rewards.dailyTasks,
          [taskKey]: today,
        },
      }
      saveRewards(newRewards)
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-0">
        {/* Gaming Header - Puntos */}
        <div className="bg-gradient-to-r from-primary via-accent to-secondary border-b-4 border-primary/50 shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Puntos Acumulados */}
              <div className="bg-black/20 backdrop-blur border-2 border-primary/50 rounded-lg p-4 hover:border-primary/100 transition-all hover:shadow-glow">
                <p className="text-xs uppercase tracking-widest text-white/90 mb-1 font-bold">Puntos Acumulados</p>
                <div className="text-3xl font-black text-white drop-shadow-lg">{rewards.points}</div>
                <p className="text-xs text-white/70 mt-1">Total del cuenta</p>
              </div>

              {/* Nivel */}
              <div className="bg-black/20 backdrop-blur border-2 border-secondary/50 rounded-lg p-4 hover:border-secondary/100 transition-all hover:shadow-glow">
                <p className="text-xs uppercase tracking-widest text-white/90 mb-1 font-bold">Nivel</p>
                <div className="text-2xl font-black text-white drop-shadow-lg">
                  {rewards.points < 500 ? "🥉 BRONCE" : rewards.points < 1500 ? "🥈 PLATA" : "🥇 ORO"}
                </div>
                <p className="text-xs text-white/70 mt-1">
                  {rewards.points < 500 ? "0-499" : rewards.points < 1500 ? "500-1499" : "1500+"}
                </p>
              </div>

              {/* Tareas Completadas Hoy */}
              <div className="bg-black/20 backdrop-blur border-2 border-accent/50 rounded-lg p-4 hover:border-accent/100 transition-all hover:shadow-glow">
                <p className="text-xs uppercase tracking-widest text-white/90 mb-1 font-bold">Tareas Hoy</p>
                <div className="text-3xl font-black text-white drop-shadow-lg">
                  {Object.values(rewards.dailyTasks).filter(d => d === new Date().toDateString()).length}/4
                </div>
                <p className="text-xs text-white/70 mt-1">Completa todas</p>
              </div>

              {/* Racha */}
              <div className="bg-black/20 backdrop-blur border-2 border-primary/50 rounded-lg p-4 hover:border-primary/100 transition-all hover:shadow-glow">
                <p className="text-xs uppercase tracking-widest text-white/90 mb-1 font-bold">🔥 Racha</p>
                <div className="text-3xl font-black text-white drop-shadow-lg">+10</div>
                <p className="text-xs text-white/70 mt-1">Bonus multiplicador</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl pt-8">
          {view === "menu" ? (
            <div className="grid gap-6 md:grid-cols-2">
              {/* Tarjeta Tareas Diarias */}
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-accent/60 bg-gradient-to-br from-card via-accent/5 to-secondary/5 hover:border-accent/100 hover:shadow-glow group"
                onClick={() => setView("daily")}
              >
                <CardHeader className="bg-gradient-to-r from-accent/10 to-secondary/10">
                  <CardTitle className="text-2xl font-extrabold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent group-hover:from-accent/80 group-hover:to-secondary/80 transition-all">
                    ⭐ Tareas Diarias
                  </CardTitle>
                  <CardDescription>Dale like y gana 100 puntos cada día</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-accent mb-2">+400</div>
                  <p className="text-sm text-muted-foreground">Máximo diario por tareas</p>
                </CardContent>
              </Card>

              {/* Tarjeta Redes Sociales */}
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-primary/60 bg-gradient-to-br from-card via-primary/5 to-accent/5 hover:border-primary/100 hover:shadow-glow group"
                onClick={() => setView("social")}
              >
                <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                  <CardTitle className="text-2xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:from-primary/80 group-hover:to-accent/80 transition-all">
                    👥 Redes Sociales
                  </CardTitle>
                  <CardDescription>Sigue y gana 500 puntos (una sola vez)</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary mb-2">+2000</div>
                  <p className="text-sm text-muted-foreground">Máximo por todas las redes</p>
                </CardContent>
              </Card>

              {/* Tarjeta Rulita de la Suerte */}
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-secondary/60 bg-gradient-to-br from-card via-secondary/5 to-accent/5 hover:border-secondary/100 hover:shadow-glow group"
                onClick={() => setView("wheel")}
              >
                <CardHeader className="bg-gradient-to-r from-secondary/10 to-accent/10">
                  <CardTitle className="text-2xl font-extrabold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent group-hover:from-secondary/80 group-hover:to-accent/80 transition-all">
                    🎡 Rulita de la Suerte
                  </CardTitle>
                  <CardDescription>Gira y gana hasta 500 puntos</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-secondary mb-2">🎰</div>
                  <p className="text-sm text-muted-foreground">Una vez por día</p>
                </CardContent>
              </Card>

              {/* Tarjeta Game */}
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-primary/60 bg-gradient-to-br from-card via-primary/5 to-secondary/5 hover:border-primary/100 hover:shadow-glow group"
                onClick={() => setView("game")}
              >
                <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                  <CardTitle className="text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:from-primary/80 group-hover:to-secondary/80 transition-all">
                    🎮 Game
                  </CardTitle>
                  <CardDescription>Juega y gana puntos</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary mb-2">🕹️</div>
                  <p className="text-sm text-muted-foreground">Diviértete ganando</p>
                </CardContent>
              </Card>
            </div>
          ) : view === "social" ? (
            <RewardsSocialContent 
              completedOnce={rewards.completedOnce}
              onBack={() => setView("menu")}
              onTaskComplete={(platform, points) => handleTaskComplete(platform, points, "social")}
            />
          ) : view === "daily" ? (
            <DailyTasksContent 
              dailyTasks={rewards.dailyTasks}
              onBack={() => setView("menu")}
              onTaskComplete={(platform, points) => handleTaskComplete(platform, points, "daily")}
            />
          ) : view === "wheel" ? (
            <SpinWheelContent onBack={() => setView("menu")} />
          ) : (
            <div className="flex flex-col items-center gap-6">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setView("menu")}
              >
                ← Volver
              </Button>
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-center justify-center">
                    <span className="text-4xl">🎮</span>
                    Mini Game
                  </CardTitle>
                  <CardDescription className="text-center">Juega y gana puntos</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6">
                  <div className="text-6xl">🕹️</div>
                  <Button size="lg" className="w-full">
                    Jugar (próximamente)
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">Juego simple de agilidad</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
