'use client'
import { useEffect, useState } from 'react'
import { personalInfo } from '../app/data'

const roles = ['React Developer', 'React Native Developer', 'Vue.js Developer', 'Frontend Engineer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = roles[roleIndex]
    let timeout

    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Hi, I'm{' '}
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        {/* Typewriter */}
        <div className="text-2xl md:text-3xl text-slate-300 mb-6 h-10 font-mono">
          <span className="text-primary">&lt;</span>
          <span>{displayed}</span>
          <span className="animate-pulse text-primary">|</span>
          <span className="text-primary">/&gt;</span>
        </div>

        {/* Summary */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {personalInfo.summary}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-sky-400 transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-slate-600 text-slate-300 px-8 py-3 rounded-lg font-medium hover:border-primary hover:text-primary transition-all duration-200"
          >
            Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto">
          {[
            { value: '3.5+', label: 'Years Experience' },
            { value: '4+', label: 'Projects Shipped' },
            { value: '3', label: 'Frameworks' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-slate-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
          <span className="text-xs">scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-slate-600 to-transparent" />
        </div>
      </div>
    </section>
  )
}
