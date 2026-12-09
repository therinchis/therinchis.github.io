import { motion } from 'motion/react';
import { TECH_STACK_DATA } from '../data/projectsData';
import './TechStack.css';

export default function TechStack() {
  return (
    <section className="atelier-section border-atelier" id="stack">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="atelier-section__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="atelier-kicker-tag block">Repertoire</span>
            <h2 className="atelier-section__title">Technical Repertoire</h2>
          </div>
          <p className="atelier-section__summary">
            Modern development engines, design system tools, and database frameworks utilized across production systems.
          </p>
        </motion.div>

        {/* Stack Categorized Columns */}
        <div className="atelier-stack-grid">
          {TECH_STACK_DATA.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              className="atelier-stack-col"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: groupIdx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="atelier-stack-col__head">
                <h3 className="atelier-stack-col__title">
                  <span className="atelier-stack-col__index font-mono">0{groupIdx + 1}.</span> {group.category}
                </h3>
              </div>

              <div className="atelier-stack-items">
                {group.items.map((item) => (
                  <div key={item.name} className="atelier-stack-item">
                    <div className="atelier-stack-item__icon-frame">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="atelier-stack-item__img"
                        loading="lazy"
                        decoding="async"
                        width="24"
                        height="24"
                      />
                    </div>
                    <div className="atelier-stack-item__text">
                      <span className="atelier-stack-item__name">{item.name}</span>
                      <span className="atelier-stack-item__role">{item.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
