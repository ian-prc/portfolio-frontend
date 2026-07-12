import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiAward } from 'react-icons/fi'
import CardSwap, { Card } from './CardSwap/CardSwap.jsx'
import { certificates, certificateCategories } from '../data/certificates.js'

export default function Certificates() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? certificates : certificates.filter((c) => c.category === filter)),
    [filter]
  )

  return (
    <section id="certificates" className="py-24 md:py-32">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10"
        >
          <p className="section-eyebrow">Certificates</p>
          <h2 className="section-title">Continuous learning</h2>
          <p className="text-base-muted leading-relaxed">
            Courses and seminars I've completed alongside my formal studies.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10">
          {certificateCategories.map((f) => (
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

        <div className="relative h-[560px] sm:h-[680px] w-full flex justify-center">
          <div className="relative h-full" style={{ width: 'min(90vw, 620px)' }}>
            <CardSwap
              width={520}
              height={380}
              cardDistance={70}
              verticalDistance={80}
              delay={5000}
              pauseOnHover={false}
            >
              {filtered.map((cert) => (
                <Card key={cert.id} customClass="!bg-base-surface !border-white/10 overflow-hidden">
                  <div className="relative h-52 overflow-hidden">
                    <img src={cert.image} alt={cert.title} loading="lazy" className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-base-bg/70 backdrop-blur flex items-center justify-center">
                      <FiAward className="text-secondary" size={17} />
                    </div>
                    <span className="absolute bottom-3 left-3 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-base-bg/70 backdrop-blur text-secondary">
                      {cert.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-base-text text-lg mb-1.5">{cert.title}</h3>
                    <p className="text-sm text-base-muted mb-5">{cert.issuer} · {cert.date}</p>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:gap-2.5 transition-all"
                    >
                      View Certificate <FiExternalLink size={14} />
                    </a>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  )
}
