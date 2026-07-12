import { motion } from 'framer-motion'
import { FiTarget, FiUsers, FiZap, FiRefreshCw } from 'react-icons/fi'

const TRAITS = [
  { icon: FiTarget, title: 'Problem Solving', desc: 'I break complex issues into small, testable pieces and enjoy debugging as much as building.' },
  { icon: FiUsers, title: 'Teamwork', desc: 'Comfortable in pair programming and code review, and clear about status and blockers.' },
  { icon: FiZap, title: 'Fast Learner', desc: 'Picks up new frameworks and tools quickly by reading docs and building small proofs of concept.' },
  { icon: FiRefreshCw, title: 'Adaptability', desc: 'Works well across shifting requirements, tech stacks, and team sizes.' },
]

const TIMELINE = [
  { year: '2022', title: 'Started BS Computer Science', detail: 'Began formal study, focused on programming fundamentals and data structures.' },
  { year: '2023', title: 'First Web Projects', detail: 'Built early PHP/MySQL apps and picked up JavaScript fundamentals.' },
  { year: '2024', title: 'Learned React & Tailwind', detail: 'Shifted toward modern frontend tooling and component-based architecture.' },
  { year: '2025', title: 'Internship & Capstone', detail: 'Applied skills in a real engineering team and led a full-stack capstone project.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08 },
  }),
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="max-w-2xl mb-16"
        >
          <p className="section-eyebrow">About Me</p>
          <h2 className="section-title">A developer who likes clean, working software</h2>
          <p className="text-base-muted leading-relaxed mb-4">
            I'm a I.T student and self-taught web developer with a focus
            on React and clean, accessible interfaces. My career objective is to join
            a team where I can contribute to production software while continuing to
            grow as an engineer, learning from code review and real-world constraints.
          </p>
          <p className="text-base-muted leading-relaxed">
            Outside of coursework, I build small full-stack apps to practice database
            design and backend logic, and I care about writing code that the next
            person — often future me — can actually read.
          </p>
        </motion.div>

        {/* Trait cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {TRAITS.map((trait, i) => (
            <motion.div
              key={trait.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="card p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                <trait.icon className="text-white" size={20} />
              </div>
              <h3 className="font-display font-semibold text-base-text mb-2">{trait.title}</h3>
              <p className="text-sm text-base-muted leading-relaxed">{trait.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="font-display text-xl font-semibold text-base-text mb-8">Academic Journey</h3>
          <div className="relative pl-8 border-l border-white/10">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                className="relative mb-10 last:mb-0"
              >
                <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-gradient-primary ring-4 ring-base-bg" />
                <p className="text-secondary font-semibold text-sm mb-1">{item.year}</p>
                <h4 className="font-display font-semibold text-base-text mb-1">{item.title}</h4>
                <p className="text-sm text-base-muted">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
