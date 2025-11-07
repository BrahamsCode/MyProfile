"use client"

import { Play, Radio } from "lucide-react"

export default function LiveStream() {
  return (
    <section id="live" className="py-16 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
          <span className="text-sm font-semibold text-destructive">EN VIVO AHORA</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="bg-gradient-to-r from-destructive to-primary bg-clip-text text-transparent">
            TikTok Live
          </span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* Main stream embed */}
          <div className="lg:col-span-2">
            <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-secondary/20 rounded-xl border-2 border-primary/30 flex items-center justify-center group cursor-pointer overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="relative flex flex-col items-center justify-center gap-4 z-10">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={32} className="fill-primary-foreground text-primary-foreground" />
                </div>
                <p className="text-center text-muted-foreground">Haz clic para ver el stream en vivo</p>
              </div>
              <img
                src="/image.png"
                alt="Live stream"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
            </div>
          </div>

          {/* Stream info sidebar */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">VIENDO AHORA</p>
                <p className="text-2xl font-bold text-primary">1,234</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">JUEGO ACTUAL</p>
                <p className="text-lg font-semibold">Dota 2</p>
                <p className="text-sm text-muted-foreground">Ranked Matchmaking</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">DURACIÓN</p>
                <p className="text-lg font-semibold">2h 34m</p>
              </div>
            </div>

            <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
              <Radio size={18} />
              Ir a TikTok
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
