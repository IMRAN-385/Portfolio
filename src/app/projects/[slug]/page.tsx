import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/projects";

type ProjectDetailsPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const { slug } = params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="project-page">
      <div className="project-container">
        <Link className="back-link" href="/#projects">
          ← Back to portfolio
        </Link>

        <section className="project-hero">
          <p className="eyebrow">CASE STUDY</p>
          <h1>{project.name}</h1>
          <p>{project.description}</p>

          <div className="project-links">
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              View Live Project ↗
            </a>

            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub Repository ↗
            </a>
          </div>
        </section>

        <div className={`detail-project-image ${project.imageClass}`}>
          <span>{project.name}</span>
        </div>

        <section className="detail-section">
          <h2>Technology Stack</h2>

          <div className="tool-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>Key Features</h2>

          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className="detail-grid">
          <article className="detail-section">
            <h2>Challenges Faced</h2>

            <ul>
              {project.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </article>

          <article className="detail-section">
            <h2>Future Improvements</h2>

            <ul>
              {project.improvements.map((improvement) => (
                <li key={improvement}>{improvement}</li>
              ))}
            </ul>
          </article>
        </section>

        <footer className="project-footer">
          <Link href="/">← Back to Home</Link>

          <a href="mailto:imranhimel385@gmail.com">
            Work with Imran Kabir →
          </a>
        </footer>
      </div>
    </main>
  );
}