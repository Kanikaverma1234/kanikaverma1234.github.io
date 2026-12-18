import { ArrowUpRight, Braces, Database, Lightbulb, Workflow } from 'lucide-react'
import SplitHeading from './SplitHeading.jsx'

const focusAreas = [
  { icon: Braces, title: 'Frontend development', text: 'Building clear, responsive interfaces with the user in mind.' },
  { icon: Workflow, title: 'Full-stack learning', text: 'Exploring Java and how frontend experiences connect to backend logic.' },
  { icon: Database, title: 'Data & problem-solving', text: 'Interested in databases and thoughtful, data-driven solutions.' },
]

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-heading" data-reveal="heading">
          <p className="section-label"><span>01</span> A little about me</p>
          <SplitHeading lines={['A Little', 'About Me']} emphasisLine={1} />
        </div>

        <div className="about-layout">
          <div className="about-intro" data-reveal>
            <div className="about-code-art" aria-hidden="true">
              <span className="about-code-symbol">&lt;/&gt;</span>
              <span className="about-code-orbit about-code-orbit-one" />
              <span className="about-code-orbit about-code-orbit-two" />
              <div className="about-highlight"><Lightbulb size={17} /><span>Always learning</span></div>
            </div>
            <span className="about-side-note">A curious mind, a considered approach.</span>
          </div>

          <div className="about-content" data-reveal>
            <p className="about-lead">
              I&apos;m a <strong>BCA student</strong> and aspiring Web Developer, interested in Java and full-stack development.
            </p>
            <p className="about-copy">
              I have experience with front-end development and digital marketing, and I enjoy building
              user-focused, data-driven solutions. I&apos;m especially interested in backend development,
              databases and problem-solving as I continue to grow my skills.
            </p>
            <a className="text-link" href="#skills">Explore my toolkit <ArrowUpRight size={16} /></a>

            <div className="focus-list">
              {focusAreas.map(({ icon: Icon, title, text }) => (
                <article className="focus-item" key={title}>
                  <span className="focus-icon"><Icon size={17} strokeWidth={1.7} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
