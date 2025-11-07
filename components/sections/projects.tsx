"use client"

import { Github, ExternalLink, Star } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Stream Dashboard",
      description: "Panel de control personalizado para visualizar stats en tiempo real durante transmisiones",
      tags: ["React", "Tailwind", "WebSocket"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 245,
    },
    {
      title: "Dota 2 API Wrapper",
      description: "Wrapper para la API de Dota 2 con caché inteligente y análisis de partidas",
      tags: ["Node.js", "TypeScript", "API"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 128,
    },
    {
      title: "Highlight Generator",
      description: "Herramienta automática para crear highlights de VODs basado en eventos importantes",
      tags: ["Python", "FFmpeg", "ML"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 89,
    },
    {
      title: "Gaming Stats Tracker",
      description: "App para trackear stats de Valorant y Dota 2 con análisis detallados",
      tags: ["Next.js", "MongoDB", "Charts"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 156,
    },
  ]

  return (
    <section id="projects" className="py-16 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Proyectos</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Herramientas y proyectos que he creado para la comunidad gaming
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-background border border-border hover:border-primary/50 rounded-xl p-6 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
            >
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />

              <div className="relative space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star size={16} className="fill-amber-400" />
                    <span className="text-xs font-semibold">{project.stars}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-muted hover:bg-muted/80 text-xs font-semibold rounded-full transition-colors text-muted-foreground hover:text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold hover:text-secondary transition-colors"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
