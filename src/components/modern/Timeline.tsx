const experience = [
  {
    title: "Co-founder · Celestial",
    period: "Apr 2024 — Present · Remote",
    description:
      "Building a friendlier browser for company knowledge.",
    tags: ["TypeScript", "AI", "LLMs"],
  },
  {
    title: "Product Engineer · AI Integrations",
    period: "Aug 2023 — Present · Boston, MA",
    description:
      "Designed search and assistant experiences for complex teams.",
    tags: ["Python", "Next.js", "MongoDB"],
  },
  {
    title: "Mobile & Web Developer · Consultant",
    period: "Aug 2021 — 2023 · San Francisco, CA",
    description:
      "Built useful applications that made day-to-day work simpler.",
    tags: ["React", "Node.js", "Postgres"],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="portfolio-section">
      <h2>▣ Experience</h2>

      <div className="timeline">
        {experience.map((job) => (
          <article className="timeline-card" key={job.title}>
            <h3>{job.title}</h3>

            <small>{job.period}</small>

            <p>{job.description}</p>

            <div className="tags">
              {job.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}