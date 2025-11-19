import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Music } from 'lucide-react'

export default function Home() {
  const formations = [
    {
      musicians: 4,
      image: "/elegant-string-quartet-musicians-performing-at-wed.jpg"
    },
    {
      musicians: 5,
      image: "/quintet-musicians-performing-classical-music-at-el.jpg"
    },
    {
      musicians: 6,
      image: "/sextet-orchestra-musicians-at-romantic-wedding-cer.jpg"
    },
    {
      musicians: 8,
      image: "/chamber-orchestra-eight-musicians-performing-at-lu.jpg"
    },
    {
      musicians: 15,
      image: "/medium-orchestra-fifteen-musicians-at-grand-weddin.jpg"
    },
    {
      musicians: 20,
      image: "/full-orchestra-twenty-musicians-performing-at-eleg.jpg"
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Music className="h-8 w-8 text-primary" />
            <span className="text-2xl font-serif font-semibold text-foreground">Musiccata</span>
          </div>
          <Button variant="default" size="lg">
            Entrar
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            Escolha a formação musical ideal para a sua cerimônia.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Formações musicais exclusivas para tornar o seu casamento ainda mais especial e memorável.
          </p>
        </div>
      </section>

      {/* Formations Grid */}
      <section className="py-16 flex-1">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((formation) => (
              <Card key={formation.musicians} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-[3/2] overflow-hidden bg-muted">
                  <img
                    src={formation.image || "/placeholder.svg"}
                    alt={`Formação com ${formation.musicians} músicos`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-serif font-semibold text-foreground">
                    {formation.musicians} Músicos
                  </h3>
                  <p className="text-muted-foreground">
                    Formação elegante com {formation.musicians} instrumentistas profissionais para a sua cerimônia.
                  </p>
                  <Button className="w-full" size="lg">
                    Ver vídeos
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Musiccata © 2025
          </p>
        </div>
      </footer>
    </div>
  )
}
