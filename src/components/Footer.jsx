import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'

const LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certificates', 'Contact']

const SOCIAL = [
  { icon: FaGithub, href: 'https://github.com/ian-prc', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/purcia-ian-163a0a401', label: 'LinkedIn' },
  { icon: FaFacebook, href: 'https://facebook.com/ian purcia', label: 'Facebook' },
  { icon: FaEnvelope, href: 'mailto:purciaian@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/10 pt-14 pb-8">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-10">
          <div>
            <p className="font-display text-lg font-bold text-base-text mb-2">
              Ian<span className="gradient-text">.dev</span>
            </p>
            <p className="text-sm text-base-muted max-w-xs">
              Software developer crafting clean, fast, and accessible web experiences.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-base-muted mb-4">Quick Links</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {LINKS.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm text-base-muted hover:text-secondary transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-base-muted mb-4">Connect</p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-base-muted hover:text-secondary hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs text-base-muted">
            © {new Date().getFullYear()} Ian Purcia. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-10 h-10 rounded-xl glass flex items-center justify-center text-base-text hover:-translate-y-1 transition-transform duration-300"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
