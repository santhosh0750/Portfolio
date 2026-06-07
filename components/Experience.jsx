'use client'
import { experiences } from '../app/data'
import { useScrollAnimation } from './useScrollAnimation'

export default function Experience() {
  const ref = useScrollAnimation()

  return (
    <section id="experience" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <div className="animate-on-scroll mb-16 text-center">
          <span className="font-mono text-primary text-sm">03. where i've worked</span>
          <h2 className="text-4xl font-bold mt-2">Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-slate-700 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="animate-on-scroll relative flex gap-6"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-dark mt-1 glow flex-shrink-0 z-10" />
                </div>

                {/* Card */}
                <div className="flex-1 bg-card border border-slate-700/50 rounded-xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-100">{exp.role}</h3>
                      <p className="text-primary font-medium mt-1">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                      <span className="text-xs text-slate-500">{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((point, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm">
                        <span className="text-primary mt-1 flex-shrink-0">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
