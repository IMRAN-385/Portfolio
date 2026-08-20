"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function ParticleDots() {
  const dots = Array.from({ length: 70 });

  return (
    <div className="particle-field" aria-hidden="true">
      {dots.map((_, index) => (
        <span
          className="dot"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 61) % 100}%`,
            animationDelay: `${(index % 8) * -0.8}s`,
            animationDuration: `${5 + (index % 6)}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function PremiumHero() {
  return (
    <section id="home" className="premium-hero">
      <ParticleDots />

      <div className="hero-grid" />
      <div className="hero-noise" />

      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <div className="hero-meta hero-meta-left">
        <span>BASED IN</span>
        <strong>CHATTOGRAM, BD</strong>
      </div>

      <div className="hero-meta hero-meta-right">
        <span>LOCAL TIME</span>
        <strong>GMT +06:00</strong>
      </div>

      <div className="hero-photo-wrap">
        <Image
          src="/images/profile/photo_6280403623678251701_y.jpg"
          alt="Imran Kabir"
          width={150}
          height={150}
          className="hero-photo"
          priority
        />

        <span className="hero-status">
          <i />
          AVAILABLE
        </span>
      </div>

      <p className="hero-kicker">
        FRONTEND DEVELOPER / DESIGN ENGINEER
      </p>

      <h1>
        <span className="hero-word-mask">
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            IMRAN KABIR
          </motion.span>
        </span>
      </h1>

      <div className="hero-bottom">
        <p>
          I craft thoughtful interfaces,
          <br />
          modern products, and useful experiences.
        </p>

        <div className="hero-cta-group">
          <a
            href="/public/Resume_Imran_Kabir_Full_Stack_Developer.pdf"
            download
            className="hero-cta lime-cta"
            data-cursor="DOWNLOAD RESUME"
          >
            Download  <span>↘</span>
          </a>

          <a
            href="#projects"
            className="hero-cta ghost-cta"
            data-cursor="VIEW WORK"
          >
            Selected Work <span>↗</span>
          </a>

          <a
            href="mailto:imranhimel385@gmail.com"
            className="hero-cta ghost-cta"
            data-cursor="SAY HI"
          >
            Let&apos;s Talk <span>↗</span>
          </a>
        </div>
      </div>

      <div className="skills-ticker">
        <div className="ticker-track">
          <span>REACT <i>✦</i></span>
          <span>NEXT.JS <i>✦</i></span>
          <span>TYPESCRIPT <i>✦</i></span>
          <span>TAILWIND <i>✦</i></span>
          <span>FRAMER MOTION <i>✦</i></span>
          <span>MONGODB <i>✦</i></span>
          <span>REACT <i>✦</i></span>
          <span>NEXT.JS <i>✦</i></span>
          <span>TYPESCRIPT <i>✦</i></span>
          <span>TAILWIND <i>✦</i></span>
        </div>
      </div>
    </section>
  );
}