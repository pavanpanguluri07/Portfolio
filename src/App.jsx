// src/App.jsx
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Section from './components/Section'
import SkillBadge from './components/SkillBadge'
import TimelineItem from './components/TimelineItem'
import ProjectCard from './components/ProjectCard'
import StatCard from './components/StatCard'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'

// NEW motion background
import BackgroundMotion from './components/BackgroundMotion'

import Magnetic from './components/Magnetic'
import Marquee from './components/Marquee'

import { basics, focusAreas, about, skillGroups, experience, projects, achievements, education, certifications, researchInterests } from './data'

const fade = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

export default function App() {
  // Arriving from another page with /#section: scroll to it once the page has rendered.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <div>
      {/* Animated background */}
      <BackgroundMotion />
      <Navbar />

      {/* Hero */}
      <Section id="home">
        <div className="container-base text-center relative">
          <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
            <motion.p variants={fade} className="text-text-muted">Hi, I’m</motion.p>
            <motion.h1 variants={fade} className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              <span className="bg-[linear-gradient(90deg,#2563eb,#60a5fa,#2563eb)] dark:bg-[linear-gradient(90deg,#60a5fa,#93c5fd,#60a5fa)] bg-[length:200%_100%] animate-[shine_6s_linear_infinite] bg-clip-text text-transparent">
                {basics.name}
              </span>
            </motion.h1>
            <motion.p variants={fade} className="mt-3 text-xl md:text-2xl text-text/90">
              {basics.role}
            </motion.p>
            <motion.p variants={fade} className="mt-2 text-brand font-medium">
              {basics.headline}
            </motion.p>
            <motion.p variants={fade} className="mt-4 text-text-muted max-w-3xl mx-auto">
              {basics.summary}
            </motion.p>
            <motion.p variants={fade} className="mt-3 text-sm text-text-muted">{basics.location}</motion.p>
            <motion.div variants={fade} className="mt-8 flex justify-center gap-3 flex-wrap">
              <Magnetic><a className="badge" href={basics.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a></Magnetic>
              <Magnetic><a className="badge" href="#projects">View Projects</a></Magnetic>
              <Magnetic><a className="badge" href={basics.links.github} target="_blank" rel="noreferrer">GitHub</a></Magnetic>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-3 gap-3 mt-12">
            {focusAreas.map((f) => (
              <StatCard key={f.title} stat={f.title} label={f.desc} />
            ))}
          </div>
        </div>
      </Section>

      {/* Moving tech marquee */}
      <Marquee />

      {/* About */}
      <Section id="about" title="About" subtitle="Bridging digital intelligence and physical systems">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 card card-gradient">
            {about.map((para, i) => (
              <p key={i} className={i === 0 ? '' : 'mt-3 text-text-muted'}>{para}</p>
            ))}
          </div>
          <div className="card">
            <h4 className="font-semibold mb-3">Professional highlights</h4>
            <ul className="space-y-2 text-text/90 list-disc pl-4">
              {achievements.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Technical Skills" subtitle="From robotics and simulation to enterprise AI and data platforms">
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((g) => (
            <div key={g.name} className="card">
              <h4 className="font-semibold mb-3">{g.name}</h4>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => <SkillBadge key={s} label={s} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience" subtitle="Roles & contributions">
        <div className="space-y-6">
          {experience.map((t, i) => <TimelineItem key={i} item={t} />)}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" subtitle="Personal R&D, professional case studies and selected work">
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
        </div>
      </Section>

      {/* Research interests */}
      <Section id="research" title="Research Interests" subtitle="Where I am focusing my exploration">
        <div className="grid md:grid-cols-3 gap-6">
          {researchInterests.map((r) => (
            <div key={r.title} className="card card-gradient">
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-text-muted">{r.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education" subtitle="Degrees & foundations">
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((e, i) => (
            <div key={i} className="card">
              <div className="text-lg font-semibold">{e.degree}</div>
              <div className="text-text-muted mt-1">{e.org} · {e.year}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certifications" title="Certifications" subtitle="Cloud, data and AI credentials">
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((c) => (
            <div key={c} className="card text-lg font-semibold">{c}</div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Let’s Connect" subtitle="Collaboration, research and technical conversations">
        <div className="card card-gradient">
          <p className="text-text/90">Interested in professional collaboration, technical discussions, research initiatives and innovations across Physical AI, Robotics, Generative AI and intelligent engineering systems.</p>
          <ul className="mt-4 space-y-1 text-text-muted">
            <li><span className="text-text">Location:</span> {basics.location}</li>
            <li><span className="text-text">LinkedIn:</span> <a className="link" href={basics.links.linkedin} target="_blank" rel="noreferrer">{basics.name}</a></li>
            <li><span className="text-text">GitHub:</span> <a className="link" href={basics.links.github} target="_blank" rel="noreferrer">pavanpanguluri07</a></li>
          </ul>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </Section>

      <Footer name={basics.name} />
    </div>
  )
}
