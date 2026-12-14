import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Braces, Code2, Database } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import BrandIcon from './BrandIcon.jsx'
import MagneticButton from './MagneticButton.jsx'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

const roles = ['Java Developer', 'Backend Developer', 'Full-Stack Developer', 'Problem Solver']

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const { reduceMotion } = useMotionPreference()
  const heroRef = useRef(null)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, reduceMotion ? 5000 : 2800)
    return () => window.clearInterval(intervalId)
  }, [reduceMotion])

  useEffect(() => {
    const section = heroRef.current
    const hasTouchInput = navigator.maxTouchPoints > 0
      || window.matchMedia('(any-pointer: coarse)').matches
    if (
      !section
      || reduceMotion
      || hasTouchInput
      || !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined
    }

    const handlePointerMove = (event) => {
      const bounds = section.getBoundingClientRect()
      section.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
      section.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
    }

    section.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => section.removeEventListener('pointermove', handlePointerMove)
  }, [reduceMotion])

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <div className="hero-grid container">
        <div className="hero-copy" data-reveal="hero">
          <div className="eyebrow"><span className="eyebrow-dot" /> Thoughtful software, built with purpose</div>
          <h1 className="hero-title" aria-label="Hello, I'm Kanika.">
            <span className="hero-heading-line" aria-hidden="true">
              {Array.from("Hello, I'm").map((character, index) => (
                <span className="hero-char" key={`${character}-${index}`}>{character}</span>
              ))}
            </span>
            <span className="hero-heading-line hero-name" aria-hidden="true">
              {Array.from('Kanika').map((character, index) => (
                <span className="hero-char" key={`${character}-${index}`}>{character}</span>
              ))}
              <span className="hero-char hero-period">.</span>
            </span>
          </h1>
          <p className="hero-subtitle">Java Developer <span>&amp;</span> Full-Stack Developer</p>
          <div className="hero-role" aria-live="polite">
            <span className="role-line" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={roleIndex}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={{ duration: reduceMotion ? 0.22 : 0.45, ease: 'easeOut' }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="hero-description">
            I build scalable web applications and backend systems using Java, Spring Boot, React and
            modern technologies. Passionate about clean code, problem-solving and creating meaningful
            digital experiences.
          </p>

          <div className="hero-actions">
            <MagneticButton className="button button-primary" href="#projects">
              Explore my work <ArrowDownRight size={17} />
            </MagneticButton>
            <MagneticButton className="button button-secondary" href="#contact">
              Let&apos;s connect
              <ArrowUpRight size={16} />
            </MagneticButton>
            {profile.resumeUrl ? (
              <a className="resume-link" href={profile.resumeUrl} download>
                Download resume <ArrowDown size={14} />
              </a>
            ) : (
              <button
                className="resume-link"
                type="button"
                disabled
                title="Add a resume file path to portfolioData.js"
              >
                Download resume <ArrowDown size={14} />
              </button>
            )}
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            {profile.github ? (
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <BrandIcon name="github" size={18} /> <span>GitHub</span> <ArrowUpRight size={13} />
              </a>
            ) : (
              <span className="hero-social-placeholder" aria-label="GitHub profile not configured" title="Add GitHub in portfolioData.js">
                <BrandIcon name="github" size={18} /> <span>GitHub</span>
              </span>
            )}
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <BrandIcon name="linkedin" size={17} /> <span>LinkedIn</span> <ArrowUpRight size={13} />
              </a>
            ) : (
              <span className="hero-social-placeholder" aria-label="LinkedIn profile not configured" title="Add LinkedIn in portfolioData.js">
                <BrandIcon name="linkedin" size={17} /> <span>LinkedIn</span>
              </span>
            )}
            {profile.instagram ? (
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram profile">
                <BrandIcon name="instagram" size={17} /> <span>Instagram</span> <ArrowUpRight size={13} />
              </a>
            ) : (
              <span className="hero-social-placeholder" aria-label="Instagram profile not configured" title="Add Instagram in portfolioData.js">
                <BrandIcon name="instagram" size={17} /> <span>Instagram</span>
              </span>
            )}
          </div>
        </div>

        <div className="hero-visual" data-reveal="portrait">
          <div className="hero-orbit" aria-hidden="true">
            <span className="orbit-dot orbit-dot-one" />
            <span className="orbit-dot orbit-dot-two" />
          </div>
          <div className="hero-artboard" role="img" aria-label="Abstract illustration of Java and full-stack development">
            <div className="art-glow" />
            <div className="art-grid" />
            <div className="art-window">
              <div className="window-bar">
                <span /><span /><span />
                <small>kanika.java</small>
              </div>
              <div className="code-lines" aria-hidden="true">
                <p><i>01</i><span className="code-purple">class</span> Developer {'{'}</p>
                <p><i>02</i>&nbsp;&nbsp;<span className="code-blue">String</span> focus =</p>
                <p><i>03</i>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">&quot;Java + React&quot;</span>;</p>
                <p><i>04</i>&nbsp;&nbsp;<span className="code-purple">void</span> build() {'{'}</p>
                <p><i>05</i>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-muted">// make it useful</span></p>
                <p><i>06</i>&nbsp;&nbsp;{'}'} </p>
                <p><i>07</i>{'}'}</p>
              </div>
            </div>
            <div className="art-core"><Code2 size={29} strokeWidth={1.5} /></div>
            <div className="art-chip art-chip-java"><span className="chip-dot" /> JAVA <small>01</small></div>
            <div className="art-chip art-chip-react"><span className="chip-atom">R</span> REACT</div>
            <div className="art-chip art-chip-api"><Braces size={16} /> REST APIs</div>
            <div className="art-chip art-chip-db"><Database size={15} /> DATA</div>
            <div className="art-caption"><span className="caption-dot" /> Learning. Building. Improving.</div>
          </div>
          <div className="hero-index">01 <span>/ 06</span></div>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span><ArrowDown size={15} />
      </a>
    </section>
  )
}

export default Hero
