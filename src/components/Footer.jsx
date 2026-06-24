import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/resumeData'
import LeetCodeIcon from './LeetCodeIcon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <motion.div
          className="footer-card"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="footer-card-title">Let's build something secure.</h2>
          <p className="footer-card-sub">
            Open to AI/ML and Cybersecurity roles — happy to talk about a role, a project, or just trade notes on RAG pipelines and threat models.
          </p>
          <a href={profile.links.email} className="btn btn-primary" target="_blank" rel="noreferrer">
            <Mail size={15} />
            {profile.email}
          </a>
        </motion.div>

        <div className="footer-bottom">
          <span>© {year} {profile.name}. Built with React.</span>
          <div className="footer-bottom-socials">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <LeetCodeIcon size={16} />
            </a>
            <a href="#top" aria-label="Back to top">
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
