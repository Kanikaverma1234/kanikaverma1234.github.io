import { ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react'
import { education, internship } from '../data/portfolioData.js'
import SplitHeading from './SplitHeading.jsx'

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container experience-layout">
        <div className="section-heading experience-heading" data-reveal="heading">
          <p className="section-label"><span>04</span> Education &amp; experience</p>
          <SplitHeading lines={['Learning', 'by design.']} emphasisLine={1} />
          <p className="experience-note">
            A foundation in study, alongside hands-on internship work building an admission management system.
          </p>
          <a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={16} /></a>
        </div>

        <div className="timeline">
          <article className="timeline-item timeline-item-internship">
            <span className="timeline-marker" aria-hidden="true"><Briefcase size={18} /></span>
            <div className="timeline-content">
              <p className="timeline-type">Internship experience</p>
              <h3>{internship.position}</h3>
              <div className="timeline-organization">
                <strong>{internship.organization}</strong>
                <span>{internship.experience}</span>
              </div>
              <p className="timeline-project">
                Project:{' '}
                <a href="#college-admission-project">
                  {internship.project} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </p>
              <ul className="timeline-details">
                {internship.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <div className="timeline-techs" aria-label="Internship technologies">
                {internship.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </div>
            <span className="timeline-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
          </article>
          {education.map((entry) => (
            <article
              className="timeline-item timeline-item-education"
              id={entry.id === 'bca' ? 'education' : undefined}
              key={entry.id}
            >
              <span className="timeline-marker" aria-hidden="true"><GraduationCap size={19} /></span>
              <div className="timeline-content">
                <p className="timeline-type">Education</p>
                <h3>{entry.title}</h3>
                {entry.institution && <p className="timeline-school">{entry.institution}</p>}
                <p className="timeline-detail">{entry.period}</p>
                {entry.detail && <p className="timeline-detail">{entry.detail}</p>}
              </div>
              <span className="timeline-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
            </article>
          ))}
          <div className="timeline-note" data-reveal>
            <span className="timeline-note-dot" />
            <p>Learning through education, project work and hands-on development.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
