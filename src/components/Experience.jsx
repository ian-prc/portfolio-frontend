import { motion } from 'framer-motion'
import { experience } from '../data/experience.js'

const typeColor = {
  Internship: 'bg-primary/20 text-primary-light',
  'Academic Project': 'bg-secondary/20 text-secondary-light',
  Freelance: 'bg-emerald-500/20 text-emerald-400',
  Leadership: 'bg-amber-500/20 text-amber-400',
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-base-surface/40">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Where I've applied what I know</h2>
        </motion.div>

        <div className="relative pl-8 border-l border-white/10">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-gradient-primary ring-4 ring-base-bg" />
              <div className="card p-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${typeColor[item.type]}`}>
                    {item.type}
                  </span>
                  <span className="text-xs text-base-muted">{item.period}</span>
                </div>
                <h3 className="font-display font-semibold text-base-text mb-1">{item.role}</h3>
                <p className="text-sm text-secondary mb-3">{item.org}</p>
                <p className="text-sm text-base-muted leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
