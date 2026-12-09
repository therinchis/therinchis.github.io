import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import './Navbar.css';

const NAV_MENUS = {
  work: {
    label: 'Work',
    href: '#work',
    columns: [
      {
        title: 'Selected Works',
        items: [
          { name: 'Explore All Projects', href: '#work', isPrimary: true },
          { name: 'Website Psikotes SDM UPJ', href: '#work', desc: 'Enterprise HR Assessment Platform' },
          { name: 'Penum GO', href: '#work', desc: 'Mobile Airline Flight Booking Experience' },
          { name: 'Dynamic Sports & Athletic Posters', href: '#work', desc: 'Matchday Visual Identity & Kinetic Typography' },
          { name: 'OilKu Mobile Platform', href: '#work', desc: 'Household Bio-Oil Recycling System' },
          { name: 'Nusaquest 3D World', href: '#work', desc: 'Spatial Archipelago & Cultural Game' },
          { name: 'Global Career & Institutional Visuals', href: '#work', desc: 'International Webinar & Campus Identity' },
        ]
      },
      {
        title: 'Focus Disciplines',
        items: [
          { name: 'UI/UX & Platform Design', href: '#work' },
          { name: 'Design Systems & Component Specs', href: '#work' },
          { name: 'Athletic Posters & Photo Compositing', href: '#work' },
          { name: 'Spatial 3D & Environment Modeling', href: '#work' },
          { name: 'Event Branding & Editorial Typography', href: '#work' },
        ]
      },
      {
        title: 'Quick Actions',
        items: [
          { name: 'View on Behance', href: 'https://behance.net/rayhanchristian3', external: true },
          { name: 'Figma Prototype (Penum GO)', href: 'https://www.figma.com/proto/GdsckI1U7C9s13re0EqbQC/Penum-Go?page-id=4%3A51&node-id=765-759&p=f&viewport=-1785%2C-682%2C0.04&t=Xu8J5oHeUsHS0azg-1&scaling=min-zoom&content-scaling=fixed', external: true },
          { name: 'Figma Prototype (OilKu)', href: 'https://www.figma.com/proto/E3LGiRf8K56L3tMwGTtRFV/Cosmos_Technology-for-Enviroment_OilKu?node-id=17-737&p=f&t=njEDIzVOs6w9Uxws-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=17%3A737', external: true },
        ]
      }
    ]
  },
  profile: {
    label: 'Profile',
    href: '#profile',
    columns: [
      {
        title: 'Core Practice',
        items: [
          { name: 'What I Craft Overview', href: '#profile', isPrimary: true },
          { name: 'Digital Platforms & Flagships', href: '#profile', desc: 'High-density enterprise portals & web architectures' },
          { name: 'Design Systems & UI/UX', href: '#profile', desc: 'Rigorous token hierarchies & accessible atomic flows' },
          { name: 'Creative Technology & Code', href: '#profile', desc: 'React 19, Python, and Blender 3D integration' },
        ]
      },
      {
        title: 'Academic & Origin',
        items: [
          { name: 'Universitas Pembangunan Jaya', href: '#profile', desc: 'Based in Jakarta, Indonesia' },
        ]
      },
      {
        title: 'Design Philosophy',
        items: [
          { name: 'Typographic Restraint', href: '#profile' },
          { name: 'Empathetic Human Utility', href: '#profile' },
          { name: 'Production-Grade Durability', href: '#profile' },
        ]
      }
    ]
  },
  recognition: {
    label: 'Recognition',
    href: '#recognition',
    columns: [
      {
        title: 'Honors & Awards',
        items: [
          { name: 'Recognition Overview', href: '#recognition', isPrimary: true },
          { name: 'ESC 2026 — 1st Place Winner', href: '#recognition', desc: 'National English Essay Competition at UNS' },
          { name: 'SEMNASLIT 2025 Best Presenter', href: '#recognition', desc: 'First Place Award for Machine Learning Research' },
          { name: 'Hackfest 2025 Finalist', href: '#recognition', desc: 'International UI/UX Design Competition' },
        ]
      },
      {
        title: 'Academic Papers',
        items: [
          { name: 'Ethical AI & Algorithmic Fairness', href: '#recognition', desc: 'Hybrid debiasing ML pipeline with Explainable AI' },
          { name: 'Machine Learning Salary Prediction', href: '#recognition', desc: 'Linear Regression & Decision Tree modeling' },
          { name: 'OilKu Household Bio-Oil Recycling', href: '#recognition', desc: 'Empathetic gamification UX system' },
        ]
      },
      {
        title: 'Institutions',
        items: [
          { name: 'ESC 2026 LinkedIn Announcement', href: 'https://www.linkedin.com/posts/rayhan-christian-57b4b5366_ethicalai-algorithmicfairness-machinelearning-activity-7533796470576246784-89XV', external: true },
          { name: 'SEMNASLIT LinkedIn Publication', href: 'https://www.linkedin.com/posts/rayhan-christian-57b4b5366_umj-machinelearning-semnaslit-activity-7388957462139289600-mkx0?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFrXr-8BtWV9T5Ny8reJdbHow993JQUTkuM', external: true },
          { name: 'Universitas Sebelas Maret (UNS)', href: '#recognition' },
          { name: 'Universitas Muhammadiyah Jakarta', href: '#recognition' },
          { name: 'Universitas Ciputra Surabaya', href: '#recognition' },
        ]
      }
    ]
  },
  stack: {
    label: 'Toolchain',
    href: '#stack',
    columns: [
      {
        title: 'Design & Spatial Tools',
        items: [
          { name: 'Technical Repertoire', href: '#stack', isPrimary: true },
          { name: 'Figma', href: '#stack', desc: 'UI/UX & Design Token Architecture' },
          { name: 'Adobe Photoshop', href: '#stack', desc: 'Athletic Posters & Photo Compositing' },
          { name: 'Adobe Illustrator', href: '#stack', desc: 'Vector Systems & Visual Identity' },
          { name: 'Blender 3D', href: '#stack', desc: 'Spatial Modeling & Environment Lighting' },
        ]
      },
      {
        title: 'Engineering & Code Stack',
        items: [
          { name: 'React 19 & Modern JavaScript', href: '#stack', desc: 'Component architectures & ESNext logic' },
          { name: 'Python', href: '#stack', desc: 'Machine learning data processing' },
          { name: 'HTML5 & Semantic CSS3', href: '#stack', desc: 'Modern responsive & scroll-driven layout' },
          { name: 'Laravel & MySQL', href: '#stack', desc: 'Backend systems & relational databases' },
        ]
      },
      {
        title: 'Workflow & Tooling',
        items: [
          { name: 'VS Code Environment', href: '#stack' },
          { name: 'Git & GitHub Version Control', href: '#stack' },
          { name: 'Vite High-Speed Bundler', href: '#stack' },
        ]
      }
    ]
  },
  contact: {
    label: 'Contact',
    href: '#contact',
    columns: [
      {
        title: 'Direct Inquiries',
        items: [
          { name: 'Start a Conversation', href: '#contact', isPrimary: true },
          { name: 'Rayhanchristian@gmail.com', href: 'mailto:Rayhanchristian@gmail.com' },
          { name: 'Open for 2026 Opportunities', href: '#contact', desc: 'Internships & design engineering commissions' },
        ]
      },
      {
        title: 'Social & Repositories',
        items: [
          { name: 'LinkedIn Profile', href: 'https://linkedin.com/in/rayhanchristian', external: true },
          { name: 'GitHub Repositories', href: 'https://github.com/therinchis', external: true },
          { name: 'Behance Visual Showcase', href: 'https://behance.net/rayhanchristian3', external: true },
        ]
      },
      {
        title: 'Studio Coordinates',
        items: [
          { name: 'Jakarta, Indonesia', href: '#contact' },
          { name: 'Timezone: UTC+7 (WIB)', href: '#contact' },
          { name: 'Universitas Pembangunan Jaya', href: '#contact' },
        ]
      }
    ]
  }
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenuKey, setActiveMenuKey] = useState(null);
  const closeTimeoutRef = useRef(null);
  const navContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard accessibility: Escape closes dropdown
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenuKey(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnterTrigger = (key) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setActiveMenuKey(key);
  };

  const handleMouseLeaveNav = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenuKey(null);
    }, 150);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveMenuKey(null);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeMenuData = activeMenuKey ? NAV_MENUS[activeMenuKey] : null;

  return (
    <>
      <header
        className={`atelier-header ${scrolled ? 'atelier-header--scrolled' : ''}`}
        ref={navContainerRef}
        onMouseLeave={handleMouseLeaveNav}
      >
        <div className="container atelier-header__inner">
          {/* Brand - Clean without ATELIER */}
          <a
            href="#"
            className="atelier-header__brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Rayhan Christian Home"
          >
            <span className="atelier-header__name">Rayhan Christian</span>
          </a>

          {/* Central Navigation with Apple-Style Hover Triggers */}
          <nav className="atelier-header__nav" aria-label="Main Navigation">
            {Object.entries(NAV_MENUS).map(([key, item]) => {
              const isActive = activeMenuKey === key;
              return (
                <div
                  key={key}
                  className="atelier-header__nav-item"
                  onMouseEnter={() => handleMouseEnterTrigger(key)}
                >
                  <a
                    href={item.href}
                    className={`atelier-header__link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-expanded={isActive}
                    aria-haspopup="true"
                  >
                    <span>{item.label}</span>
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Connect Action CTA */}
          <div className="atelier-header__actions">
            <a
              href="#contact"
              className="atelier-header__connect-btn"
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              <span>Connect</span>
              <ArrowUpRight size={14} className="atelier-header__connect-arrow" />
            </a>
          </div>
        </div>

        {/* Apple-Style Smooth Dropdown Panel */}
        <AnimatePresence>
          {activeMenuData && (
            <motion.div
              key={activeMenuKey}
              className="atelier-megamenu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
              }}
              onMouseLeave={handleMouseLeaveNav}
            >
              <div className="container atelier-megamenu__inner">
                <div className="atelier-megamenu__grid">
                  {activeMenuData.columns.map((col, idx) => (
                    <div key={idx} className="atelier-megamenu__col">
                      <span className="atelier-megamenu__col-title font-mono">
                        {col.title}
                      </span>
                      <ul className="atelier-megamenu__list">
                        {col.items.map((sub, sIdx) => (
                          <li key={sIdx} className="atelier-megamenu__item">
                            {sub.external ? (
                              <a
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="atelier-megamenu__link atelier-megamenu__link--external group"
                                onClick={() => setActiveMenuKey(null)}
                              >
                                <span>{sub.name}</span>
                                <ArrowUpRight size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                              </a>
                            ) : (
                              <a
                                href={sub.href}
                                className={`atelier-megamenu__link ${sub.isPrimary ? 'atelier-megamenu__link--primary' : ''} group`}
                                onClick={(e) => handleNavClick(e, sub.href)}
                              >
                                <span className="atelier-megamenu__link-text">{sub.name}</span>
                                {sub.desc && (
                                  <span className="atelier-megamenu__link-desc font-sans">
                                    {sub.desc}
                                  </span>
                                )}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Backdrop Scrim Overlay when mega-menu is active */}
      <AnimatePresence>
        {activeMenuData && (
          <motion.div
            className="atelier-megamenu__scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveMenuKey(null)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
