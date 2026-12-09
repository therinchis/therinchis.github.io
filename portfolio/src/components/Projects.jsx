import { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../data/projectsData';
import './Projects.css';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalActiveSlide, setModalActiveSlide] = useState(0);
  const carouselTrackRef = useRef(null);

  const categories = [
    { id: 'all', label: 'All Projects', count: PROJECTS_DATA.length },
    { id: 'uiux', label: 'UI/UX & Systems', count: PROJECTS_DATA.filter((p) => p.category === 'uiux').length },
    { id: 'sports', label: 'Visuals & Identity', count: PROJECTS_DATA.filter((p) => p.category === 'sports').length },
    { id: '3d', label: '3D & Environments', count: PROJECTS_DATA.filter((p) => p.category === '3d').length },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const heroProject = filteredProjects[0];
  const gridProjects = filteredProjects.slice(1);

  const scrollToSlide = useCallback((index) => {
    if (carouselTrackRef.current) {
      const slideEl = carouselTrackRef.current.children[index];
      if (slideEl) {
        slideEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, []);

  const stepModalSlide = useCallback((delta) => {
    if (!selectedProject || !selectedProject.galleryImages) return;
    const total = selectedProject.galleryImages.length;
    const nextIdx = (modalActiveSlide + delta + total) % total;
    setModalActiveSlide(nextIdx);
    scrollToSlide(nextIdx);
  }, [selectedProject, modalActiveSlide, scrollToSlide]);

  const handleModalPrev = useCallback(() => stepModalSlide(-1), [stepModalSlide]);
  const handleModalNext = useCallback(() => stepModalSlide(1), [stepModalSlide]);

  // Keyboard navigation & body scroll lock for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft' && selectedProject) {
        handleModalPrev();
      }
      if (e.key === 'ArrowRight' && selectedProject) {
        handleModalNext();
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, handleModalPrev, handleModalNext]);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setModalActiveSlide(0);
  };

  return (
    <section className="atelier-section border-atelier" id="work">
      <div className="container">
        {/* Section Header & Repertoire Filter */}
        <motion.div
          className="atelier-section__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="atelier-kicker-tag block">Curated Archive</span>
            <h2 className="atelier-section__title">Selected Projects</h2>
          </div>
          <div className="atelier-section__header-meta">
            <p className="atelier-section__summary">
              A monograph of enterprise HR platforms, mobile flight booking experiences, kinetic sports posters, and spatial 3D environments.
            </p>

            {/* Category Filter Pills */}
            <div className="atelier-filters" role="tablist" aria-label="Project classifications">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`atelier-filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="atelier-filter-pill__count">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Flow */}
        <div className="atelier-projects">
          {/* Featured Case 01: Hero Project Display */}
          {heroProject && (
            <motion.article
              className="atelier-hero-case group"
              onClick={() => handleOpenProject(heroProject)}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="atelier-hero-case__media-wrap">
                <div className="atelier-card-scrim" aria-hidden="true" />
                <img
                  src={heroProject.coverImage}
                  alt={heroProject.title}
                  className="atelier-hero-case__img"
                  loading="lazy"
                  decoding="async"
                />

                {/* Slides Count Badge */}
                <div className="atelier-hero-case__badge">
                  <Layers size={13} />
                  <span>{heroProject.galleryImages ? heroProject.galleryImages.length : 1} Slides</span>
                </div>

                {/* Bottom-right Hover Reveal Pill */}
                <div className="atelier-card-hover-pill" aria-hidden="true">
                  <span>Explore Project</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              <div className="atelier-hero-case__info">
                <div className="atelier-hero-case__col-meta">
                  <span className="atelier-hero-case__index">{heroProject.num} / {heroProject.categoryLabel}</span>
                  <h3 className="atelier-hero-case__heading">
                    <span>{heroProject.title}</span>
                    <ArrowUpRight className="atelier-card-arrow" size={20} />
                  </h3>
                </div>

                <div className="atelier-hero-case__col-desc">
                  <p className="atelier-hero-case__text">{heroProject.shortDesc}</p>
                </div>

                <div className="atelier-hero-case__col-foot font-mono">
                  <div>{heroProject.role}</div>
                  <div>{heroProject.year}</div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Subsequent Projects: Balanced 2-Column Editorial Grid */}
          <div className="atelier-grid-cases">
            {gridProjects.map((project, pIdx) => (
              <motion.article
                key={project.id}
                className="atelier-card-case group"
                onClick={() => handleOpenProject(project)}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: (pIdx % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="atelier-card-case__media-wrap">
                  <div className="atelier-card-scrim" aria-hidden="true" />
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="atelier-card-case__img"
                    loading="lazy"
                    decoding="async"
                  />

                  {project.galleryImages && project.galleryImages.length > 1 && (
                    <div className="atelier-card-case__badge">
                      <Layers size={12} />
                      <span>{project.galleryImages.length} Slides</span>
                    </div>
                  )}

                  {/* Bottom-right Hover Reveal Pill */}
                  <div className="atelier-card-hover-pill" aria-hidden="true">
                    <span>Explore Project</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>

                <div className="atelier-card-case__info">
                  <div className="atelier-card-case__header">
                    <h3 className="atelier-card-case__title">
                      <span>{project.title}</span>
                      <ArrowUpRight className="atelier-card-arrow" size={17} />
                    </h3>
                    <span className="atelier-card-case__year font-mono">{project.year}</span>
                  </div>

                  <p className="atelier-card-case__desc">{project.shortDesc}</p>

                  <div className="atelier-card-case__meta font-mono">
                    <span>{project.role}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Web Guidance Compliant Carousel Modal Dialog */}
      {selectedProject && (
        <div
          className="atelier-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="atelier-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="atelier-modal__header">
              <div>
                <span className="atelier-modal__category">{selectedProject.categoryLabel} / {selectedProject.year}</span>
                <h2 id="modal-title" className="atelier-modal__title">{selectedProject.title}</h2>
              </div>
              <button
                className="atelier-modal__close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="atelier-modal__body">
              {/* Carousel Component (Modern Web Guidance: Scroll-Snap & Nav Controls) */}
              {selectedProject.galleryImages && selectedProject.galleryImages.length > 0 && (
                <section
                  className="atelier-carousel"
                  aria-roledescription="carousel"
                  aria-label={`${selectedProject.title} gallery slides`}
                >
                  <div className="atelier-carousel__viewport">
                    <div
                      className="atelier-carousel__track"
                      ref={carouselTrackRef}
                      tabIndex={0}
                      role="group"
                      aria-label="Project images"
                    >
                      {selectedProject.galleryImages.map((img, idx) => (
                        <div
                          key={idx}
                          role="group"
                          aria-roledescription="slide"
                          aria-label={`${idx + 1} of ${selectedProject.galleryImages.length}`}
                          className={`atelier-carousel__slide ${idx === modalActiveSlide ? 'is-active' : ''}`}
                        >
                          <img
                            src={img.url}
                            alt={img.caption || `${selectedProject.title} slide ${idx + 1}`}
                            className="atelier-carousel__img"
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            fetchPriority={idx === 0 ? 'high' : 'low'}
                          />
                          {img.caption && (
                            <div className="atelier-carousel__caption">
                              <span>{img.caption}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Carousel Nav Arrows */}
                    {selectedProject.galleryImages.length > 1 && (
                      <div className="atelier-carousel__arrows">
                        <button
                          type="button"
                          className="atelier-carousel__arrow atelier-carousel__arrow--prev"
                          onClick={handleModalPrev}
                          aria-label="Previous slide"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          type="button"
                          className="atelier-carousel__arrow atelier-carousel__arrow--next"
                          onClick={handleModalNext}
                          aria-label="Next slide"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Marker Dot Controls (WCAG 2.5.8 compliant >= 24px tap area) */}
                  {selectedProject.galleryImages.length > 1 && (
                    <nav className="atelier-carousel__markers" aria-label="Select slide">
                      {selectedProject.galleryImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`atelier-carousel__dot ${idx === modalActiveSlide ? 'is-current' : ''}`}
                          aria-label={`Go to slide ${idx + 1}`}
                          aria-current={idx === modalActiveSlide ? 'true' : 'false'}
                          onClick={() => {
                            setModalActiveSlide(idx);
                            scrollToSlide(idx);
                          }}
                        />
                      ))}
                    </nav>
                  )}
                </section>
              )}

              {/* Monograph Narrative & Specifications Grid */}
              <div className="atelier-modal__grid">
                <div className="atelier-modal__narrative">
                  <h4 className="atelier-modal__section-heading">Project Context &amp; Narrative</h4>
                  <p className="atelier-modal__paragraph">{selectedProject.fullStory}</p>

                  <h4 className="atelier-modal__section-heading">Key Engineering Highlights</h4>
                  <ul className="atelier-modal__highlights">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="atelier-modal__sidebar">
                  <div className="atelier-modal__spec-item">
                    <span className="atelier-modal__spec-lbl">Role</span>
                    <span className="atelier-modal__spec-val">{selectedProject.role}</span>
                  </div>
                  <div className="atelier-modal__spec-item">
                    <span className="atelier-modal__spec-lbl">Affiliation</span>
                    <span className="atelier-modal__spec-val">{selectedProject.client}</span>
                  </div>
                  <div className="atelier-modal__spec-item">
                    <span className="atelier-modal__spec-lbl">Disciplines</span>
                    <div className="atelier-modal__tags">
                      {selectedProject.tags.map((t, i) => (
                        <span key={i} className="atelier-modal__tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  {selectedProject.link && (
                    <div className="atelier-modal__spec-item pt-2">
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="atelier-btn atelier-btn--primary"
                      >
                        <span>{selectedProject.linkLabel || 'Open Live Project'}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
