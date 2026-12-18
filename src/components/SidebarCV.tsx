import { CERTIFICATIONS, EDUCATION } from '../data/profileData';
import { BrandVectorIcon, CompanyBadge, TechChip } from './TechChip';

export function SidebarCV() {
  return (
    <div className="education-tab-stack">
      <section aria-labelledby="education-heading">
        <div className="section-header">
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <span className="section-subtitle">{EDUCATION.period}</span>
        </div>

        <div className="surface-card edu-main-card">
          <div className="edu-header-row">
            <div className="edu-title-block">
              <h3 className="edu-degree-large">{EDUCATION.degree}</h3>
              <div className="edu-school-meta">
                <CompanyBadge
                  name={EDUCATION.school}
                  logoSrc={EDUCATION.schoolLogo}
                  linkedinUrl={EDUCATION.schoolLinkedinUrl}
                />
              </div>
            </div>

            <div className="edu-right-badges">
              <span className="gpa-badge">GPA {EDUCATION.gpa}</span>
            </div>
          </div>

          <div className="edu-sections">
            <div className="edu-detail-block">
              <h4 className="edu-sublabel">Undergraduate Thesis</h4>
              <p className="edu-text">{EDUCATION.thesisTitle}</p>
              <div className="chip-row">
                {EDUCATION.thesisTech.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </div>
            </div>

            <div className="edu-detail-block">
              <h4 className="edu-sublabel">Computer Science Coursework</h4>
              <p className="edu-text">{EDUCATION.externalCoursework}</p>
              <div className="chip-row">
                {EDUCATION.externalTech.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </div>
            </div>

            <div className="edu-detail-block">
              <h4 className="edu-sublabel">Organizations &amp; Committee Experience</h4>
              <ul className="edu-org-list">
                {EDUCATION.organizations.map((org) => (
                  <li key={org.name} className="edu-org-item">
                    <div className="edu-org-head">
                      <span className="edu-org-name">{org.name}</span>
                      <span className="timeline-period">{org.period}</span>
                    </div>
                    <span className="edu-org-role">{org.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="certs-heading">
        <div className="section-header">
          <h2 id="certs-heading" className="section-title">
            Licenses &amp; Certifications
          </h2>
        </div>

        <div className="surface-card">
          <ul className="cert-list">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.url} className="cert-item">
                <a
                  className="cert-link"
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cert.name} ↗
                </a>
                <a
                  className="cert-issuer-badge"
                  href={cert.issuerLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandVectorIcon name={cert.issuer} size={14} />
                  <span>{cert.issuer}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
