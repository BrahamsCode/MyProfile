"use client"
import Link from "next/link"

export default function SocialLinks() {
  const socials = [
    {
      name: "TikTok",
      url: "https://tiktok.com",
      icon: "🎵",
      color: "from-black to-zinc-800",
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: "📸",
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: "👥",
      color: "from-blue-600 to-blue-800",
    },
    {
      name: "YouTube",
      url: "https://youtube.com",
      icon: "▶️",
      color: "from-red-600 to-red-800",
    },
    {
      name: "Twitch",
      url: "https://twitch.tv",
      icon: "🎮",
      color: "from-purple-700 to-purple-900",
    },
    {
      name: "Discord",
      url: "https://discord.com",
      icon: "💬",
      color: "from-indigo-600 to-indigo-800",
    },
  ]

  return (
    <section id="socials" className="py-16 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Sígueme en Redes</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {socials.map((social) => (
            <Link key={social.name} href={social.url} target="_blank" className="group relative">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${social.color} rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-300`}
              />
              <div className="relative bg-card hover:bg-card/80 border border-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 transition-all hover:scale-105">
                <span className="text-3xl">{social.icon}</span>
                <span className="text-sm font-semibold text-center">{social.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
