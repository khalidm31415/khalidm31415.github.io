import { useState, type MouseEvent } from 'react';
import { WORK_EXPERIENCE } from '../data/profileData';
import { CompanyBadge, TechChip } from './TechChip';

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`timeline-chevron ${open ? 'is-open' : ''}`}
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

const JOB_KEYS = WORK_EXPERIENCE.map((job) => `${job.company}-${job.period}`);

export function ExperienceTimeline() {
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());

  const allExpanded = JOB_KEYS.every((k) => openKeys.has(k));

  const toggleKey = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setOpenKeys(allExpanded ? new Set() : new Set(JOB_KEYS));
  };

  const handleRowClick = (event: MouseEvent<HTMLDivElement>, key: string) => {
    const target = event.target as HTMLElement;
    if (target.closest('a, button')) return;
    toggleKey(key);
  };

  return (
    <div className="experience-tab-stack">
      <section aria-labelledby="experience-heading">
        <div className="section-header">
          <div className="section-title-group">
            <h2 id="experience-heading" className="section-title">
              Experience
            </h2>
            <span className="section-subtitle">2016 – Present</span>
          </div>

          <button
            type="button"
            className="expand-all-btn no-print"
            aria-expanded={allExpanded}
            onClick={toggleAll}
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="surface-card">
          <ol className="timeline-list">
            {WORK_EXPERIENCE.map((job, idx) => {
              const key = JOB_KEYS[idx];
              const isOpen = openKeys.has(key);
              const detailsId = `exp-details-${idx}`;

              return (
                <li
                  key={key}
                  className={`timeline-item ${isOpen ? 'is-open' : 'is-collapsed'}`}
                >
                  <span className="timeline-rail-date">{job.period}</span>

                  <span className="timeline-rail" aria-hidden="true">
                    <span className="timeline-node" />
                  </span>

                  <div className="timeline-card">
                    <div
                      className="timeline-card-head"
                      onClick={(e) => handleRowClick(e, key)}
                    >
                      <div className="timeline-card-top">
                        <span className="timeline-mobile-date">{job.period}</span>
                        <span className="role-type-tag timeline-type-mobile">
                          {job.employmentType}
                        </span>
                      </div>

                      <div className="timeline-card-title-row">
                        <h3 className="timeline-role">
                          <button
                            type="button"
                            className="timeline-toggle-btn"
                            aria-expanded={isOpen}
                            aria-controls={detailsId}
                            onClick={() => toggleKey(key)}
                          >
                            <span>{job.role}</span>
                          </button>
                        </h3>
                        <div className="timeline-card-right">
                          <span className="role-type-tag timeline-type-desktop">
                            {job.employmentType}
                          </span>
                          <button
                            type="button"
                            className="timeline-chevron-btn no-print"
                            aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${job.role} at ${job.company}`}
                            aria-expanded={isOpen}
                            aria-controls={detailsId}
                            onClick={() => toggleKey(key)}
                          >
                            <ChevronIcon open={isOpen} />
                          </button>
                        </div>
                      </div>

                      <div className="timeline-meta-row">
                        <CompanyBadge
                          name={job.company}
                          logoSrc={job.companyLogo}
                          linkedinUrl={job.companyLinkedinUrl}
                        />
                      </div>
                    </div>

                    <div
                      id={detailsId}
                      className={`timeline-collapsible ${isOpen ? 'is-open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="timeline-collapsible-inner">
                        <ul className="timeline-bullets">
                          {job.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        <div className="chip-row">
                          {job.tech.map((t) => (
                            <TechChip key={t} name={t} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
