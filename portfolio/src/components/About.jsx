import { motion } from 'motion/react';
import './About.css';

export default function About() {
  const practiceItems = [
    {
      index: '01',
      title: 'Digital Platforms & Flagships',
      desc: 'Custom web applications, HR enterprise portals, and academic portfolio platforms engineered with meticulous atomic component structures.'
    },
    {
      index: '02',
      title: 'Design Systems & UI/UX',
      desc: 'Design token architecture, SF Pro and classical typographic hierarchies, accessible contrast thresholds, and cohesive multi-screen application flows.'
    },
    {
      index: '03',
      title: 'Creative Technology & Code',
      desc: 'Interactive React 19 frontends, Python data processing, Blender 3D asset integration, and lightweight responsive layouts built for durability.'
    }
  ];

  return (
    <section className="atelier-section border-atelier" id="profile">
      <div className="container">
        <div className="atelier-practice">
          <motion.div
            className="atelier-practice__col-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="atelier-kicker-tag block">Practice</span>
            <h2 className="atelier-section__title">What I Craft</h2>
          </motion.div>

          <div className="atelier-practice__col-grid">
            {practiceItems.map((item, idx) => (
              <motion.div
                key={item.index}
                className="atelier-practice__item group"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="atelier-practice__index font-mono">{item.index}</span>
                <h3 className="atelier-practice__name">{item.title}</h3>
                <p className="atelier-practice__desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
