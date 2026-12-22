import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FaqSection } from './components/FaqSection';
import {
  IconBrandLogo,
  IconDockEducation,
  IconDockExperience,
  IconDockFaq,
  IconDockProjects,
  IconDockTerminal,
  IconDownload,
} from './components/Icons';
import { ProjectGallery } from './components/ProjectGallery';
import { SidebarCV } from './components/SidebarCV';
import { TerminalHero } from './components/TerminalHero';

type ThemeChoice = 'light' | 'dark';
type TabId = 'about' | 'projects' | 'experience' | 'credentials' | 'faq';
type NavDirection = 'forward' | 'backward';

const DOCK_BASE_SIZE = 44;
const DOCK_MAX_SIZE = 64;
const DOCK_SIGMA = 66;

const TABS: {
  id: TabId;
  label: string;
  ariaLabel: string;
  tileClass: string;
  dividerBefore?: boolean;
  icon: ReactNode;
}[] = [
  {
    id: 'about',
    label: 'About',
    ariaLabel: 'About',
    tileClass: 'dock-tile-about',
    icon: <IconDockTerminal size={22} />,
  },
  {
    id: 'projects',
    label: 'Projects',
    ariaLabel: 'Projects',
    tileClass: 'dock-tile-projects',
    icon: <IconDockProjects size={22} />,
  },
  {
    id: 'experience',
    label: 'Experience',
    ariaLabel: 'Work Experience',
    tileClass: 'dock-tile-experience',
    icon: <IconDockExperience size={22} />,
  },
  {
    id: 'credentials',
    label: 'Education',
    ariaLabel: 'Education and Certifications',
    tileClass: 'dock-tile-education',
    icon: <IconDockEducation size={22} />,
  },
  {
    id: 'faq',
    label: 'FAQ',
    ariaLabel: 'Commonly Asked Questions',
    tileClass: 'dock-tile-faq',
    dividerBefore: true,
    icon: <IconDockFaq size={22} />,
  },
];

