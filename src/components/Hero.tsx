"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-inner">
        <div className="hero-stage">
          <motion.span
            className="hero-bg-word"
            aria-hidden="true"
            initial={false}
            animate={{ opacity: 0.085, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.bgWord}
          </motion.span>

          <motion.figure
            className="hero-portrait-frame"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={PROFILE.portraitSrc} alt={PROFILE.portraitAlt} />
          </motion.figure>
        </div>

        <motion.h1
          className="hero-name"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROFILE.displayFirst} {PROFILE.displayLast}
        </motion.h1>

        <motion.p
          className="hero-role"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROFILE.roleTitle}
        </motion.p>

        <motion.p
          className="hero-intro"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROFILE.heroIntro}
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn-primary" href="#work">
            Explore My Work
          </a>
          <a className="btn" href="#contact">
            Get In Touch
          </a>
        </motion.div>

        <a className="hero-scroll" href="#about" aria-label="Scroll to About section">
          <span>Scroll</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
