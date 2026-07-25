"use client";

import { motion } from "framer-motion";

const tools = ["React", "Next.js", "TypeScript", "Tailwind", "MongoDB", "Figma"];

export default function BentoGrid() {
  return (
    <section className="premium-bento">
      <motion.article
        className="bento-card bento-location"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="mono-label">01 / LOCATION</p>
        <div className="bento-globe" />
        <h3>Chattogram, Bangladesh</h3>
        <span>Working remotely worldwide.</span>
      </motion.article>

      <motion.article
        className="bento-card bento-focus"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        viewport={{ once: true }}
      >
        <p className="mono-label">02 / CURRENT FOCUS</p>
        <h3>
          Design systems
          <br />
          <em>&</em> useful products.
        </h3>
        <span>Six months of deliberate practice.</span>
      </motion.article>

      <motion.article
        className="bento-card bento-tools"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        viewport={{ once: true }}
      >
        <p className="mono-label">03 / TOOLBOX</p>

        <div className="bento-tools-list">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </motion.article>

      <motion.article
        className="bento-card bento-play"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
        viewport={{ once: true }}
      >
        <p className="mono-label">04 / OFF SCREEN</p>
        <h3>Football.</h3>
        <span>Movement, teamwork, and clear thinking.</span>
      </motion.article>
    </section>
  );
}