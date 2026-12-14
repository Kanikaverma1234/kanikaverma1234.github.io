import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Mail, Send } from 'lucide-react'
import { motion } from 'motion/react'
import { profile } from '../data/portfolioData.js'
import BrandIcon from './BrandIcon.jsx'
import SplitHeading from './SplitHeading.jsx'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

const socialCards = [
  { label: 'Email', value: profile.email, href: profile.email ? `mailto:${profile.email}` : '', icon: <Mail size={18} /> },
  { label: 'GitHub', value: 'Open GitHub profile', href: profile.github, icon: <BrandIcon name="github" size={18} /> },
  { label: 'LinkedIn', value: 'Open LinkedIn profile', href: profile.linkedin, icon: <BrandIcon name="linkedin" size={18} /> },
  { label: 'Instagram', value: 'Open Instagram profile', href: profile.instagram, icon: <BrandIcon name="instagram" size={18} /> },
]

function Contact() {
  const [formMessage, setFormMessage] = useState('')
  const { reduceMotion } = useMotionPreference()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!profile.email) {
      setFormMessage('The form is not active yet. Add an email address in src/data/portfolioData.js.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(formData.get('subject'))
    const body = encodeURIComponent(
      `${formData.get('message')}\n\nFrom: ${formData.get('name')}\nReply to: ${formData.get('email')}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setFormMessage('Opening a draft in your email application. The message has not been sent.')
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-main" data-reveal>
            <p className="section-label section-label-light"><span>05</span> Open to a good conversation</p>
            <SplitHeading
              lines={["Let's Create", 'Something Meaningful']}
              emphasisLine={1}
              className="contact-heading"
            />
            <p className="contact-intro">
              I&apos;m always interested in connecting with developers, learning opportunities, and exciting projects.
            </p>
            <div className="contact-links">
              {socialCards.map(({ label, value, href, icon }) => (
                href ? (
                  <a
                    className="contact-link-card"
                    href={href}
                    key={label}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    aria-label={`${label}: ${value}`}
                  >
                    <span className="contact-link-icon">{icon}</span>
                    <span><small>{label}</small><strong>{value}</strong></span>
                    <ArrowUpRight size={17} />
                  </a>
                ) : (
                  <div className="contact-link-card contact-link-unset" key={label} aria-label={`${label} not configured`}>
                    <span className="contact-link-icon">{icon}</span>
                    <span><small>{label}</small><strong>Add {label} in portfolioData.js</strong></span>
                  </div>
                )
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <div className="form-heading">
              <span className="form-overline">Send a note</span>
              <span className="form-sparkle">✳</span>
            </div>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="How should I address you?" required />
            </label>
            <label>
              <span>Your email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              <span>Subject</span>
              <input name="subject" type="text" placeholder="What would you like to discuss?" required />
            </label>
            <label>
              <span>What&apos;s on your mind?</span>
              <textarea name="message" rows="3" placeholder="Tell me a little about it..." required />
            </label>
            <motion.button
              className="button button-light"
              type="submit"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Send your message <Send size={15} />
            </motion.button>
            <p className="form-feedback" aria-live="polite">
              {formMessage || (profile.email ? 'Submitting opens a draft in your email application.' : 'Configure your email address to enable the form.')}
            </p>
            <a className="form-back-top" href="#home">Back to top <ArrowDownRight size={15} /></a>
          </form>
        </div>
        <div className="contact-bottom-line">
          <span>Thoughtful work. Meaningful connections.</span>
          <a href="#home">Back to the beginning <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </section>
  )
}

export default Contact
