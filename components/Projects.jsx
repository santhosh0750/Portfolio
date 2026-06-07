'use client'
import { projects } from '../app/data'
import { useScrollAnimation } from './useScrollAnimation'

export default function Projects() {
  const ref = useScrollAnimation()

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="animate-on-scroll mb-16 text-center">
          <span className="font-mono text-primary text-sm">04. what i've built</span>
          <h2 className="text-4xl font-bold mt-2">Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="animate-on-scroll group bg-card border border-slate-700/50 rounded-xl overflow-hidden hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Card top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${project.color}`} />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-100 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                          project.status === 'Current'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-slate-700 text-slate-400'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-5 leading-relaxed">{project.description}</p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-slate-500 text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/50">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-slate-700/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
