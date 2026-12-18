import { useEffect, useState } from 'react';
import { PROFILE, WHOAMI_STDOUT } from '../data/profileData';
import {
  IconCheck,
  IconCopy,
  IconGitHub,
  IconHackerRank,
  IconLinkedIn,
  IconMail,
} from './Icons';

export function TerminalHero() {
  const [typedCmd, setTypedCmd] = useState('');
  const [cmdDone, setCmdDone] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = PROFILE.promptCommand;

    if (prefersReduced) {
      setTypedCmd(target);
      setCmdDone(true);
      setVisibleLines(WHOAMI_STDOUT.length);
      return;
    }

    let cancelled = false;
    setTypedCmd('');
    setCmdDone(false);
    setVisibleLines(0);

    let charIdx = 0;
    let lineTimer = 0;

    const cmdTimer = window.setInterval(() => {
      if (cancelled) return;
      charIdx += 1;
      setTypedCmd(target.slice(0, charIdx));

      if (charIdx >= target.length) {
        window.clearInterval(cmdTimer);
        setCmdDone(true);

        let lineIdx = 0;
        lineTimer = window.setInterval(() => {
          if (cancelled) return;
          lineIdx += 1;
          setVisibleLines(lineIdx);
          if (lineIdx >= WHOAMI_STDOUT.length) {
            window.clearInterval(lineTimer);
          }
        }, 65);
      }
    }, 50);

    return () => {
      cancelled = true;
      window.clearInterval(cmdTimer);
      if (lineTimer) window.clearInterval(lineTimer);
    };
  }, []);

  const allPrinted = visibleLines >= WHOAMI_STDOUT.length;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="about-layout">
      <section className="terminal-card no-print" aria-label="Command line profile output">
        <div className="terminal-topbar">
          <div className="terminal-dots" aria-hidden="true">
            <span className="term-dot term-dot-red" />
            <span className="term-dot term-dot-yellow" />
            <span className="term-dot term-dot-green" />
          </div>
          <span className="terminal-title">{PROFILE.promptUser}: ~</span>
          <span className="terminal-spacer" aria-hidden="true" />
        </div>

        <div className="terminal-body">
          <div className="terminal-prompt-line">
            <span>
              <span className="term-user">{PROFILE.promptUser}</span>
              <span className="term-sep">:</span>
              <span className="term-path">~</span>
              <span className="term-sep">$</span>
            </span>
            <span className="term-cmd">
              {typedCmd}
              {!cmdDone && <span className="term-cursor" aria-hidden="true" />}
            </span>
          </div>

          {cmdDone && (
            <div className="cli-stdout" role="region" aria-label="whoami output">
              {WHOAMI_STDOUT.slice(0, visibleLines).map((line, idx) => {
                if (line.type === 'blank') {
                  return <div key={idx} className="cli-line cli-blank" aria-hidden="true" />;
                }
                if (line.type === 'kv') {
                  return (
                    <div key={idx} className="cli-line cli-line-enter">
                      <span className="cli-key">{(line.key ?? '').padEnd(10, ' ')}</span>
                      <span className="cli-colon">: </span>
                      <span className="cli-val">{line.value}</span>
                    </div>
                  );
                }
                return (
                  <div key={idx} className="cli-line cli-text cli-line-enter">
                    {line.value}
                  </div>
                );
              })}
            </div>
          )}

          {allPrinted && (
            <div className="terminal-prompt-line terminal-idle-prompt" aria-hidden="true">
              <span>
                <span className="term-user">{PROFILE.promptUser}</span>
                <span className="term-sep">:</span>
                <span className="term-path">~</span>
                <span className="term-sep">$</span>
              </span>
              <span className="term-cursor" />
            </div>
          )}
        </div>
      </section>

      {/* Connect Strip beneath the CLI */}
      <section className="connect-strip no-print" aria-label="Contact and social profiles">
        <div className="connect-email-card">
          <IconMail size={16} />
          <a className="connect-email-link" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <button
            type="button"
            className={`copy-icon-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
            title={copied ? 'Copied' : 'Copy email'}
          >
            {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </button>
        </div>

        <div className="connect-social-links">
          <a
            className="social-chip"
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconGitHub size={16} />
            <span>GitHub</span>
          </a>
          <a
            className="social-chip"
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconLinkedIn size={16} />
            <span>LinkedIn</span>
          </a>
          <a
            className="social-chip"
            href={PROFILE.links.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconHackerRank size={16} />
            <span>HackerRank</span>
          </a>
        </div>
      </section>

      {/* Print-only clean CV header when Download PDF is clicked */}
      <section className="print-cv-header">
        <h1 className="print-cv-name">{PROFILE.fullName}</h1>
        <p className="print-cv-headline">
          {PROFILE.headline} · {PROFILE.location}
        </p>
        <p className="print-cv-bio">{PROFILE.bio}</p>
        <p className="print-cv-contacts">
          {PROFILE.email} · github.com/khalidm31415 · linkedin.com/in/khalid-muhammad-284263141 ·
          hackerrank.com/khalidm31415
        </p>
      </section>
    </div>
  );
}
