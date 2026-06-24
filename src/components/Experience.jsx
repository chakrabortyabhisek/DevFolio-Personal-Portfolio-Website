import { motion } from 'framer-motion'
import { experience } from '../data/resumeData'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">EXPERIENCE</span>
          <h2 className="section-title">Where I've worked</h2>
          <p className="section-sub">
            Research, product, and policy work spanning classrooms, codebases, and datasets.
          </p>
        </motion.div>

        <div className="timeline">
          {experience.map((job, i) => (
            <motion.div
              className="timeline-item"
              key={job.role}
              initial={{ opacity: 0, x: -24, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-period">{job.period}</div>
              <div>
                <h3 className="timeline-role">{job.role}</h3>
                <p className="timeline-org">{job.org}</p>
                <ul className="timeline-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
