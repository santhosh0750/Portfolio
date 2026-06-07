'use client'
import { personalInfo, education } from '../app/data'
import { useScrollAnimation } from './useScrollAnimation'

export default function Contact() {
  const ref = useScrollAnimation()

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-4xl mx-auto" ref={ref}>

        {/* Education */}
        <div className="animate-on-scroll mb-20 text-center">
          <span className="font-mono text-primary text-sm">05. academics</span>
          <h2 className="text-4xl font-bold mt-2 mb-10">Education</h2>

          {education.map((edu, i) => (
            <div
              key={i}
              className="bg-card border border-slate-700/50 rounded-xl p-6 text-left hover:border-primary/30 transition-all duration-300 max-w-lg mx-auto"
            >
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                  🎓
                </div>
                <div>
                  <h3 className="text-slate-100 font-semibold text-lg">{edu.degree}</h3>
                  <p className="text-primary text-sm mt-0.5">{edu.field}</p>
                  <p className="text-slate-400 text-sm mt-1">{edu.institution}</p>
                  <span className="font-mono text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full mt-2 inline-block">
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="animate-on-scroll text-center">
          <span className="font-mono text-primary text-sm">06. get in touch</span>
          <h2 className="text-4xl font-bold mt-2 mb-4">Contact Me</h2>
          <p className="text-slate-400 max-w-md mx-auto mb-10">
            I'm actively looking for new opportunities. Whether you have a question or just want to say hi,
            my inbox is always open!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10">
            <a
              href={`mailto:${personalInfo.email}`}
              className="bg-card border border-slate-700/50 rounded-xl p-5 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="text-2xl mb-2">📧</div>
              <div className="text-slate-500 text-xs mb-1">Email</div>
              <div className="text-slate-300 text-sm font-medium group-hover:text-primary transition-colors break-all">
                {personalInfo.email}
              </div>
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="bg-card border border-slate-700/50 rounded-xl p-5 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="text-2xl mb-2">📱</div>
              <div className="text-slate-500 text-xs mb-1">Phone</div>
              <div className="text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">
                +91 {personalInfo.phone}
              </div>
            </a>

            <div className="bg-card border border-slate-700/50 rounded-xl p-5 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300">
              <div className="text-2xl mb-2">📍</div>
              <div className="text-slate-500 text-xs mb-1">Location</div>
              <div className="text-slate-300 text-sm font-medium">{personalInfo.location}</div>
            </div>
          </div>

          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-lg font-medium text-lg hover:bg-sky-400 transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
          >
            Say Hello 👋
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center border-t border-slate-800 pt-8">
        <p className="text-slate-600 text-sm font-mono">
          Designed & Built by{' '}
          <span className="text-primary">Santhosh M</span>
        </p>
      </div>
    </section>
  )
}
