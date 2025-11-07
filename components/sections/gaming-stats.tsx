"use client"

import StatCard from "@/components/stat-card"
import { Gamepad2, Trophy } from "lucide-react"

export default function GamingStats() {
  const dota2Stats = {
    medal: "Ancient 5",
    medalColor: "from-red-500 to-orange-500",
    mmr: "5,420",
    winrate: "54.2%",
    gamesPlayed: 287,
    mainHero: "Anti-Mage",
  }

  const valorantStats = {
    rank: "Ascendant 2",
    rankColor: "from-yellow-400 to-yellow-600",
    rr: "67",
    winrate: "51.8%",
    matches: 156,
    mainAgent: "Jett",
  }

  return (
    <section id="stats" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Gaming Stats</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Mi progreso actual en los juegos competitivos más exigentes
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Dota 2 Stats */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
                <Gamepad2 size={20} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold">Dota 2</h3>
            </div>

            <div className={`bg-gradient-to-br ${dota2Stats.medalColor} p-8 rounded-2xl text-center space-y-2`}>
              <p className="text-white/80 text-sm font-semibold">MEDALLA ACTUAL</p>
              <p className="text-4xl font-bold text-white">{dota2Stats.medal}</p>
              <p className="text-white/90 font-semibold">{dota2Stats.mmr} MMR</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatCard label="Win Rate" value={dota2Stats.winrate} color="from-emerald-500 to-teal-500" />
              <StatCard label="Partidas" value={dota2Stats.gamesPlayed} color="from-blue-500 to-cyan-500" />
              <StatCard label="Hero Principal" value={dota2Stats.mainHero} color="from-purple-500 to-pink-500" isText />
              <StatCard label="Posición" value="Carry" color="from-amber-500 to-orange-500" isText />
            </div>
          </div>

          {/* Valorant Stats */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-red-600 flex items-center justify-center">
                <Trophy size={20} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold">Valorant</h3>
            </div>

            <div className={`bg-gradient-to-br ${valorantStats.rankColor} p-8 rounded-2xl text-center space-y-2`}>
              <p className="text-black/70 text-sm font-semibold">RANGO ACTUAL</p>
              <p className="text-4xl font-bold text-black">{valorantStats.rank}</p>
              <p className="text-black/80 font-semibold">{valorantStats.rr} RR</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatCard label="Win Rate" value={valorantStats.winrate} color="from-emerald-500 to-teal-500" />
              <StatCard label="Partidas" value={valorantStats.matches} color="from-blue-500 to-cyan-500" />
              <StatCard
                label="Agente Favorito"
                value={valorantStats.mainAgent}
                color="from-purple-500 to-pink-500"
                isText
              />
              <StatCard label="Rol" value="Duelist" color="from-amber-500 to-orange-500" isText />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
