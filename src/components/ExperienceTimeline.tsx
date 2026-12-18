import { VOLUNTEERING, WORK_EXPERIENCE } from '../data/profileData';
import { CompanyBadge, TechChip } from './TechChip';

export function ExperienceTimeline() {
  return (
    <div className="experience-tab-stack">
      <section aria-labelledby="experience-heading">
        <div className="section-header">
          <h2 id="experience-heading" className="section-title">
            Work Experience
          </h2>
          <span className="section-subtitle">2016 – 2026</span>
        </div>

        <div className="surface-card">
          <ol className="timeline-list">
            {WORK_EXPERIENCE.map((job) => (
              <li key={`${job.company}-${job.period}`} className="timeline-item">
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-head">
                  <div className="timeline-role-wrap">
                    <h3 className="timeline-role">{job.role}</h3>
                    <CompanyBadge
                      name={job.company}
                      logoSrc={job.companyLogo}
                      linkedinUrl={job.companyLinkedinUrl}
                    />
                    <span className="role-type-tag">{job.employmentType}</span>
                  </div>
                  <span className="timeline-period">{job.period}</span>
                </div>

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
              </li>
            ))}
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
          <div className="timeline-head">
            <div className="timeline-role-wrap">
              <h3 className="timeline-role">{VOLUNTEERING.role}</h3>
              <CompanyBadge
                name={VOLUNTEERING.organization}
                logoSrc={VOLUNTEERING.organizationLogo}
                linkedinUrl={VOLUNTEERING.organizationLinkedinUrl}
              />
            </div>
            <span className="timeline-period">{VOLUNTEERING.periods}</span>
          </div>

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
      </section>
    </div>
  );
}
