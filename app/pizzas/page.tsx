"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { especialidades2x1 } from "@/config/menu.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Pizza, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { PizzaSelectionModal } from "@/components/pizza-selection-modal"
import { PromoMesModal } from "@/components/promo-mes-modal"
import { pizzeriaConfig } from "@/config/pizzeria.config"

export default function PizzasPage() {
    const router = useRouter()
    const [selectedPizza, setSelectedPizza] = useState<(typeof especialidades2x1)[0] | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isPromoOpen, setIsPromoOpen] = useState(false)
    const [promoActiva, setPromoActiva] = useState<typeof pizzeriaConfig.promoMes.promos[0] | null>(null)
    const { features } = pizzeriaConfig

    useEffect(() => {
        const { enabled, promos } = pizzeriaConfig.promoMes
        if (!enabled) return

        const now = new Date()
        const mmdd = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
        const activa = promos.find(p => mmdd >= p.fechaInicio && mmdd <= p.fechaFin) ?? null
        if (!activa) return

        const hiddenDate = localStorage.getItem("promoMesHiddenDate")
        const today = now.toISOString().slice(0, 10)
        if (hiddenDate === today) return

        setPromoActiva(activa)
        setIsPromoOpen(true)
    }, [])

    const handlePizzaClick = (pizza: typeof especialidades2x1[0]) => {
        setSelectedPizza(pizza)
        setIsModalOpen(true)
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-linear-to-b from-background via-background to-primary/5">
                <div className="container mx-auto px-4 py-8">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-linear-to-r from-primary via-destructive to-secondary bg-clip-text text-transparent drop-shadow-lg">
                            Nuestras Especialidades
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground font-medium mb-6">
                            Elige tu favorita 🍕
                        </p>
                       
                    </div>

                    {/* Pizza Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                        {especialidades2x1.map((especialidad, index) => (
                            <Card
                                key={especialidad.name}
                                className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary animate-fadeIn bg-linear-to-br from-card to-primary/5"
                                style={{ animationDelay: `${index * 50}ms` }}
                                onClick={() => handlePizzaClick(especialidad)}
                            >
                                <CardHeader className="pb-2 pt-4 px-3">
                                    <CardTitle className="text-center  text-2xl font-extrabold text-green-600">
                                        {especialidad.name}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-2 pb-3 px-3">
                                    <Button size="sm" className="w-full text-xs h-8 font-bold gradient-primary shadow-md hover:shadow-glow hover:scale-105 transition-all duration-300">
                                        Ver Mas
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                   
                </div>
            </main>
            <Footer />
            
            <PizzaSelectionModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                pizza={selectedPizza}
                allEspecialidades={especialidades2x1.map(e => e.name)}
            />

            <PromoMesModal
                isOpen={isPromoOpen}
                onClose={() => setIsPromoOpen(false)}
                promo={promoActiva}
            />
        </>
    )
}
