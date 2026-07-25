"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/projects";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: "88%" },
      { name: "Next.js", level: "84%" },
      { name: "TypeScript", level: "80%" },
      { name: "Tailwind CSS", level: "90%" },
      { name: "Framer Motion", level: "76%" },
    ],
  },
  {
    title: "Backend & Tools",
    skills: [
      { name: "Node.js", level: "78%" },
      { name: "Express.js", level: "76%" },
      { name: "MongoDB", level: "74%" },
      { name: "JWT & Auth", level: "78%" },
      { name: "Git / GitHub", level: "85%" },
    ],
  },
];

const experiences = [
  {
    role: "Self-Taught Frontend Developer",
    period: "2025 — Present",
    details:
      "Building polished web experiences with React, Next.js, TypeScript, and modern UI systems through personal and freelance-style projects.",
  },
  {
    role: "Project-Based Learning",
    period: "2025 — Present",
    details:
      "Created full-stack web apps, refined user flows, and shipped responsive interfaces while improving my workflow, debugging, and collaboration skills.",
  },
];

const skills = [
  { name: "React.js", level: "88%" },
  { name: "Next.js", level: "84%" },
  { name: "TypeScript", level: "80%" },
  { name: "Tailwind CSS", level: "90%" },
  { name: "Framer Motion", level: "76%" },
  { name: "Node.js", level: "78%" },
  { name: "Express.js", level: "76%" },
  { name: "MongoDB", level: "74%" },
];

const articles = [
  {
    title: "Designing a Better Developer Portfolio",
    text: "A look at how intentional structure and thoughtful UI decisions can make a portfolio feel more memorable.",
  },
  {
    title: "What I Learned Building Modern Web Apps",
    text: "Reflections on component design, API integration, and turning ideas into polished user flows.",
  },
  {
    title: "Why Clean Interfaces Matter",
    text: "The value of simplicity, consistency, and usability in creating products that people enjoy using.",
  },
];

