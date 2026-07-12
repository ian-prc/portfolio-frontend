import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

// Set these from your EmailJS dashboard: https://www.emailjs.com/
const SERVICE_ID = 'your_service_id'
const TEMPLATE_ID = 'your_template_id'
const PUBLIC_KEY = 'your_public_key'

const CONTACT_INFO = [
  { icon: FiMail, label: 'purciaian@gmail.com', href: 'mailto:purciaian@gmail.com' },
  { icon: FiPhone, label: '+63 9635053589', href: 'tel:+639635053589' },
  { icon: FiMapPin, label: 'Manila, Philippines', href: null },
  { icon: FaGithub, label: 'github.com/ian-prc', href: 'https://github.com/ian-prc' },
  { icon: FaLinkedin, label: 'linkedin.com/in/purcia-ian', href: 'https://www.linkedin.com/in/purcia-ian-163a0a401' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      if (SERVICE_ID.startsWith('your_')) {
        // EmailJS isn't configured yet — simulate success so the UI is demoable.
        await new Promise((res) => setTimeout(res, 900))
      } else {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
      }
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-base-surface/40">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Let's work together</h2>
          <p className="text-base-muted leading-relaxed">
            Have an opportunity or a question? My inbox is open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {CONTACT_INFO.map((info) => {
              const Content = (
                <div className="card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                    <info.icon className="text-white" size={16} />
                  </div>
                  <span className="text-sm text-base-text break-all">{info.label}</span>
                </div>
              )
              return info.href ? (
                <a key={info.label} href={info.href} target="_blank" rel="noreferrer" className="block">
                  {Content}
                </a>
              ) : (
                <div key={info.label}>{Content}</div>
              )
            })}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 card p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-base-muted mb-2">Name</label>
                <input
                  id="name" name="name" required value={form.name} onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-base-text placeholder:text-base-muted/60 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-base-muted mb-2">Email</label>
                <input
                  id="email" type="email" name="email" required value={form.email} onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-base-text placeholder:text-base-muted/60 focus:outline-none focus:border-primary transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs font-medium text-base-muted mb-2">Subject</label>
              <input
                id="subject" name="subject" required value={form.subject} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-base-text placeholder:text-base-muted/60 focus:outline-none focus:border-primary transition-colors"
                placeholder="What's this about?"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-medium text-base-muted mb-2">Message</label>
              <textarea
                id="message" name="message" required rows={5} value={form.message} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-base-text placeholder:text-base-muted/60 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell me a bit about the opportunity or question..."
              />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60">
              {status === 'sending' ? 'Sending...' : <>Send Message <FiSend /></>}
            </button>

            {status === 'success' && (
              <p className="text-sm text-emerald-400">Thanks! Your message has been sent — I'll reply soon.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">Something went wrong. Please try again or email me directly.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
