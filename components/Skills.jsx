'use client'
import { skills } from '../app/data'
import { useScrollAnimation } from './useScrollAnimation'

const skillColors = {
  JavaScript: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'HTML5': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'CSS3': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'React.js': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  'React Native': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  'Vue.js': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Redux': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  'Firebase': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'AWS': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  default: 'bg-slate-700/50 text-slate-300 border-slate-600/50',
}

function getSkillColor(skill) {
  return skillColors[skill] || skillColors.default
}

export default function Skills() {
  const ref = useScrollAnimation()

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="animate-on-scroll mb-16 text-center">
          <span className="font-mono text-primary text-sm">02. what i work with</span>
          <h2 className="text-4xl font-bold mt-2">Technical Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="animate-on-scroll bg-card border border-slate-700/50 rounded-xl p-6 hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-slate-200 font-semibold">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs px-3 py-1.5 rounded-full border font-mono ${getSkillColor(skill)}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
