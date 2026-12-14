import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import BrandIcon from './BrandIcon.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

function ProjectCard({ project, index }) {
  const { reduceMotion } = useMotionPreference()

  return (
    <motion.article
      id={project.anchorId}
      className={`project-card project-${project.tone}`}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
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
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.title}`}>
              <BrandIcon name="github" size={16} />
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Live demo for ${project.title}`}>
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
        <p className="project-subtitle">{project.subtitle || '\u00a0'}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
