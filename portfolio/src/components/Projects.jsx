import { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../data/projectsData';
import './Projects.css';

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  if (dialog.open) {
    dialog.close();
  }
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalActiveSlide, setModalActiveSlide] = useState(0);
  const [slideAnnouncement, setSlideAnnouncement] = useState('');
  const dialogRef = useRef(null);
  const carouselTrackRef = useRef(null);
  const lastSettledSlideRef = useRef(0);
  const pendingTargetRef = useRef(null);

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
    const track = carouselTrackRef.current;
    if (!track) return;
    const slideEl = track.children[index];
    if (!slideEl) return;
    pendingTargetRef.current = index;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: slideEl.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  const stepModalSlide = useCallback((delta) => {
    if (!selectedProject || !selectedProject.galleryImages) return;
    const total = selectedProject.galleryImages.length;
    if (total <= 1) return;
    const baseIndex = pendingTargetRef.current ?? modalActiveSlide;
    const nextIdx = (baseIndex + delta + total) % total;
    setModalActiveSlide(nextIdx);
    scrollToSlide(nextIdx);
  }, [selectedProject, modalActiveSlide, scrollToSlide]);

  const handleModalPrev = useCallback(() => stepModalSlide(-1), [stepModalSlide]);
  const handleModalNext = useCallback(() => stepModalSlide(1), [stepModalSlide]);

  const handleCloseModal = useCallback(() => {
    closeTopLayer(dialogRef.current);
  }, []);

  const handleNativeClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      setSelectedProject(null);
      setSlideAnnouncement('');
      return;
    }
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0 && supportsTopLayerExit()) {
      Promise.allSettled(animations.map((a) => a.finished)).then(() => {
        if (!dialog.open) {
          setSelectedProject(null);
          setSlideAnnouncement('');
        }
      });
    } else {
      setSelectedProject(null);
      setSlideAnnouncement('');
    }
  }, []);

  // Open native top-layer modal when a project is selected
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
      if (carouselTrackRef.current) {
        carouselTrackRef.current.scrollLeft = 0;
      }
      lastSettledSlideRef.current = 0;
      pendingTargetRef.current = null;
    }
  }, [selectedProject]);

  // Native cancel animation + Safari closedBy light-dismiss fallback + arrow navigation
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e) => {
      e.preventDefault();
      closeTopLayer(dialog);
    };
    dialog.addEventListener('cancel', handleCancel);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = dialog.open && outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && dialog.open && outside(e)) {
          closeTopLayer(dialog);
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      cleanupPointer();
    };
  }, []);

  // Keyboard ArrowLeft / ArrowRight navigation inside open modal
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handleModalPrev();
      if (e.key === 'ArrowRight') handleModalNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, handleModalPrev, handleModalNext]);

  // Sync active marker & polite slide announcements with native carousel scroll
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!selectedProject || !track) return;
    const slides = selectedProject.galleryImages || [];
    if (slides.length <= 1) return;

    const getNearestSlideIndex = () => {
      const children = Array.from(track.children);
      if (children.length === 0) return 0;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let nearestIdx = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });
      return nearestIdx;
    };

    let rafId = null;
    let settleTimer = null;
    const supportsScrollEnd = 'onscrollend' in window;

    const handleSettle = () => {
      const settledIdx = getNearestSlideIndex();
      pendingTargetRef.current = null;
      setModalActiveSlide(settledIdx);
      if (settledIdx !== lastSettledSlideRef.current) {
        lastSettledSlideRef.current = settledIdx;
        setSlideAnnouncement(`Slide ${settledIdx + 1} of ${slides.length}`);
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null && rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          const nearest = getNearestSlideIndex();
          setModalActiveSlide((prev) => (prev === nearest ? prev : nearest));
        });
      }
      if (!supportsScrollEnd) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettle, 120);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [selectedProject]);

  const handleOpenProject = (project) => {
    setModalActiveSlide(0);
    setSlideAnnouncement('');
    setSelectedProject(project);
  };

  const handleCardKeyDown = (e, project) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenProject(project);
    }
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
              role="button"
              tabIndex={0}
              aria-label={`View details for ${heroProject.title}`}
              onClick={() => handleOpenProject(heroProject)}
              onKeyDown={(e) => handleCardKeyDown(e, heroProject)}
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
                role="button"
                tabIndex={0}
                aria-label={`View details for ${project.title}`}
                onClick={() => handleOpenProject(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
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

      {/* Native Top-Layer Modal Dialog (Modern Web Guidance Compliant) */}
      <dialog
        ref={dialogRef}
        className="atelier-modal"
        closedby="any"
        aria-labelledby={selectedProject ? 'modal-title' : undefined}
        onClose={handleNativeClose}
      >
        {selectedProject && (
          <div className="atelier-modal__dialog">
            {/* Modal Header */}
            <div className="atelier-modal__header">
              <div className="atelier-modal__header-text">
                <span className="atelier-modal__category">{selectedProject.categoryLabel} / {selectedProject.year}</span>
                <h1 id="modal-title" className="atelier-modal__title">{selectedProject.title}</h1>
              </div>
              <button
                type="button"
                className="atelier-modal__close-btn"
                onClick={handleCloseModal}
                aria-label="Close project details"
                autoFocus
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
                  </div>

                  <p className="visually-hidden" role="status" aria-live="polite">
                    {slideAnnouncement}
                  </p>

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
                  <h2 className="atelier-modal__section-heading">Project Context &amp; Narrative</h2>
                  <p className="atelier-modal__paragraph">{selectedProject.fullStory}</p>

                  <h2 className="atelier-modal__section-heading">Key Engineering Highlights</h2>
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
        )}
      </dialog>
    </section>
  );
}
