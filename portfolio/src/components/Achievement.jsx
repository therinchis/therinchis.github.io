import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data/projectsData';
import './Achievement.css';

export default function Achievement() {
  return (
    <section className="atelier-section border-atelier" id="recognition">
      <div className="container">
        {/* Header */}
        <motion.div
          className="atelier-section__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="atelier-kicker-tag block">Honors &amp; Citations</span>
            <h2 className="atelier-section__title">Recognition &amp; Publications</h2>
          </div>
          <div className="atelier-recognition__timeline font-mono text-xs uppercase tracking-caps text-on-surface-variant">
            2025 to 2026
          </div>
        </motion.div>

        {/* Archival Citation Rows */}
        <div className="atelier-table">
          {ACHIEVEMENTS_DATA.map((item, index) => (
            <motion.div
              key={index}
              className="atelier-table__row group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="atelier-table__col-year font-mono">
                {item.year}
              </div>
              <div className="atelier-table__col-title">
                <span className="atelier-table__event group-hover:translate-x-1 transition-transform">
                  {item.event}
                </span>
                <span className="atelier-table__desc">
                  {item.title}: "{item.paperTitle}"
                </span>
              </div>
              <div className="atelier-table__col-org">
                {item.org}
              </div>
              <div className="atelier-table__col-status">
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="atelier-table__link"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="atelier-table__badge font-mono">{item.roleBadge}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
