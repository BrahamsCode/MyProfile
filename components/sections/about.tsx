"use client"

import { Mail, Gamepad2, Code, Users } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-16 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Sobre Mí</h2>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Left side - Bio */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Soy Brahams, un streamer y gamer apasionado dedicado a los juegos competitivos. Mi viaje en el gaming
              comenzó hace más de 10 años, y desde entonces he dedicado mi tiempo a perfeccionar mis habilidades en
              títulos como Dota 2 y Valorant.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Además de streaming, soy desarrollador full-stack con interés en crear herramientas para la comunidad
              gaming. Creo que la tecnología y el gaming pueden converger para crear experiencias increíbles.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Cuando no estoy jugando o desarrollando, disfruto colaborando con otros streamers, participando en torneos
              y escribiendo sobre estrategia en gaming.
            </p>

            <button className="mt-6 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all">
              Contactarme
            </button>
          </div>

          {/* Right side - Highlights */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Gamepad2 className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Competitivo</h3>
                  <p className="text-sm text-muted-foreground">
                    Jugador de rango alto en Dota 2 y Valorant con experiencia en torneos
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
                  <Code className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Desarrollo</h3>
                  <p className="text-sm text-muted-foreground">
                    Full-stack developer con enfoque en herramientas gaming y web moderna
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                  <Users className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Comunidad</h3>
                  <p className="text-sm text-muted-foreground">
                    Creador de contenido activo con una comunidad en crecimiento
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Contacto</h3>
                  <p className="text-sm text-muted-foreground">brahams@example.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
