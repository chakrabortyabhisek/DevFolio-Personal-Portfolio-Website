import { motion } from 'framer-motion'
import { Github, ExternalLink, Sparkles } from 'lucide-react'
import { projects } from '../data/resumeData'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">PERSONAL PROJECTS</span>
          <h2 className="section-title">Things I've built</h2>
          <p className="section-sub">
            Applied AI and security systems, shipped end-to-end and measured against real benchmarks.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="project-card-head">
                <div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                </div>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} className="icon-link" target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}>
                      <Github size={15} />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} className="icon-link" target="_blank" rel="noreferrer" aria-label={`${project.name} live link`}>
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="project-highlight">
                <Sparkles size={13} />
                {project.highlight}
              </div>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span className="stack-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
