import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailLinkRef = useRef(null);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('Rayhanchristian@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  useEffect(() => {
    const el = emailLinkRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = 'translate(0px, 0px)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    };

    const handleMouseEnter = () => {
      el.style.transition = 'none';
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <section className="atelier-section border-atelier" id="contact">
      <div className="container">
        <motion.div
          className="atelier-contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="atelier-kicker-tag block">Start a Conversation</span>
          <h2 className="atelier-contact__title">
            Have an ambitious project in mind? Let us work together.
          </h2>

          <p className="atelier-contact__desc">
            Currently accepting select internship positions and engineering commissions for 2026. Whether you are launching an institutional platform, formulating an atomic design system, or crafting an interactive web experience, I would love to connect.
          </p>

          <div className="atelier-contact__action-group">
            <a
              ref={emailLinkRef}
              href="mailto:Rayhanchristian@gmail.com"
              className="atelier-contact__email-link group"
            >
              <span>Rayhanchristian@gmail.com</span>
              <ArrowUpRight
                size={24}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <button
              className="atelier-btn atelier-btn--secondary atelier-contact__copy-btn"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Address Copied' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="atelier-contact__colophon">
            <div className="atelier-contact__colophon-block">
              <span className="atelier-contact__colophon-lbl font-mono">Location</span>
              <span className="atelier-contact__colophon-val">Jakarta, Indonesia</span>
            </div>

            <div className="atelier-contact__colophon-block">
              <span className="atelier-contact__colophon-lbl font-mono">Timezone</span>
              <span className="atelier-contact__colophon-val font-mono">UTC+7 (WIB)</span>
            </div>

            <div className="atelier-contact__colophon-block">
              <span className="atelier-contact__colophon-lbl font-mono">Online</span>
              <div className="atelier-contact__links">
                <a
                  href="https://linkedin.com/in/rayhanchristian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-contact__link-item"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://github.com/therinchis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-contact__link-item"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://behance.net/rayhanchristian3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-contact__link-item"
                >
                  <span>Behance</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            <div className="atelier-contact__colophon-block">
              <span className="atelier-contact__colophon-lbl font-mono">Colophon</span>
              <span className="atelier-contact__colophon-sub">Set in Newsreader and Hanken Grotesk</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
