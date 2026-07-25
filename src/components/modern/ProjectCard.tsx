type ProjectCardProps = {
  title: string;
  description: string;
  imageType: string;
  tags: string[];
};

export default function ProjectCard({
  title,
  description,
  imageType,
  tags,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className={`project-image project-image-${imageType}`}>
        {imageType === "dashboard" ? (
          <div className="fake-dashboard">
            <div className="dashboard-sidebar" />
            <div className="dashboard-chart" />
          </div>
        ) : (
          <div className="fake-phone" />
        )}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}