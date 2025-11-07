"use client"

import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section id="hero" className="min-h-[90vh] gradient-gaming flex items-center justify-center px-4">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl opacity-20 blur-3xl animate-pulse" />
              <img
                src="/yo.png"
                alt="Brahams"
                className="relative w-full h-full object-cover rounded-2xl border-2 border-primary/30 shadow-2xl"
              />
            </div>
          </div>

          {/* Right: Hero Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
                <span className="text-sm font-semibold text-secondary">STREAMER | GAMER</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Hey, I&apos;m{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Brahams
                </span>
              </h1>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Streamer apasionado por los juegos competitivos. Especializado en Dota 2 y Valorant. Compartiendo mi viaje
              en el gaming, clips épicos y momentos increíbles en vivo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all hover:gap-2 inline-flex items-center justify-center group">
                Ver Stream en Vivo
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-3 border border-secondary text-secondary hover:bg-secondary/10 rounded-lg font-semibold transition-all">
                Descargar CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
