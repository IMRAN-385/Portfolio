"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "Wanderlust",
    subtitle: "Travel Discovery Platform",
    description:
      "A full-stack travel discovery platform with secure authentication, filters, favorites, dashboards, and responsive motion design.",
    stack: ["Next.js", "TypeScript", "MongoDB", "JWT"],
    slug: "wanderlust",
    image: "/images/projects/wanderlust%20(1).jpg",
    className: "work-wanderlust",
  },
  {
    number: "02",
    title: "Pet Adoption",
    subtitle: "Pet Adoption Platform",
    description:
      "A secure adoption marketplace where users discover pets, submit requests, and owners manage listings through a protected dashboard.",
    stack: ["React", "Express", "MongoDB", "Better Auth"],
    slug: "pet-adoption",
    image: "/images/projects/pet-adoption.png.jpg",
    className: "work-pets",
  },
  {
    number: "03",
    title: "Fable",
    subtitle: "Ebook Sharing Platform",
    description:
      "A multi-role ebook platform for readers, writers, and admins with payments, bookmarks, publishing tools, and analytics.",
    stack: ["Next.js", "Stripe", "NextAuth", "Tailwind"],
    slug: "fable",
    image: "/images/projects/fable.png.jpg",
    className: "work-fable",
  },
];

export default function WorkStack() {
  return (
    <section id="projects" className="work-section">
      <div className="section-intro">
        <p className="mono-label">SELECTED WORK / 2025—2026</p>

        <h2>
          Ideas, engineered
          <br />
          <em>into impact.</em>
        </h2>
      </div>

      <div className="work-stack">
        {projects.map((project, index) => (
          <article
            className="work-card-wrap"
            key={project.slug}
            style={{ top: `${9 + index * 4}vh` }}
          >
            <motion.div
              className={`work-card ${project.className}`}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="work-card-top">
                <span className="mono-label">PROJECT / {project.number}</span>

                <Link
                  href={`/projects/${project.slug}`}
                  className="work-view-link"
                  data-cursor="VIEW DETAILS"
                >
                  View More / Details ↗
                </Link>
              </div>

              <div className="work-preview">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="work-preview-image"
                  priority={index === 0}
                />

                <div className="work-image-overlay" />

                <div className="work-preview-label">
                  <span>{project.subtitle}</span>
                  <span>2026</span>
                </div>
              </div>

              <div className="work-card-bottom">
                <div>
                  <p>{project.subtitle}</p>
                  <h3>{project.title}</h3>
                </div>

                <div className="work-stack-tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <p className="work-description">{project.description}</p>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}