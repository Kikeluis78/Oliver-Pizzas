"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useRequireAddress } from "@/hooks/use-require-address"
import Image from "next/image"
import Swal from "sweetalert2"
import { paquetes } from "@/config/menu.config"
import { PromoMesModal } from "@/components/promo-mes-modal"
import { pizzeriaConfig } from "@/config/pizzeria.config"
import { useEffect, useState } from "react"

export default function PaquetesPage() {
  const { addItem } = useCart()
  const { requireAddress } = useRequireAddress()
  const [isPromoOpen, setIsPromoOpen] = useState(false)
  const [promoActiva, setPromoActiva] = useState<typeof pizzeriaConfig.promoMes.promos[0] | null>(null)

  useEffect(() => {
    const { enabled, promos } = pizzeriaConfig.promoMes
    if (!enabled) return
    const now = new Date()
    const mmdd = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
    const activa = promos.find(p => mmdd >= p.fechaInicio && mmdd <= p.fechaFin) ?? null
    if (!activa) return
    const hiddenDate = localStorage.getItem("promoMesHiddenDate")
    if (hiddenDate === now.toISOString().slice(0, 10)) return
    setPromoActiva(activa)
    setIsPromoOpen(true)
  }, [])

  const handleAddToCart = (pkg: (typeof paquetes)[0]) => {
    // Validar que el usuario tenga dirección antes de agregar al carrito
    if (!requireAddress()) {
      return
    }

    addItem({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      image: pkg.image,
      description: pkg.description,
    })

    Swal.fire({
      icon: "success",
      title: "Agregado al carrito",
      text: `${pkg.name} ha sido agregado al carrito`,
      timer: 2000,
      showConfirmButton: false,
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background via-background to-accent/5">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
            🎁 Paquetes Especiales
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            Disfruta de nuestros paquetes especiales con las mejores combinaciones
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paquetes.map((pkg) => (
            <Card key={pkg.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-accent bg-gradient-to-br from-card to-accent/5">
              <div className="relative aspect-video">
                <Image src={pkg.image || "/placeholder.svg"} alt={pkg.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-extrabold">{pkg.name}</CardTitle>
                <CardDescription className="font-medium">{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">${pkg.price}</span>
                  <Button onClick={() => handleAddToCart(pkg)} className="gap-2 gradient-accent shadow-md hover:shadow-glow hover:scale-105 transition-all duration-300 font-bold">
                    <ShoppingCart className="h-4 w-4" />
                    Agregar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />

      <PromoMesModal isOpen={isPromoOpen} onClose={() => setIsPromoOpen(false)} promo={promoActiva} />
    </div>
  )
}
