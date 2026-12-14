import { Code2, Database, FlaskConical, Layers3, Server, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { skillGroups } from '../data/portfolioData.js'
import SplitHeading from './SplitHeading.jsx'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

const icons = {
  code: Code2,
  layers: Layers3,
  server: Server,
  database: Database,
  flask: FlaskConical,
  tool: Wrench,
}

function Skills() {
  const { reduceMotion } = useMotionPreference()

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-heading section-heading-row" data-reveal="heading">
          <div>
            <p className="section-label"><span>02</span> Tools of the trade</p>
            <SplitHeading lines={['A toolkit for', 'thoughtful building.']} emphasisLine={1} />
          </div>
          <p className="section-aside">
            A growing set of technologies I use to turn ideas into practical, well-crafted applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon]
            return (
              <motion.article
                className="skill-card"
                key={group.title}
                whileHover={reduceMotion ? undefined : { y: -5, rotateX: 1.5, rotateY: -1.5, scale: 1.01 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={19} strokeWidth={1.7} /></span>
                  <span className="skill-number">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="skills-footnote" data-reveal>
          <span className="footnote-line" />
          <p>Learning is part of the stack.</p>
          <span className="footnote-line" />
        </div>
      </div>
    </section>
  )
}

export default Skills
