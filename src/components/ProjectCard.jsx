import { motion } from 'motion/react'
import BrandIcon from './BrandIcon.jsx'
import ProjectVisual from './ProjectVisual.jsx'

function ProjectCard({ project, index }) {
  return (
    <motion.article
      id={project.anchorId}
      className={`project-card project-${project.tone}`}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <div className="project-image-wrap">
        {project.image ? (
          <img
            className="project-image"
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            width="1920"
            height="1080"
          />
        ) : (
          <ProjectVisual kind={project.visual} title={project.title} />
        )}
        <span className="project-index">0{index + 1}</span>
      </div>
      <div className="project-info">
        <div className="project-title-line">
          <h3>{project.title}</h3>
          <div className="project-actions">
            {project.githubUrl && (
              <a
                className="project-action"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} GitHub repository`}
                title="View GitHub repository"
                data-tooltip="GitHub repository"
              >
                <BrandIcon name="github" size={19} />
              </a>
            )}
          </div>
        </div>
        <p className="project-subtitle">{project.subtitle || '\u00a0'}</p>
        <p className="project-introduction">{project.introduction}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <details className="project-details">
          <summary>Project details</summary>
          <p><strong>Purpose:</strong> {project.purpose}</p>
          <h4>Key features</h4>
          <ul>
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </details>
      </div>
    </motion.article>
  )
}

export default ProjectCard
