const tools: string[] = [
  "⚛",
  "▲",
  "◈",
  "V",
  "◐",
  "JS",
  "TS",
  "◉",
];

export default function StatGrid() {
  return (
    <section className="stats-grid" aria-label="Personal statistics">
      <article className="stat-card location-card">
        <p>◉ Boston, MA → Menlo Park, CA</p>
        <div className="globe" />
      </article>

      <article className="stat-card scratch-card">
        <p>✋ Scratch Me</p>
        <strong>
          Keep learning.
          <br />
          Keep creating.
        </strong>
      </article>

      <article className="stat-card activity-card">
        <p>♜ Activity</p>

        <div className="heatmap">
          {Array.from({ length: 25 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </article>

      <div className="metrics">
        <article className="stat-card metric-card">
          <p>☕ Coffees Drank</p>
          <strong>1,475</strong>
        </article>

        <article className="stat-card metric-card">
          <p>◷ Hours Coding</p>
          <strong>5,900</strong>
        </article>
      </div>

      <article className="stat-card last-played-card">
        <p>▣ Last Played</p>
        <small>THE WAVE — your favourite artist</small>
      </article>

      <article className="stat-card favorite-tool-card">
        <p>♥ Fav Tool</p>
        <small>Neovim</small>
      </article>

      <article className="stat-card connect-card">
        <p>⌁ Connect</p>

        <a href="mailto:hello@example.com">✉ Email</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          in LinkedIn
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer">
          ◉ GitHub
        </a>
      </article>

      <article className="stat-card tools-card">
        <p>⌘ Tools</p>

        <div className="tool-icons">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </article>
    </section>
  );
}