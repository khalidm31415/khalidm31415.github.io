import type { CSSProperties } from 'react';
import { TECH_ICONS } from '../data/techIcons';

export function TechChip({ name }: { name: string }) {
  const icon = TECH_ICONS[name];

  return (
    <span className="tech-chip">
      {icon && (
        <svg
          className="tech-chip-icon"
          width={13}
          height={13}
          viewBox={icon.viewBox}
          fill="currentColor"
          aria-hidden="true"
          style={
            {
              '--icon-dark': icon.darkColor,
              '--icon-light': icon.lightColor,
            } as CSSProperties
          }
        >
          <path d={icon.path} />
        </svg>
      )}
      <span>{name}</span>
    </span>
  );
}

export function BrandVectorIcon({ name, size = 15 }: { name: string; size?: number }) {
  const icon = TECH_ICONS[name];
  if (!icon) return null;

  return (
    <svg
      className="tech-chip-icon"
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      style={
        {
          '--icon-dark': icon.darkColor,
          '--icon-light': icon.lightColor,
        } as CSSProperties
      }
    >
      <path d={icon.path} />
    </svg>
  );
}

export function CompanyBadge({
  name,
  logoSrc,
  linkedinUrl,
}: {
  name: string;
  logoSrc: string;
  linkedinUrl?: string;
}) {
  const inner = (
    <>
      <img
        className="company-logo-img"
        src={logoSrc}
        alt=""
        width={20}
        height={20}
        loading="lazy"
      />
      <span>{name}</span>
    </>
  );

  if (linkedinUrl) {
    return (
      <a
        className="company-badge-link"
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {inner}
      </a>
    );
  }

  return <span className="company-badge-static">{inner}</span>;
}