function getInitialTheme(): ThemeChoice {
  if (typeof window === 'undefined') return 'dark';
  const manualPref = window.localStorage.getItem('khld-theme-pref');
  if (manualPref === 'light' || manualPref === 'dark') return manualPref;
  return 'dark';
}

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(getInitialTheme);
  const [activeTab, setActiveTab] = useState<TabId>('about');
  const [leavingTab, setLeavingTab] = useState<TabId | null>(null);
  const [navDir, setNavDir] = useState<NavDirection | null>(null);
  const [bouncingTab, setBouncingTab] = useState<TabId | null>(null);

  const leaveTimerRef = useRef<number>(0);
  const bounceTimerRef = useRef<number>(0);
  const rafIdRef = useRef<number>(0);
  const isPointerInsideRef = useRef(false);

  const tabButtonRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    about: null,
    projects: null,
    experience: null,
    credentials: null,
    faq: null,
  });

  const restOffsetsRef = useRef<Record<TabId, number>>({
    about: -116,
    projects: -60,
    experience: -4,
    credentials: 52,
    faq: 118,
  });

  const currentSizesRef = useRef<Record<TabId, number>>({
    about: DOCK_BASE_SIZE,
    projects: DOCK_BASE_SIZE,
    experience: DOCK_BASE_SIZE,
    credentials: DOCK_BASE_SIZE,
    faq: DOCK_BASE_SIZE,
  });

  const targetSizesRef = useRef<Record<TabId, number>>({
    about: DOCK_BASE_SIZE,
    projects: DOCK_BASE_SIZE,
    experience: DOCK_BASE_SIZE,
    credentials: DOCK_BASE_SIZE,
    faq: DOCK_BASE_SIZE,
  });

  const panelRefs = useRef<Record<TabId, HTMLDivElement | null>>({
    about: null,
    projects: null,
    experience: null,
    credentials: null,
    faq: null,
  });

  const measureRestOffsets = useCallback(() => {
    if (typeof window === 'undefined') return;
    const centerX = window.innerWidth / 2;
    TABS.forEach(({ id }) => {
      const btn = tabButtonRefs.current[id];
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      restOffsetsRef.current[id] = rect.left + rect.width / 2 - centerX;
    });
  }, []);

  const stepDockPhysics = useCallback(() => {
    let needsNextFrame = false;

    TABS.forEach(({ id }) => {
      const curr = currentSizesRef.current[id];
      const target = targetSizesRef.current[id];
      const delta = target - curr;
      const next = Math.abs(delta) < 0.08 ? target : curr + delta * 0.28;
      currentSizesRef.current[id] = next;

      if (Math.abs(target - next) >= 0.08) {
        needsNextFrame = true;
      }

      const btn = tabButtonRefs.current[id];
      if (!btn) return;

      if (!isPointerInsideRef.current && next === DOCK_BASE_SIZE) {
        btn.style.removeProperty('--app-size');
        btn.style.removeProperty('--icon-scale');
      } else {
        btn.style.setProperty('--app-size', `${next.toFixed(2)}px`);
        btn.style.setProperty('--icon-scale', (next / DOCK_BASE_SIZE).toFixed(3));
      }
    });

    if (needsNextFrame) {
      rafIdRef.current = window.requestAnimationFrame(stepDockPhysics);
    } else {
      rafIdRef.current = 0;
    }
  }, []);

  const scheduleDockPhysics = useCallback(() => {
    if (!rafIdRef.current) {
      rafIdRef.current = window.requestAnimationFrame(stepDockPhysics);
    }
  }, [stepDockPhysics]);

  const canMagnifyDock = () => {
    if (typeof window === 'undefined') return false;
    if (window.innerWidth <= 580) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false;
    return true;
  };

  const handleDockPointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !canMagnifyDock()) return;
    const allAtRest = TABS.every(
      ({ id }) => Math.abs(currentSizesRef.current[id] - DOCK_BASE_SIZE) < 0.5,
    );
    if (allAtRest) {
      measureRestOffsets();
    }
    isPointerInsideRef.current = true;
  };

  const handleDockPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !canMagnifyDock()) return;
    if (!isPointerInsideRef.current) {
      handleDockPointerEnter(event);
    }

    const relX = event.clientX - window.innerWidth / 2;
    TABS.forEach(({ id }) => {
      const dist = relX - restOffsetsRef.current[id];
      const weight = Math.exp(-(dist * dist) / (2 * DOCK_SIGMA * DOCK_SIGMA));
      targetSizesRef.current[id] = DOCK_BASE_SIZE + (DOCK_MAX_SIZE - DOCK_BASE_SIZE) * weight;
    });

    scheduleDockPhysics();
  };

  const handleDockPointerLeave = () => {
    isPointerInsideRef.current = false;
    TABS.forEach(({ id }) => {
      targetSizesRef.current[id] = DOCK_BASE_SIZE;
    });
    scheduleDockPhysics();
  };

  useEffect(() => {
    measureRestOffsets();
    const onResize = () => {
      if (!isPointerInsideRef.current) {
        measureRestOffsets();
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measureRestOffsets]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
      if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
      if (rafIdRef.current) window.cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    TABS.forEach(({ id }) => {
      const panel = panelRefs.current[id];
      if (!panel) return;
      const onBeforeMatch = () => {
        if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
        setLeavingTab(null);
        setNavDir(null);
        setActiveTab(id);
      };
      panel.addEventListener('beforematch', onBeforeMatch);
      cleanups.push(() => panel.removeEventListener('beforematch', onBeforeMatch));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      window.localStorage.setItem('khld-theme-pref', next);
      return next;
    });
  };

  const switchTab = (nextId: TabId, focusBtn = false) => {
    if (nextId === activeTab) {
      if (focusBtn) tabButtonRefs.current[nextId]?.focus();
      return;
    }

    const currentIdx = TABS.findIndex((t) => t.id === activeTab);
    const nextIdx = TABS.findIndex((t) => t.id === nextId);
    const direction: NavDirection = nextIdx >= currentIdx ? 'forward' : 'backward';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
    }

    if (!prefersReduced) {
      if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
      setBouncingTab(nextId);
      bounceTimerRef.current = window.setTimeout(() => {
        setBouncingTab((curr) => (curr === nextId ? null : curr));
      }, 460);
    }

    if (prefersReduced) {
      setLeavingTab(null);
      setNavDir(null);
      setActiveTab(nextId);
    } else {
      const outgoing = activeTab;
      setLeavingTab(outgoing);
      setNavDir(direction);
      setActiveTab(nextId);

      leaveTimerRef.current = window.setTimeout(() => {
        setLeavingTab((curr) => (curr === outgoing ? null : curr));
      }, 240);
    }

    if (focusBtn) {
      tabButtonRefs.current[nextId]?.focus();
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TABS.findIndex((t) => t.id === activeTab);
    if (idx === -1) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = TABS[(idx + 1) % TABS.length];
      switchTab(next.id, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
      switchTab(prev.id, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      switchTab(TABS[0].id, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      switchTab(TABS[TABS.length - 1].id, true);
    }
  };

  const renderPanel = (id: TabId, content: ReactNode, extraClass = '') => {
    const isActive = activeTab === id;
    const isLeaving = leavingTab === id && !isActive;
    const isHidden = !isActive && !isLeaving;

    const stateClass = isActive && navDir
      ? `is-entering is-${navDir}`
      : isLeaving && navDir
        ? `is-leaving is-${navDir}`
        : '';

    return (
      <div
        key={id}
        ref={(el) => {
          panelRefs.current[id] = el;
        }}
        role="tabpanel"
        aria-labelledby={`tab-${id}`}
        aria-hidden={isLeaving ? 'true' : undefined}
        className={`tabpanel ${extraClass} ${stateClass}`.trim()}
        {...(isHidden ? ({ hidden: 'until-found' } as Record<string, string>) : {})}
      >
        <div className="tabpanel-inner">{content}</div>
      </div>
    );
  };

  return (
    <>
      <header className="top-nav no-print">
        <div className="top-nav-inner">
          <button
            type="button"
            className="brand-wordmark"
            onClick={() => switchTab('about')}
            aria-label="Khalid Muhammad — go to About section"
          >
            <span className="brand-logo" aria-hidden="true">
              <IconBrandLogo size={32} />
            </span>
            <span className="brand-signature">
              <span className="brand-name">Khalid</span>
              <span className="brand-divider" aria-hidden="true" />
              <span className="brand-subtitle">Software Engineer</span>
            </span>
          </button>

          <div className="top-actions">
            <button
              type="button"
              className="action-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? '◐ Dark' : '◑ Light'}
            </button>

            <button
              type="button"
              className="action-btn action-btn-primary"
              onClick={() => window.print()}
            >
              <IconDownload size={14} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      <div className="page-shell">

      <main className="tabpanels-stage">
        {renderPanel('about', <TerminalHero />)}
        {renderPanel('projects', <ProjectGallery />)}
        {renderPanel('experience', <ExperienceTimeline />)}
        {renderPanel('credentials', <SidebarCV />)}
        {renderPanel('faq', <FaqSection />, 'no-print')}
      </main>

      {/* Apple macOS-inspired Frosted Glass Dock */}
      <nav className="floating-dock no-print" aria-label="Profile sections">
        <div
          className="macos-dock-shelf"
          role="tablist"
          aria-label="Profile sections"
          onKeyDown={handleTabKeyDown}
          onPointerEnter={handleDockPointerEnter}
          onPointerMove={handleDockPointerMove}
          onPointerLeave={handleDockPointerLeave}
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            const isBouncing = bouncingTab === tab.id;
            return (
              <Fragment key={tab.id}>
                {tab.dividerBefore && <span className="dock-divider" aria-hidden="true" />}
                <button
                  ref={(el) => {
                    tabButtonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  className={`dock-item ${isBouncing ? 'is-bouncing' : ''}`.trim()}
                  aria-label={tab.ariaLabel}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => switchTab(tab.id)}
                >
                  <span className="dock-tooltip" aria-hidden="true">
                    {tab.label}
                  </span>
                  <span className={`dock-app-tile ${tab.tileClass}`} aria-hidden="true">
                    <span className="dock-app-glyph">{tab.icon}</span>
                  </span>
                  <span className="dock-touch-label" aria-hidden="true">
                    {tab.label}
                  </span>
                  <span className="dock-dot" aria-hidden="true" />
                </button>
              </Fragment>
            );
          })}
        </div>
      </nav>
    </div>
    </>
  );
}
