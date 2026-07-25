"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "06", label: "MONTHS OF LEARNING" },
  { value: "03", label: "FULL-STACK PROJECTS" },
  { value: "08+", label: "CORE TECHNOLOGIES" },
];

export default function AboutSection() {
  return (
    <section id="about" className="premium-about">
      <div className="about-heading">
        <p className="mono-label">ABOUT ME / 2026</p>

        <h2>
          Learning fast.
          <br />
          Building <em>with intent.</em>
        </h2>
      </div>

      <div className="about-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="about-copy"
        >
          <p>
            I&apos;m Imran Kabir, a frontend developer and designer focused on
            turning ideas into polished, responsive, and meaningful digital
            experiences.
          </p>

          <p>
            My programming journey began with curiosity and grew through hands-on
            building. I enjoy crafting modern interfaces, practical dashboards,
            and thoughtful interactions that feel smooth for real users.
          </p>

          <p>
            The kind of work I enjoy most is the blend of creativity and
            problem-solving — shaping product ideas into interfaces that are
            useful, clear, and memorable. Outside of coding, I enjoy football,
            exploring new tools, and staying curious about design, motion, and
            everyday usability.
          </p>

          <div className="about-experience">
            <h3>Experience Snapshot</h3>
            <ul>
              <li>
                <strong>Frontend development</strong> with React, Next.js, and
                TypeScript.
              </li>
              <li>
                <strong>Product-focused UI</strong> for responsive websites,
                dashboards, and polished landing pages.
              </li>
              <li>
                <strong>Full-stack collaboration</strong> around APIs,
                authentication, and deployment-ready features.
              </li>
            </ul>
          </div>

          <a
            href="mailto:imranhimel385@gmail.com"
            className="text-link"
            data-cursor="SAY HI"
          >
            Let&apos;s make something meaningful ↗
          </a>
        </motion.div>

        <div className="about-stats">
          {stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.article>
          ))}
        </div>
      </div>

      <article className="education-strip">
        <p className="mono-label">EDUCATION</p>

        <div>
          <h3>Bachelor of Business Administration</h3>
          <p>Govt. Commerce College · Bangladesh</p>
        </div>

        <span>HSC COMPLETED</span>
      </article>
    </section>
  );
}