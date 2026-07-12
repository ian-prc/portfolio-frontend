import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa'
import Aurora from './Aurora/Aurora.jsx'
import ProfileCard from './ProfileCard/ProfileCard.jsx'
import profilePhoto from '../assets/profile.png'

const ROLES = ['React Developer', 'Frontend Developer', 'Java Programmer', 'IT Student']

function useTypewriter(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)))
      }, deleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  const social = [
    { icon: FaGithub, href: 'https://github.com/your-username', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/your-username', label: 'LinkedIn' },
    { icon: FaFacebook, href: 'https://facebook.com/your-username', label: 'Facebook' },
    { icon: FaEnvelope, href: 'mailto:you@example.com', label: 'Email' },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Animated Aurora background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Aurora
          colorStops={['#2563EB', '#06B6D4', '#7C3AED']}
          amplitude={1.2}
          blend={0.6}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_60%)]" />
      </div>

      <div className="section-container grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-eyebrow">Hello, I'm</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-base-text leading-tight mb-4">
            Ian Purcia
          </h1>
          <h2 className="font-display text-xl sm:text-2xl text-base-muted mb-2">
            Frontend Developer
          </h2>
          <div className="h-8 mb-6">
            <span className="text-lg sm:text-xl font-medium gradient-text">{typed}</span>
            <span className="inline-block w-[2px] h-5 bg-secondary ml-1 align-middle animate-pulse" />
          </div>
          <p className="text-base-muted max-w-md mb-8 leading-relaxed">
            I build fast, accessible, and thoughtfully designed web applications —
            currently seeking internship and full-time opportunities where I can
            grow as an engineer and ship things that matter.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="/resume.pdf" download className="btn-outline">
              <FiDownload /> Download Resume
            </a>
          </div>

          <div className="flex items-center gap-3">
            {social.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-base-muted
                  hover:text-secondary hover:-translate-y-1 transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center scale-110 md:scale-125"
        >
          <ProfileCard
            name="Ian Purcia"
            title="Frontend Developer"
            handle="ianpurcia"
            status="Online"
            contactText="Contact Me"
            avatarUrl={profilePhoto}
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            behindGlowColor="rgba(125, 190, 255, 0.67)"
            iconUrl="/assets/demo/iconpattern.png"
            grainUrl="/assets/demo/grain.webp"
            behindGlowEnabled
            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          />
        </motion.div>
      </div>
    </section>
  )
}
