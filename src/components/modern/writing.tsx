const posts = [
  {
    title: "3 View Transitions Worth Shipping",
    description:
      "Thoughtful UI motion without losing performance.",
    imageClass: "writing-image-one",
  },
  {
    title: "Sweating the Details",
    description:
      "Small decisions make digital products feel right.",
    imageClass: "writing-image-two",
  },
  {
    title: "Building My Portfolio Website",
    description:
      "Notes from designing and developing this space.",
    imageClass: "writing-image-three",
  },
];

export default function Writing() {
  return (
    <section id="writing" className="portfolio-section">
      <h2>✎ Writing</h2>

      <div className="writing-grid">
        {posts.map((post) => (
          <article className="writing-card" key={post.title}>
            <div className={`writing-image ${post.imageClass}`} />

            <h3>{post.title}</h3>

            <p>{post.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}