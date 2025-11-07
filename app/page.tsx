import Hero from "@/components/sections/hero"
import SocialLinks from "@/components/sections/social-links"
import GamingStats from "@/components/sections/gaming-stats"
import LiveStream from "@/components/sections/live-stream"
import Projects from "@/components/sections/projects"
import About from "@/components/sections/about"
import Navigation from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="overflow-hidden">
        <Hero />
        <SocialLinks />
        <LiveStream />
        <GamingStats />
        <Projects />
        <About />
      </main>
    </div>
  )
}
