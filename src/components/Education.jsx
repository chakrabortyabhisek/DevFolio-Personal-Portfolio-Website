import { motion } from 'framer-motion'
import { education } from '../data/resumeData'

export default function Education() {
  return (
    <section className="section" id="education" style={{ background: 'var(--bg-elevated)' }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">EDUCATION BACKGROUND</span>
          <h2 className="section-title">Academic background</h2>
        </motion.div>

        <div className="education-grid">
          {education.map((edu, i) => (
            <motion.div
              className="edu-card"
              key={edu.school}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="edu-period">{edu.period}</div>
              <h3 className="edu-school">{edu.school}</h3>
              <p className="edu-degree">{edu.degree}</p>
              <div className="edu-footer">
                <span className="edu-location">{edu.location}</span>
                <span className="edu-score">{edu.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