function ParticleDots() {
  return (
    <div className="particle-field" aria-hidden="true">
      {Array.from({ length: 65 }).map((_, index) => (
        <span
          className="dot"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 61) % 100}%`,
            animationDelay: `${(index % 8) * -0.8}s`,
            animationDuration: `${5 + (index % 6)}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <main className={lightMode ? "light-mode" : ""}>
      <div className="container">
        <nav className="navbar">
          <a className="brand" href="#home">
            <span className="ik-logo">
              <span className="letter-i">I</span>
              <span className="letter-k">K</span>
            </span>

            <span className="brand-text">
              Imran <strong>Kabir</strong>
            </span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>

            <button
              className="theme-button"
              type="button"
              onClick={() => setLightMode(!lightMode)}
              aria-label="Change color theme"
            >
              {lightMode ? "☾" : "☀"}
            </button>
          </div>
        </nav>

        <section id="home" className="hero">
          <ParticleDots />

          <div className="glow glow-one" />
          <div className="glow glow-two" />

          <div className="profile-photo">
            <Image
              src="/images/profile/photo_6280403623678251701_y.jpg"
              alt="Imran Kabir"
              fill
              priority
              sizes="(max-width: 768px) 64px, 120px"
            />
          </div>

          <div className="available">
            <span />
            Open to learning and collaboration
          </div>

          <h1>
            Hi. I&apos;m <em>Imran Kabir</em>
          </h1>

          <p>
            A Frontend Developer who likes <strong>building things.</strong>
          </p>

          <div className="hero-actions">
            <a href="mailto:imranhimel385@gmail.com" aria-label="Email">
              ✉
            </a>

            <a
              href="https://github.com/IMRAN-385"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              ◉
            </a>

            <a
              href="https://www.linkedin.com/in/imrankabir71"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a className="primary-button" href="/resume.pdf" download>
              ↓ Download Resume
            </a>
          </div>
        </section>

        <section className="quick-grid">
          <article className="quick-card location-card">
            <p>◉ Chattogram, Bangladesh</p>
            <div className="globe" />
          </article>

          <article className="quick-card journey-card">
            <p>✦ Programming Journey</p>
            <strong>
              6 months of
              <br />
              continuous learning.
            </strong>
          </article>

          <article className="quick-card activity-card">
            <p>▦ Currently learning</p>
            <strong>Next.js</strong>
            <small>TypeScript · React · APIs</small>
          </article>

          <article className="quick-card hobby-card">
            <p>⚽ Outside coding</p>
            <strong>Football</strong>
            <small>Learning, playing, and staying active.</small>
          </article>
        </section>

        <section id="about" className="section about-section">
          <div className="section-title">
            <span>01</span>
            <h2>About Me</h2>
          </div>

          <div className="about-card">
            <p>
              I&apos;m <strong>Imran Kabir</strong>, a passionate Frontend
              Developer currently building my skills through real-world web
              projects. My programming journey began around six months ago,
              and since then I have focused on React, Next.js, TypeScript,
              Tailwind CSS, and building responsive user interfaces.
            </p>

            <p>
              I enjoy turning ideas into clean, useful, and interactive
              digital experiences. I am especially interested in modern web
              design, authentication systems, dashboards, and full-stack
              applications.
            </p>

            <p>
              Outside programming, I enjoy playing football, learning new
              technologies, and improving my problem-solving skills every day.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-title">
            <span>02</span>
            <h2>Skills</h2>
          </div>

          <div className="skills-layout">
            <article className="skill-category">
              <h3>Frontend Development</h3>

              {skills.map((skill) => (
                <div className="skill" key={skill.name}>
                  <div>
                    <span>{skill.name}</span>
                    <small>{skill.level}</small>
                  </div>

                  <div className="skill-track">
                    <span style={{ width: skill.level }} />
                  </div>
                </div>
              ))}
            </article>

            <article className="skill-category">
              <h3>Backend &amp; Tools</h3>

              <div className="tool-tags">
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
                <span>Mongoose</span>
                <span>JWT</span>
                <span>Git</span>
                <span>GitHub</span>
                <span>Figma</span>
                <span>Vercel</span>
                <span>Postman</span>
              </div>
            </article>
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-title">
            <span>03</span>
            <h2>Education</h2>
          </div>

          <article className="education-card">
            <div className="education-icon">BBA</div>

            <div>
              <h3>Bachelor of Business Administration</h3>
              <p>Govt. Commerce College</p>
              <small>
                HSC completed · Currently continuing BBA education
              </small>
            </div>
          </article>
        </section>

        <section id="projects" className="section">
          <div className="section-title">
            <span>04</span>
            <h2>Selected Projects</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className={`project-art ${project.imageClass}`}>
                  <span>Featured Project</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.shortDescription}</p>

                <div className="tags">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="card-actions">
                  <Link
                    className="details-button"
                    href={`/projects/${project.slug}`}
                  >
                    View Details →
                  </Link>

                  <a
                    className="outline-button card-outline-button"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="writing" className="section">
          <div className="section-title">
            <span>05</span>
            <h2>Writing</h2>
          </div>

          <div className="writing-grid">
            {articles.map((article, index) => (
              <article className="article-card" key={article.title}>
                <div className={`article-art article-${index + 1}`} />
                <h3>{article.title}</h3>
                <p>{article.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow">LET&apos;S BUILD SOMETHING TOGETHER</p>

          <h2>
            Say <em>hello.</em> 👋
          </h2>

          <p>
            Have a project, idea, collaboration, or opportunity? You can
            contact me directly through email.
          </p>

          <div className="contact-actions">
            <a className="contact-button" href="mailto:imranhimel385@gmail.com">
              ✉ imranhimel385@gmail.com
            </a>

            <a
              className="outline-button"
              href="https://www.linkedin.com/in/imrankabir71"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn →
            </a>
          </div>
        </section>

        <footer className="footer">
          <a className="brand footer-brand" href="#home">
            <span className="ik-logo">
              <span className="letter-i">I</span>
              <span className="letter-k">K</span>
            </span>

            <span className="brand-text">
              Imran <strong>Kabir</strong>
            </span>
          </a>

          <p>© 2026 Imran Kabir. Built with Next.js.</p>

          <div className="footer-links">
            <a
              href="https://github.com/IMRAN-385"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/imrankabir71"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}