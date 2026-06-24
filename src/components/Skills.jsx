import { motion } from 'framer-motion'
import { skillGroups } from '../data/resumeData'

export default function Skills() {
  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-elevated)' }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">TECHNICAL SKILLS</span>
          <h2 className="section-title">Tools &amp; technologies</h2>
          <p className="section-sub">
            A working toolkit across security operations, applied AI, and full-stack data work.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <motion.div
              className="skill-card"
              key={group.label}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="skill-card-title">{group.label}</div>
              <div className="skill-pills">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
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
