// src/sections/Hero.tsx
import { useState } from 'react';
import { identity, contact, projects, education } from '../data/portfolio';
import { ParticleCanvas } from '../components/ParticleCanvas';
import {
  ArrowRightIcon,
  CopyIcon,
  CheckIcon,
  GitHubIcon,
  TerminalIcon,
} from '../components/Icons';
import type { Theme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';

export function Hero({ theme }: { theme: Theme }) {
  const [activeTab, setActiveTab] = useState<'profile' | 'apps'>('profile');
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      showToast('Email copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Copy failed — use email link directly', 'error');
    }
  };

  return (
    <section id="hero" className="hero" aria-label="Hero introduction">
      <div className="hero-aurora" aria-hidden="true">
        <span className="aurora-orb aurora-orb--1" />
        <span className="aurora-orb aurora-orb--2" />
        <span className="aurora-orb aurora-orb--3" />
      </div>

      <ParticleCanvas theme={theme} />

      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge hero-stagger hero-stagger-1">
              <span className="status-dot" aria-hidden="true" />
              <span className="mono">{identity.availability}</span>
            </div>

            <p className="hero-eyebrow hero-stagger hero-stagger-2">Hi, my name is</p>

            <h1 className="hero-name hero-stagger hero-stagger-3">
              <span className="hero-name-gradient">{identity.fullName}</span>
              <span className="name-period">.</span>
            </h1>

            <h2 className="hero-tagline hero-stagger hero-stagger-4">
              I build{' '}
              <span className="tagline-highlight tagline-highlight--teal">real-time</span>{' '}
              &amp;{' '}
              <span className="tagline-highlight tagline-highlight--violet">AI-powered</span>{' '}
              web apps.
            </h2>

            <p className="hero-desc hero-stagger hero-stagger-5">
              {identity.role}. Based in {identity.location}. Crafting async backends,
              responsive interfaces, and applied NLP pipelines from concept to deployment.
            </p>

            <div className="hero-actions hero-stagger hero-stagger-6">
              <a href="#projects" className="btn-primary" id="hero-cta-projects">
                <span>View My Work</span>
                <ArrowRightIcon />
              </a>
              <a href="#contact" className="btn-outline" id="hero-cta-contact">
                Get in Touch
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                id="hero-cta-github"
                aria-label="GitHub profile"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Interactive Developer Card */}
          <div className="hero-terminal-wrap hero-stagger hero-stagger-4">
            <div className="hero-terminal" role="region" aria-label="Developer snapshot">
              <div className="terminal-header">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="dot dot--red" />
                  <span className="dot dot--amber" />
                  <span className="dot dot--green" />
                </div>
                <div className="terminal-tabs" role="tablist" aria-label="Snapshot view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'profile'}
                    className={`terminal-tab${activeTab === 'profile' ? ' active' : ''}`}
                    onClick={() => setActiveTab('profile')}
                  >
                    <TerminalIcon width={13} height={13} />
                    profile.ts
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'apps'}
                    className={`terminal-tab${activeTab === 'apps' ? ' active' : ''}`}
                    onClick={() => setActiveTab('apps')}
                  >
                    live_apps.json
                  </button>
                </div>
              </div>

              <div className="terminal-body mono">
                {activeTab === 'profile' ? (
                  <pre className="code-block">
                    <code>
                      <span className="tok-kw">const</span>{' '}
                      <span className="tok-var">developer</span>{' '}
                      <span className="tok-op">=</span> {'{\n'}
                      {'  '}name:{' '}
                      <span className="tok-str">&quot;{identity.fullName}&quot;</span>,{'\n'}
                      {'  '}focus: [
                      <span className="tok-str">&quot;FastAPI&quot;</span>,{' '}
                      <span className="tok-str">&quot;React 19&quot;</span>,{' '}
                      <span className="tok-str">&quot;NLP / ML&quot;</span>],{'\n'}
                      {'  '}degree:{' '}
                      <span className="tok-str">&quot;B.Tech CSE (AI &amp; ML)&quot;</span>,{'\n'}
                      {'  '}classOf: <span className="tok-num">{education.graduation}</span>,{'\n'}
                      {'  '}location:{' '}
                      <span className="tok-str">&quot;{identity.location}&quot;</span>,{'\n'}
                      {'  '}available: <span className="tok-bool">true</span>,{'\n'}
                      {'}'};
                    </code>
                  </pre>
                ) : (
                  <pre className="code-block">
                    <code>
                      {'{\n'}
                      {'  '}<span className="tok-key">&quot;deployed&quot;</span>: [{'\n'}
                      {projects.map((p, idx) => (
                        <span key={p.title}>
                          {'    {\n'}
                          {'      '}<span className="tok-key">&quot;name&quot;</span>:{' '}
                          <span className="tok-str">&quot;{p.title}&quot;</span>,{'\n'}
                          {'      '}<span className="tok-key">&quot;type&quot;</span>:{' '}
                          <span className="tok-str">&quot;{p.subtitle}&quot;</span>,{'\n'}
                          {'      '}<span className="tok-key">&quot;host&quot;</span>:{' '}
                          <span className="tok-str">&quot;{p.liveHost}&quot;</span>{'\n'}
                          {'    }'}
                          {idx < projects.length - 1 ? ',' : ''}
                          {'\n'}
                        </span>
                      ))}
                      {'  '}]{'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}
              </div>

              <div className="terminal-footer">
                <span className="terminal-email mono">{contact.email}</span>
                <button
                  type="button"
                  className="terminal-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon width={14} height={14} /> : <CopyIcon width={14} height={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-hint" aria-label="Scroll to About section">
        <span>scroll</span>
      </a>
    </section>
  );
}
