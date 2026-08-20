"use client";

import { motion } from "framer-motion";

export default function PremiumNavbar() {
  const links = [
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      className="premium-navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.7 }}
    >
      <a className="premium-brand" href="#home" data-cursor="HOME">
        <span className="premium-logo" aria-hidden="true">
          <span className="premium-logo-inner">I.K</span>
        </span>

        <span className="premium-brand-text">
          <strong>IMRAN</strong>
          <small>KABIR</small>
        </span>
      </a>

      <nav>
        {links.map((link) => (
          <a href={link.href} key={link.href} data-cursor={link.label.toUpperCase()}>
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="/public/Resume_Imran_Kabir_Full_Stack_Developer.pdf"
        download
        className="nav-resume"
        data-cursor="DOWNLOAD"
      >
        Resume ↘
      </a>
    </motion.header>
  );
}