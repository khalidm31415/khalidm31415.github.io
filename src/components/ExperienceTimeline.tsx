import { useState, type MouseEvent } from 'react';
import { VOLUNTEERING, WORK_EXPERIENCE } from '../data/profileData';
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
const VOLUNTEERING_KEY = 'volunteering-iqf';
const ALL_KEYS = [...JOB_KEYS, VOLUNTEERING_KEY];

export function ExperienceTimeline() {
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());

  const allExpanded = ALL_KEYS.every((k) => openKeys.has(k));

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
    setOpenKeys(allExpanded ? new Set() : new Set(ALL_KEYS));
  };

  const handleRowClick = (event: MouseEvent<HTMLDivElement>, key: string) => {
    const target = event.target as HTMLElement;
    if (target.closest('a, button')) return;
    toggleKey(key);
  };

  const volunteeringOpen = openKeys.has(VOLUNTEERING_KEY);

  return (
    <div className="experience-tab-stack">
      <section aria-labelledby="experience-heading">
        <div className="section-header">
          <div className="section-title-group">
            <h2 id="experience-heading" className="section-title">
              Work Experience
            </h2>
            <span className="section-subtitle">2016 – 2026</span>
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
                  <span className="timeline-node" aria-hidden="true" />
                  <div
                    className="timeline-head timeline-head-interactive"
                    onClick={(e) => handleRowClick(e, key)}
                  >
                    <div className="timeline-role-wrap">
                      <h3 className="timeline-role">
                        <button
                          type="button"
                          className="timeline-toggle-btn"
                          aria-expanded={isOpen}
                          aria-controls={detailsId}
                          onClick={() => toggleKey(key)}
                        >
                          <ChevronIcon open={isOpen} />
                          <span>{job.role}</span>
                        </button>
                      </h3>
                      <div className="timeline-meta-row">
                        <CompanyBadge
                          name={job.company}
                          logoSrc={job.companyLogo}
                          linkedinUrl={job.companyLinkedinUrl}
                        />
                        <span className="role-type-tag">{job.employmentType}</span>
                      </div>
                    </div>
                    <span className="timeline-period">{job.period}</span>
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
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="volunteering-heading">
        <div className="section-header">
          <h2 id="volunteering-heading" className="section-title">
            Volunteering Experience
          </h2>
        </div>

        <div className="surface-card">
          <div
            className="timeline-head timeline-head-interactive"
            onClick={(e) => handleRowClick(e, VOLUNTEERING_KEY)}
          >
            <div className="timeline-role-wrap">
              <h3 className="timeline-role">
                <button
                  type="button"
                  className="timeline-toggle-btn"
                  aria-expanded={volunteeringOpen}
                  aria-controls="volunteering-details"
                  onClick={() => toggleKey(VOLUNTEERING_KEY)}
                >
                  <ChevronIcon open={volunteeringOpen} />
                  <span>{VOLUNTEERING.role}</span>
                </button>
              </h3>
              <div className="timeline-meta-row">
                <CompanyBadge
                  name={VOLUNTEERING.organization}
                  logoSrc={VOLUNTEERING.organizationLogo}
                  linkedinUrl={VOLUNTEERING.organizationLinkedinUrl}
                />
              </div>
            </div>
            <span className="timeline-period">{VOLUNTEERING.periods}</span>
          </div>

          <div
            id="volunteering-details"
            className={`timeline-collapsible ${volunteeringOpen ? 'is-open' : ''}`}
            aria-hidden={!volunteeringOpen}
          >
            <div className="timeline-collapsible-inner">
              <ul className="timeline-bullets">
                {VOLUNTEERING.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="chip-row">
                {VOLUNTEERING.tech.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
