import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import { MotionPreferenceProvider } from './hooks/MotionPreferenceContext.jsx'
import { useMotionPreference } from './hooks/useMotionPreference.js'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function IntroOverlay() {
  return (
    <div className="site-intro" role="status" aria-label="Introducing Kanika's portfolio">
      <div className="intro-content">
        <p className="intro-overline">Java Developer <span /> Full-Stack Developer</p>
        <h1 className="intro-wordmark" aria-label="Kanika">
          {Array.from('Kanika').map((character, index) => (
            <span className="intro-char" aria-hidden="true" key={`${character}-${index}`}>
              {character}
            </span>
          ))}
        </h1>
        <span className="intro-rule" />
        <p className="intro-caption">Thoughtful software, built with purpose</p>
      </div>
    </div>
  )
}

function Portfolio() {
  const [introComplete, setIntroComplete] = useState(false)
  const introFinishedRef = useRef(false)
  const { reduceMotion } = useMotionPreference()

  useLayoutEffect(() => {
    const prefersReducedMotion = reduceMotion
    const shouldRunIntro = (
      !introFinishedRef.current && Boolean(document.querySelector('.site-intro'))
    )
    const originalOverflow = document.body.style.overflow
    if (shouldRunIntro) document.body.style.overflow = 'hidden'
    let fallbackTimer
    let hasCompletedIntro = false
    let heroTimeline
    let responsiveAnimations

    const finishIntro = () => {
      if (hasCompletedIntro) return
      hasCompletedIntro = true
      introFinishedRef.current = true
      window.clearTimeout(fallbackTimer)
      document.body.style.overflow = originalOverflow
      setIntroComplete(true)
      if (heroTimeline) heroTimeline.play()
    }

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        const revealByOpacity = (targets, trigger, start, duration = 0.35, stagger = 0) => {
          gsap.fromTo(
            targets,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration,
              stagger,
              ease: 'power1.out',
              immediateRender: false,
              scrollTrigger: { trigger, start, once: true },
            },
          )
        }

        heroTimeline = gsap.timeline({ paused: true })
        heroTimeline
          .fromTo('.site-header .nav-shell', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 })
          .fromTo('.hero-copy .eyebrow', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, '-=0.08')
          .fromTo(
            '.hero-char',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.26, stagger: 0.008, ease: 'none' },
            '-=0.08',
          )
          .fromTo(
            '.hero-subtitle, .hero-role, .hero-description, .hero-actions, .hero-socials',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.18, stagger: 0.025 },
            '-=0.1',
          )
          .fromTo('.hero-artboard', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.24 }, '-=0.08')
          .fromTo(
            '.hero-orbit, .hero-index, .scroll-cue',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.16, stagger: 0.025 },
            '-=0.06',
          )

        gsap.utils
          .toArray('[data-reveal]:not([data-reveal="hero"]):not([data-reveal="heading"]):not([data-reveal="portrait"])')
          .forEach((element) => revealByOpacity(element, element, 'top 92%'))

        gsap.utils.toArray('.split-heading').forEach((heading) => {
          const trigger = heading.closest('[data-reveal="heading"]') || heading
          const sectionLabel = trigger.querySelector('.section-label')
          if (sectionLabel) revealByOpacity(sectionLabel, trigger, 'top 92%', 0.25)
          revealByOpacity(heading.querySelectorAll('.split-char'), trigger, 'top 92%', 0.24, 0.003)
        })

        revealByOpacity('.about-code-art', '.about-intro', 'top 90%', 0.32)
        revealByOpacity('.focus-item', '.focus-list', 'top 90%', 0.28, 0.035)
        revealByOpacity('.skill-card', '.skills-grid', 'top 92%', 0.32, 0.05)
        revealByOpacity('.skill-icon', '.skills-grid', 'top 92%', 0.25, 0.04)
        revealByOpacity('.project-card', '.project-grid', 'top 92%', 0.3, 0.045)
        revealByOpacity('.project-title-line h3, .project-tags span', '.project-grid', 'top 92%', 0.25, 0.015)
        revealByOpacity('.timeline-item', '.timeline', 'top 92%', 0.28, 0.07)
        revealByOpacity('.timeline-marker', '.timeline', 'top 92%', 0.22, 0.06)
        revealByOpacity('.timeline-details li, .timeline-techs span', '.timeline', 'top 92%', 0.24, 0.01)
        revealByOpacity('.contact-link-card', '.contact-links', 'top 92%', 0.28, 0.04)
        revealByOpacity(
          '.contact-form label, .contact-form .button, .contact-form .form-feedback, .contact-form .form-back-top',
          '.contact-form',
          'top 92%',
          0.25,
          0.025,
        )

        if (shouldRunIntro) {
          fallbackTimer = window.setTimeout(finishIntro, 1100)
          gsap.timeline({ onComplete: finishIntro })
            .fromTo('.intro-content', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 })
            .to('.intro-content', { autoAlpha: 0, duration: 0.12 }, '+=0.08')
            .to('.site-intro', { autoAlpha: 0, duration: 0.18 })
        } else {
          introFinishedRef.current = true
          heroTimeline.play()
        }
        return
      }

      heroTimeline = gsap.timeline({ paused: true })
      heroTimeline
        .fromTo(
          '.site-header .nav-shell',
          { autoAlpha: 0, y: -18 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power3.out' },
        )
        .fromTo(
          '.hero-copy .eyebrow',
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.25',
        )
        .fromTo(
          '.hero-char',
          { autoAlpha: 0, yPercent: 120, rotateX: 28 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.025,
            ease: 'power4.out',
          },
          '-=0.25',
        )
        .fromTo(
          '.hero-subtitle, .hero-role, .hero-description, .hero-actions, .hero-socials',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out' },
          '-=0.42',
        )
        .fromTo(
          '.hero-artboard',
          { autoAlpha: 0.2, scale: 1.06, clipPath: 'inset(0 0 100% 0 round 48%)' },
          {
            autoAlpha: 1,
            scale: 1,
            clipPath: 'inset(0 0 0 0 round 48%)',
            duration: 1,
            ease: 'power3.inOut',
          },
          '-=0.9',
        )
        .fromTo(
          '.hero-orbit, .hero-index, .scroll-cue',
          { autoAlpha: 0, scale: 0.96, y: 8 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          '-=0.5',
        )

      const revealWithScroll = (elements, from, to, trigger, start = 'top 86%') => {
        gsap.fromTo(elements, from, {
          ...to,
          immediateRender: false,
          scrollTrigger: { trigger, start, once: true },
        })
      }

      gsap.utils
        .toArray('[data-reveal]:not([data-reveal="hero"]):not([data-reveal="heading"]):not([data-reveal="portrait"])')
        .forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.78,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: { trigger: element, start: 'top 88%', once: true },
            },
          )
        })

      gsap.utils.toArray('.split-heading').forEach((heading) => {
        const trigger = heading.closest('[data-reveal="heading"]') || heading
        const sectionLabel = trigger.querySelector('.section-label')
        if (sectionLabel) {
          revealWithScroll(
            sectionLabel,
            { autoAlpha: 0, x: -14 },
            { autoAlpha: 1, x: 0, duration: 0.55, ease: 'power3.out' },
            trigger,
            'top 88%',
          )
        }
        gsap.fromTo(
          heading.querySelectorAll('.split-char'),
          { autoAlpha: 0, yPercent: 110, rotateX: 24 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.012,
            ease: 'power4.out',
            immediateRender: false,
            scrollTrigger: { trigger, start: 'top 88%', once: true },
          },
        )
      })

      gsap.fromTo(
        '.about-code-art',
        { clipPath: 'circle(0% at 50% 50%)', scale: 0.92 },
        {
          clipPath: 'circle(72% at 50% 50%)',
          scale: 1,
          duration: 1,
          ease: 'power3.inOut',
          immediateRender: false,
          scrollTrigger: { trigger: '.about-intro', start: 'top 82%', once: true },
        },
      )
      gsap.fromTo(
        '.focus-item',
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.11,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.focus-list', start: 'top 86%', once: true },
        },
      )
      gsap.to('.about-code-orbit-one', {
        rotate: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      const skillCards = gsap.utils.toArray('.skill-card')
      gsap.fromTo(
        skillCards,
        { autoAlpha: 0, clipPath: 'inset(0 0 18% 0)', y: 22 },
        {
          autoAlpha: 1,
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.skills-grid', start: 'top 84%', once: true },
        },
      )
      gsap.fromTo(
        '.skill-icon',
        { rotate: -18, scale: 0.7 },
        {
          rotate: 0,
          scale: 1,
          duration: 0.56,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          immediateRender: false,
          scrollTrigger: { trigger: '.skills-grid', start: 'top 84%', once: true },
        },
      )

      const projectCards = gsap.utils.toArray('.project-card')
      gsap.fromTo(
        projectCards,
        {
          autoAlpha: 0,
          clipPath: (index) => (index % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'),
        },
        {
          autoAlpha: 1,
          clipPath: 'inset(0 0 0 0)',
          duration: 0.82,
          stagger: 0.105,
          ease: 'power3.inOut',
          immediateRender: false,
          scrollTrigger: { trigger: '.project-grid', start: 'top 84%', once: true },
        },
      )
      gsap.fromTo(
        '.project-image-wrap',
        { clipPath: 'inset(12% 0 12% 0)', scale: 1.025 },
        {
          clipPath: 'inset(0% 0 0% 0)',
          scale: 1,
          duration: 0.92,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.project-grid', start: 'top 84%', once: true },
        },
      )
      gsap.fromTo(
        '.project-title-line h3',
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.project-grid', start: 'top 80%', once: true },
        },
      )
      gsap.fromTo(
        '.project-tags span',
        { autoAlpha: 0, y: 7 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.025,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.project-grid', start: 'top 80%', once: true },
        },
      )

      gsap.fromTo(
        '.timeline-item',
        { autoAlpha: 0, x: -20, clipPath: 'inset(0 0 0 8%)' },
        {
          autoAlpha: 1,
          x: 0,
          clipPath: 'inset(0 0 0 0%)',
          duration: 0.72,
          stagger: 0.18,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.timeline', start: 'top 82%', once: true },
        },
      )
      gsap.fromTo(
        '.timeline-marker',
        { scale: 0.5, rotate: -18 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.56,
          stagger: 0.18,
          ease: 'back.out(1.7)',
          immediateRender: false,
          scrollTrigger: { trigger: '.timeline', start: 'top 82%', once: true },
        },
      )
      gsap.fromTo(
        '.timeline-details li, .timeline-techs span',
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.035,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.timeline', start: 'top 80%', once: true },
        },
      )
      gsap.to('.timeline', {
        '--timeline-progress': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 0.7,
        },
      })

      gsap.fromTo(
        '.contact-link-card',
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.contact-links', start: 'top 88%', once: true },
        },
      )
      gsap.fromTo(
        '.contact-form label, .contact-form .button, .contact-form .form-feedback, .contact-form .form-back-top',
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: '.contact-form', start: 'top 84%', once: true },
        },
      )

      gsap.to('.hero-orbit', {
        rotate: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to('.hero-artboard', {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      responsiveAnimations = gsap.matchMedia()
      responsiveAnimations.add('(min-width: 1001px)', () => {
        ScrollTrigger.create({
          trigger: '.about-layout',
          start: 'top 120px',
          end: 'bottom top',
          pin: '.about-intro',
          pinSpacing: false,
          invalidateOnRefresh: true,
        })
      })

      if (shouldRunIntro) {
        fallbackTimer = window.setTimeout(finishIntro, prefersReducedMotion ? 1100 : 2600)
        const introTimeline = gsap.timeline({ onComplete: finishIntro })
        introTimeline
          .fromTo(
            '.intro-char',
            { autoAlpha: 0, yPercent: 120, rotateX: 35 },
            {
              autoAlpha: 1,
              yPercent: 0,
              rotateX: 0,
              duration: 0.54,
              stagger: 0.055,
              ease: 'power4.out',
            },
          )
          .fromTo(
            '.intro-rule',
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5, ease: 'power3.inOut' },
            '-=0.22',
          )
          .to('.intro-content', { autoAlpha: 0, y: -12, duration: 0.25, ease: 'power2.in' }, '+=0.08')
          .to('.site-intro', { yPercent: -105, duration: 0.62, ease: 'power4.inOut' }, '-=0.02')
      } else {
        introFinishedRef.current = true
        heroTimeline.play()
      }
    })

    return () => {
      window.clearTimeout(fallbackTimer)
      document.body.style.overflow = originalOverflow
      if (responsiveAnimations) responsiveAnimations.revert()
      context.revert()
    }
  }, [reduceMotion])

  return (
    <div className="app-root" data-motion={reduceMotion ? 'reduced' : 'full'}>
      <div
        className="site-content"
        aria-hidden={!introComplete}
        inert={!introComplete}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
      {!introComplete && <IntroOverlay />}
      <CustomCursor />
    </div>
  )
}

function App() {
  return (
    <MotionPreferenceProvider>
      <Portfolio />
    </MotionPreferenceProvider>
  )
}

export default App
