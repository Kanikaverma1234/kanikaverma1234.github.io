import { Mail } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'
import BrandIcon from './BrandIcon.jsx'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner" data-reveal>
        <a className="brand footer-brand" href="#home" aria-label="Kanika — home">
          <span className="brand-name">Kanika</span>
          <span className="footer-tagline">Java Developer<br />Full-Stack Developer</span>
        </a>
        <div className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-meta">
          <div className="footer-socials">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BrandIcon name="github" size={16} /></a>}
            {!profile.github && <span className="footer-social-placeholder" aria-label="GitHub not configured"><BrandIcon name="github" size={16} /></span>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BrandIcon name="linkedin" size={16} /></a>}
            {!profile.linkedin && <span className="footer-social-placeholder" aria-label="LinkedIn not configured"><BrandIcon name="linkedin" size={16} /></span>}
            {profile.instagram && <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><BrandIcon name="instagram" size={16} /></a>}
            {!profile.instagram && <span className="footer-social-placeholder" aria-label="Instagram not configured"><BrandIcon name="instagram" size={16} /></span>}
            {profile.email && <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={16} /></a>}
            {!profile.email && <span className="footer-social-placeholder" aria-label="Email not configured"><Mail size={16} /></span>}
          </div>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
