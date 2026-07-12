import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-base-surface/40">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="section-eyebrow">Skills</p>
          <h2 className="section-title">Tools I use to bring ideas to life</h2>
          <p className="text-base-muted leading-relaxed">
            A working toolkit built through coursework, projects, and self-study —
            with React and Tailwind as my daily drivers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="card p-6 sm:p-8"
            >
              <h3 className="font-display font-semibold text-base-text mb-6">{cat.name}</h3>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-2 text-sm font-medium text-base-text">
                        <skill.icon
                          className="text-secondary transition-transform duration-300 group-hover:scale-125"
                          size={16}
                        />
                        {skill.name}
                      </span>
                      <span className="text-xs text-base-muted">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
