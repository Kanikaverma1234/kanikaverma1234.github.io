import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolioData.js'
import ProjectCard from './ProjectCard.jsx'
import SplitHeading from './SplitHeading.jsx'

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading section-heading-row" data-reveal="heading">
          <div>
            <p className="section-label"><span>03</span> Selected work</p>
            <SplitHeading lines={['Selected', 'Projects']} emphasisLine={1} />
          </div>
          <div className="projects-intro">
            <p>A mix of completed applications, live work and clearly labeled concepts across practical workflows.</p>
            <span className="project-count">08 <span>projects</span></span>
          </div>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <a className="projects-bottom-link" href="#contact">
          Have an idea in mind? <strong>Let&apos;s talk</strong> <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}

export default Projects
