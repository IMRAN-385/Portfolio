"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const email = "imranhimel385@gmail.com";
const phone = "+880 1712 345678";
const whatsapp = "+880 1712 345678";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  }

  return (
    <section id="contact" className="premium-contact">
      <p className="mono-label">LET&apos;S WORK TOGETHER</p>

      <motion.h2
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Have an idea?
        <br />
        <em>Let&apos;s talk.</em>
      </motion.h2>

      <p className="contact-description">
        I&apos;m always open to discussing a project, collaboration, or a
        frontend development opportunity.
      </p>

      <div className="contact-info-list">
        <div className="contact-info-item">
          <span className="contact-info-label">Email</span>
          <a href={`mailto:${email}`} className="contact-info-value">
            {email}
          </a>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-label">Phone</span>
          <a href={`tel:${phone}`} className="contact-info-value">
            {phone}
          </a>
        </div>
        <div className="contact-info-item">
          <span className="contact-info-label">WhatsApp</span>
          <a href={`https://wa.me/${whatsapp.replace(/\s+/g, "")}`} className="contact-info-value">
            {whatsapp}
          </a>
        </div>
      </div>

      <div className="contact-buttons">
        <button
          type="button"
          className="contact-copy"
          onClick={copyEmail}
          data-cursor="COPY"
        >
          {copied ? "EMAIL COPIED ✓" : "COPY EMAIL"}
        </button>

        <a
          href={`mailto:${email}`}
          className="contact-send"
          data-cursor="SAY HI"
        >
          SEND EMAIL ↗
        </a>
      </div>

      <div className="contact-socials">
        <a
          href="https://github.com/IMRAN-385"
          target="_blank"
          rel="noreferrer"
          data-cursor="GITHUB"
        >
          GitHub ↗
        </a>

        <a
          href="https://www.linkedin.com/in/imrankabir71"
          target="_blank"
          rel="noreferrer"
          data-cursor="LINKEDIN"
        >
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}