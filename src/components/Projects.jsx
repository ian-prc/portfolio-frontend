import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import ChromaGrid from './ChromaGrid/ChromaGrid.jsx'
import { projects, projectFilters } from '../data/projects.js'

const ACCENTS = ['#2563EB', '#06B6D4', '#7C3AED']

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  const items = useMemo(
    () =>
      filtered.map((project, i) => {
        const color = ACCENTS[i % ACCENTS.length]
        return {
          image: project.image,
          title: project.title,
          subtitle: project.category,
          handle: project.tech.join(' · '),
          borderColor: color,
          gradient: `linear-gradient(150deg, ${color}, #000)`,
          url: project.demo || project.github,
        }
      }),
    [filtered]
  )

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10"
        >
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title">Things I've built</h2>
          <p className="text-base-muted leading-relaxed">
            A mix of frontend, full-stack, and Java desktop projects from coursework and self-study.
            Hover a card, click through to code or the live demo.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'bg-gradient-primary text-white shadow-glow'
                  : 'glass text-base-muted hover:text-base-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative min-h-[420px] w-full">
          <ChromaGrid items={items} radius={300} damping={0.45} fadeOut={0.6} ease="power3.out" />
        </div>
      </div>
    </section>
  )
}
