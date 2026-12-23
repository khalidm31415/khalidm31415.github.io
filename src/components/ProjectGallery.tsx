import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { PROJECTS, type PortfolioProject } from '../data/profileData';
import { TechChip } from './TechChip';

function StatusBadge({
  status,
  label,
}: {
  status: PortfolioProject['status'];
  label: string;
}) {
  const cls =
    status === 'live'
      ? 'status-pill status-pill-live'
      : status === 'wip'
        ? 'status-pill status-pill-wip'
        : 'status-pill status-pill-archived';

  return <span className={cls}>{label}</span>;
}

export function ProjectGallery() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [liveStatusText, setLiveStatusText] = useState('');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const settledIndexRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);

  const dialogTitleId = useId();

  const openProject = (project: PortfolioProject) => {
    setActiveProject(project);
    setSlideIndex(0);
    settledIndexRef.current = 0;
    pendingTargetRef.current = null;
    setLiveStatusText('');

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => {
      if (trackRef.current) {
        trackRef.current.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      }
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveProject(null);
      setLiveStatusText('');
    };

    dialog.addEventListener('close', handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const onBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dialog.close();
        }
      };
      dialog.addEventListener('click', onBackdropClick);
      cleanupFallback = () => dialog.removeEventListener('click', onBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, []);

  const getNearestIndex = useCallback((track: HTMLDivElement): number => {
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return 0;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track || !activeProject) return;
      const clamped = Math.max(0, Math.min(targetIdx, activeProject.slides.length - 1));
      const slideEl = track.children[clamped] as HTMLElement | undefined;
      if (!slideEl) return;

      pendingTargetRef.current = clamped;
      setSlideIndex(clamped);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetLeft = slideEl.offsetLeft - (track.clientWidth - slideEl.offsetWidth) / 2;
      track.scrollTo({
        left: targetLeft,
        behavior: prefersReduced ? ('instant' as ScrollBehavior) : 'smooth',
      });

      if (clamped === 0 && document.activeElement === prevBtnRef.current) {
        nextBtnRef.current?.focus();
      } else if (
        clamped === activeProject.slides.length - 1 &&
        document.activeElement === nextBtnRef.current
      ) {
        prevBtnRef.current?.focus();
      }
    },
    [activeProject]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !activeProject) return;

    let rafId = 0;
    let debounceTimer = 0;
    const total = activeProject.slides.length;
    const supportsScrollEnd = 'onscrollend' in (window as unknown as Record<string, unknown>);

    const onSettled = () => {
      const idx = getNearestIndex(track);
      pendingTargetRef.current = null;
      setSlideIndex(idx);
      if (idx !== settledIndexRef.current) {
        settledIndexRef.current = idx;
        setLiveStatusText(`Page ${idx + 1} of ${total}: ${activeProject.slides[idx]?.title ?? ''}`);
      }
    };

    const onScroll = () => {
      if (pendingTargetRef.current === null && !rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const idx = getNearestIndex(track);
          setSlideIndex((prev) => (prev === idx ? prev : idx));
        });
      }

      if (!supportsScrollEnd) {
        window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(onSettled, 140);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onSettled);
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', onSettled);
      }
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(debounceTimer);
    };
  }, [activeProject, getNearestIndex]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const base = pendingTargetRef.current ?? slideIndex;
      if (event.key === 'ArrowLeft' && base > 0) {
        event.preventDefault();
        scrollToSlide(base - 1);
      } else if (event.key === 'ArrowRight' && base < activeProject.slides.length - 1) {
        event.preventDefault();
        scrollToSlide(base + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, slideIndex, scrollToSlide]);

  const currentSlide = activeProject?.slides[slideIndex];

  return (
    <section aria-labelledby="projects-heading">
      <div className="section-header">
        <h2 id="projects-heading" className="section-title">
          Selected Works
        </h2>
        <span className="section-subtitle no-print">
          Select an item to browse screenshots and my role in each
        </span>
      </div>

      <div className="gallery-grid screen-only-gallery">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            className="gallery-tile"
            onClick={() => openProject(project)}
            aria-label={`Open ${project.shortName} screenshot gallery (${project.slides.length} pages)`}
          >
            <div className="gallery-thumb-wrap">
              <img
                className="gallery-thumb-img"
                src={project.thumbnail}
                alt={`${project.shortName} preview`}
                width={640}
                height={400}
                loading="lazy"
              />
              <div className="gallery-thumb-overlay" aria-hidden="true">
                <span className="gallery-overlay-pill">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.2" />
                    <rect x="14" y="3" width="7" height="7" rx="1.2" />
                    <rect x="14" y="14" width="7" height="7" rx="1.2" />
                    <rect x="3" y="14" width="7" height="7" rx="1.2" />
                  </svg>
                  <span>View {project.slides.length} screens</span>
                </span>
              </div>
            </div>

            <div className="gallery-tile-body">
              <div className="gallery-tile-footer">
                <span className="gallery-short-name">{project.shortName}</span>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>
              <p className="gallery-tagline">{project.tagline}</p>
            </div>

            <div className="gallery-tile-cta" aria-hidden="true">
              <span className="gallery-cta-label">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="7" width="14" height="12" rx="2" />
                  <path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2" />
                </svg>
                <span>View {project.slides.length} screens</span>
              </span>
              <span className="gallery-cta-arrow">→</span>
            </div>
          </button>
        ))}
      </div>

      {/* Print-only summary */}
      <div className="print-only-projects">
        <div className="print-project-list">
          {PROJECTS.map((project) => (
            <div key={project.id} className="print-project-item">
              <div>
                <strong>{project.fullName}</strong> ({project.period} · {project.statusLabel}
                {project.liveLabel ? ` · ${project.liveLabel}` : ''})
              </div>
              <div>{project.summary}</div>
              <div>
                <em>Stack:</em> {project.stack.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={dialogTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activeProject && (
          <div className="dialog-inner">
            <div className="dialog-header">
              <div className="dialog-title-group">
                <div className="dialog-title-row">
                  <h1 id={dialogTitleId} className="dialog-title">
                    {activeProject.fullName}
                  </h1>
                  <StatusBadge status={activeProject.status} label={activeProject.statusLabel} />
                </div>
                <div className="dialog-meta-row">
                  <span>{activeProject.period}</span>
                  <span>· {activeProject.roleScope}</span>
                  {activeProject.liveUrl && activeProject.liveLabel && (
                    <a
                      className="dialog-live-link"
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {activeProject.liveLabel} ↗
                    </a>
                  )}
                </div>
              </div>

              <form method="dialog" className="dialog-close-form">
                <button
                  type="submit"
                  className="dialog-close-btn"
                  aria-label="Close project gallery"
                  autoFocus
                >
                  ✕ Close
                </button>
              </form>
            </div>

            <section
              className="carousel-section"
              aria-roledescription="carousel"
              aria-label={`${activeProject.shortName} screenshots`}
            >
              <div className="carousel-viewport-wrap">
                <div className="carousel-nav-overlay">
                  <button
                    ref={prevBtnRef}
                    type="button"
                    className="carousel-arrow-btn"
                    aria-label="Previous page"
                    disabled={slideIndex === 0}
                    onClick={() => scrollToSlide((pendingTargetRef.current ?? slideIndex) - 1)}
                  >
                    ←
                  </button>
                  <button
                    ref={nextBtnRef}
                    type="button"
                    className="carousel-arrow-btn"
                    aria-label="Next page"
                    disabled={slideIndex === activeProject.slides.length - 1}
                    onClick={() => scrollToSlide((pendingTargetRef.current ?? slideIndex) + 1)}
                  >
                    →
                  </button>
                </div>

                <div
                  ref={trackRef}
                  className="carousel-track"
                  tabIndex={0}
                  role="group"
                  aria-label="Project screenshot slides"
                >
                  {activeProject.slides.map((slide, idx) => {
                    const hasBoth = Boolean(slide.desktopSrc && slide.mobileSrc);
                    return (
                      <div
                        key={slide.desktopSrc ?? slide.mobileSrc ?? `${activeProject.id}-${idx}`}
                        className="carousel-slide"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${idx + 1} of ${activeProject.slides.length}`}
                      >
                        <div className="slide-pair">
                          {slide.desktopSrc && (
                            <img
                              className={`carousel-img ${hasBoth ? 'carousel-img-desktop' : 'carousel-img-desktop-solo'}`}
                              src={slide.desktopSrc}
                              alt={slide.desktopAlt ?? slide.title}
                              width={1280}
                              height={800}
                            />
                          )}
                          {slide.mobileSrc && (
                            <img
                              className={`carousel-img ${hasBoth ? 'carousel-img-mobile' : 'carousel-img-mobile-solo'}`}
                              src={slide.mobileSrc}
                              alt={slide.mobileAlt ?? slide.title}
                              width={390}
                              height={844}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {liveStatusText}
              </p>

              {currentSlide && (
                <div className="slide-caption-bar">
                  <div className="slide-caption-text">
                    <h2 className="slide-caption-title">
                      <span className="slide-step-tag">
                        {slideIndex + 1} / {activeProject.slides.length}
                      </span>
                      <span>{currentSlide.title}</span>
                    </h2>
                    <p className="slide-caption-desc">{currentSlide.description}</p>
                  </div>

                  <nav className="carousel-markers" aria-label="Choose a page">
                    {activeProject.slides.map((slide, idx) => (
                      <button
                        key={slide.desktopSrc}
                        type="button"
                        className="marker-btn"
                        aria-label={`Go to page ${idx + 1}: ${slide.title}`}
                        aria-current={idx === slideIndex ? 'true' : undefined}
                        onClick={() => scrollToSlide(idx)}
                      >
                        <span className="marker-pill" />
                      </button>
                    ))}
                  </nav>
                </div>
              )}
            </section>

            <div className="dialog-footer-details">
              <p className="dialog-summary">{activeProject.summary}</p>
              <p className="dialog-status-note">{activeProject.statusNote}</p>
              <div className="chip-row" aria-label="Technologies used">
                {activeProject.stack.map((item) => (
                  <TechChip key={item} name={item} />
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
