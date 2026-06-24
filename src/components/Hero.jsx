import { motion } from 'framer-motion'
import { MapPin, Github, Linkedin, Mail, ArrowRight } from 'lucide-react'
import { profile } from '../data/resumeData'
import NetworkBackground from './NetworkBackground'
import profilePhoto from '../assets/profile.png'
import LeetCodeIcon from './LeetCodeIcon'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

const heroTagline =
  'Building intelligent, secure, and scalable data-driven solutions through AI, Cybersecurity, and Data Engineering.'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <NetworkBackground />

      <div className="hero-content">
        <div className="hero-profile-intro">
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="hero-photo-wrap"
          >
            <div className="hero-photo-ring" />
            <div className="hero-photo">
              <img src={profilePhoto} alt={profile.name} />
            </div>
          </motion.div>

          <div className="hero-role-transition">
            <motion.p
              initial={{ opacity: 0, x: 45 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [45, 0, 0, -20],
              }}
              transition={{
                duration: 7,
                times: [0, 0.16, 0.84, 1],
                repeat: Infinity,
                repeatDelay: 0.4,
                ease: 'easeInOut',
              }}
            >
              {heroTagline}
            </motion.p>
          </div>
        </div>

        <motion.p custom={1} initial="hidden" animate="show" variants={fadeUp} className="hero-eyebrow">
          M.Tech, Information Security — NSUT
        </motion.p>

        <motion.h1 custom={2} initial="hidden" animate="show" variants={fadeUp} className="hero-name">
          {profile.name}
        </motion.h1>

        <motion.p custom={3} initial="hidden" animate="show" variants={fadeUp} className="hero-title">
          {profile.title}
        </motion.p>

        <motion.p custom={4} initial="hidden" animate="show" variants={fadeUp} className="hero-summary">
          {profile.summary}
        </motion.p>

        <motion.div custom={5} initial="hidden" animate="show" variants={fadeUp} className="hero-location">
          <MapPin size={14} />
          {profile.location}
        </motion.div>

        <motion.div custom={6} initial="hidden" animate="show" variants={fadeUp} className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={15} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in Touch
          </a>
        </motion.div>

        <motion.div custom={7} initial="hidden" animate="show" variants={fadeUp} className="hero-socials">
          <a href={profile.links.github} className="social-pill" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={profile.links.linkedin} className="social-pill" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={profile.links.leetcode} className="social-pill" target="_blank" rel="noreferrer" aria-label="LeetCode">
            <LeetCodeIcon size={17} />
          </a>
          <a href={profile.links.email} className="social-pill" target="_blank" rel="noreferrer" aria-label="Email">
            <Mail size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
