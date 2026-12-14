import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'
import MagneticButton from './MagneticButton.jsx'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { reduceMotion, toggleMotion } = useMotionPreference()

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const contactHref = profile.email ? `mailto:${profile.email}` : '#contact'

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Kanika — home" onClick={closeMenu}>
          <span className="brand-name">Kanika</span>
        </a>

        <div className="desktop-nav">
          {navigation.map((item) => (
            <a
              key={item.href}
              className={activeSection === item.href.slice(1) ? 'active' : undefined}
              href={item.href}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>

        <MagneticButton className="nav-cta" href={contactHref}>
          Let&apos;s Talk <ArrowUpRight size={15} strokeWidth={1.8} />
        </MagneticButton>

        <button
          className="motion-toggle desktop-motion-toggle"
          type="button"
          onClick={toggleMotion}
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>{reduceMotion ? 'Enable full motion' : 'Reduce motion'}</span>
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {navigation.map((item, index) => (
              <motion.a
                key={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : undefined}
                href={item.href}
                aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
                onClick={closeMenu}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, delay: reduceMotion ? 0 : index * 0.045 }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              className="mobile-contact"
              href={contactHref}
              onClick={closeMenu}
              initial={reduceMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
              transition={{
                duration: reduceMotion ? 0 : 0.24,
                delay: reduceMotion ? 0 : navigation.length * 0.045,
              }}
            >
              Let&apos;s Talk <ArrowUpRight size={16} />
            </motion.a>
            <button
              className="motion-toggle mobile-motion-toggle"
              type="button"
              onClick={toggleMotion}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>{reduceMotion ? 'Enable full motion' : 'Reduce motion'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
