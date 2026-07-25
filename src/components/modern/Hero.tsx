export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-orb hero-orb-left" />
      <div className="hero-orb hero-orb-right" />

      <div className="avatar">YN</div>

      <div className="available">
        <span />
        Available for selected projects
      </div>

      <h1>
        Hi. I&apos;m <em>Your Name</em>
      </h1>

      <p>
        A software engineer who likes <strong>building things.</strong>
      </p>

      <div className="hero-links">
        <a href="mailto:hello@example.com" aria-label="Send email">
          ✉
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
        >
          in
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
        >
          ◉
        </a>

        <a className="work-button" href="#projects">
          View my work ↗
        </a>
      </div>
    </section>
  );
}