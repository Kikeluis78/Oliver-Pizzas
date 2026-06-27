"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ComplementoCard } from "@/components/complemento-card"
import { complementos } from "@/config/menu.config"
import { pizzeriaConfig } from "@/config/pizzeria.config"

export default function ComplementosPage() {
  const { features } = pizzeriaConfig
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/5">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent drop-shadow-lg">
              🥤 Complementos
            </h1>
            <p className="text-lg text-muted-foreground font-medium">Acompaña tu pedido con bebidas y spaguetti</p>
          </div>

          <div className="space-y-8">
            {features.bebidas && (
            <section>
              <h2 className="text-3xl font-extrabold mb-4 text-primary">Bebidas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {complementos.bebidas.map((item) => (
                  <ComplementoCard key={item.id} complemento={item} />
                ))}
              </div>
            </section>
            )}

            {features.spaguetti && (
            <section>
              <h2 className="text-3xl font-extrabold mb-4 text-secondary">Spaguetti</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {complementos.spaguetti.map((item) => (
                  <ComplementoCard key={item.id} complemento={item} />
                ))}
              </div>
            </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
