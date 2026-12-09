import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import './Hero.css';

export default function Hero() {
  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section className="atelier-hero" id="hero">
      <div className="container">
        <motion.div
          className="atelier-hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Kicker with hairline accent */}
          <motion.p className="atelier-hero__kicker" variants={itemVariants}>
            <span className="atelier-hero__kicker-line" aria-hidden="true" />
            <span>UI/UX Designer, System Analyst &amp; Frontend Developer</span>
          </motion.p>

          {/* Editorial Display Heading */}
          <motion.h1 className="atelier-hero__title" variants={itemVariants}>
            Portofolio..
          </motion.h1>

          {/* Bio Narrative & Genuine Meta Column */}
          <motion.div className="atelier-hero__grid" variants={itemVariants}>
            <p className="atelier-hero__bio">
              Information Systems undergraduate at Universitas Pembangunan Jaya (Semester 4). I operate at the intersection of empirical research, empathetic human interface design, and clean frontend code, building digital artifacts with enduring typographic dignity.
            </p>

            <div className="atelier-hero__meta">
              <div className="atelier-hero__meta-item">
                <span className="atelier-hero__meta-lbl font-mono">Selected Archival</span>
                <span className="atelier-hero__meta-val font-mono">2024 to 2026</span>
              </div>
              <div className="atelier-hero__meta-item">
                <span className="atelier-hero__meta-lbl font-mono">Academic Affiliation</span>
                <span className="atelier-hero__meta-val">UPJ Information Systems</span>
              </div>
              <div className="atelier-hero__meta-item">
                <span className="atelier-hero__meta-lbl font-mono">Studio Base</span>
                <span className="atelier-hero__meta-val atelier-hero__meta-val--active">
                  <span className="atelier-hero__live-dot" aria-hidden="true" />
                  <span>Jakarta, Indonesia</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Action Triggers */}
          <motion.div className="atelier-hero__actions" variants={itemVariants}>
            <a
              href="#work"
              className="atelier-btn atelier-btn--primary"
              onClick={(e) => handleScrollTo(e, '#work')}
            >
              <span>Explore Selected Work</span>
              <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="atelier-btn atelier-btn--secondary"
              onClick={(e) => handleScrollTo(e, '#contact')}
            >
              <span>Start a Conversation</span>
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
