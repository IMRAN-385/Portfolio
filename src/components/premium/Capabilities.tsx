"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    title: "Frontend",
    description:
      "Responsive interfaces, accessible layouts, and fast-loading user experiences built with modern React-based tooling.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    description:
      "Reliable APIs, user auth, database workflows, and secure application logic for full-stack products.",
    skills: ["Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
  },
  {
    title: "Design & Tools",
    description:
      "Clean visual systems, thoughtful UI decisions, and a practical workflow using modern product tools.",
    skills: ["Figma", "VS Code", "Git", "Vercel", "Postman"],
  },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-42%"]);

  return (
    <section id="skills" className="capabilities-section" ref={sectionRef}>
      <div className="capabilities-heading">
        <p className="mono-label">SKILLS / TOOLBOX</p>
        <h2>
          Skills shaped by
          <br />
          <em>curiosity and practice.</em>
        </h2>
      </div>

      <motion.div className="capabilities-track" style={{ x }}>
        {skillGroups.map((skillGroup) => (
          <article className="capability-card" key={skillGroup.title}>
            <p className="mono-label">{skillGroup.title.toUpperCase()}</p>

            <h3>{skillGroup.title}</h3>

            <p>{skillGroup.description}</p>

            <div className="capability-tags">
              {skillGroup.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <span className="capability-arrow">↗</span>
          </article>
        ))}
      </motion.div>
    </section>
  );
}