import React from 'react';
import { ArrowDown, Sparkles, Terminal, ChevronRight, Zap } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';

interface HeroProps {
  onExploreServices: () => void;
  onGetInTouch: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onGetInTouch }) => (
  <section id="hero" className="hero">
    <AnimatedBackground />
    <div className="shell hero-content">
      <div className="hero-status">
        <img
          src="./logo-transparent.png"
          alt="OMNIAFORE Emblem"
          className="h-12 w-12 object-contain"
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src.includes('logo-transparent.png')) target.src = './logo.png';
          }}
        />
        <div className="flex items-center gap-2 font-mono text-[10px] text-primary-muted">
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent-green" />
          <span>ACCEPTING NEW CLIENTS // 2026</span>
          <span className="border-l border-surface-border pl-2 text-accent-purple">FAST SPRINT</span>
        </div>
      </div>

      <span className="eyebrow">// DIGITAL ARCHITECTURE & CREATIVE ENGINEERING</span>
      <h1 className="hero-wordmark">
        <span>OMNIA</span><span className="hero-fore">FORE</span>
      </h1>

      <div className="hero-intro">
        <p className="hero-tagline">
          We Turn Ideas Into{' '}
          <span className="hero-phrase">
            Digital Experiences
          </span>.
        </p>
        <p className="body-copy">
          OMNIAFORE is a multidisciplinary digital agency bridging high-end web development,
          custom software, cinematic motion design, and autonomous AI automation. We build resilient,
          immaculate digital solutions designed to outperform.
        </p>
      </div>

      <div className="hero-actions">
        <button onClick={onExploreServices} className="button-primary">
          <Sparkles className="h-4 w-4" />
          <span>Explore Our Services</span>
          <ChevronRight className="h-4 w-4" />
        </button>
        <button onClick={onGetInTouch} className="button-secondary">
          <Terminal className="h-4 w-4 text-accent-purple" />
          <span>Get In Touch</span>
        </button>
      </div>

      <div className="hero-specs">
        {[
          { label: '// DOMAIN', val: 'Full-Stack Digital' },
          { label: '// ARCHITECTURE', val: 'Modern Web & Cloud' },
          { label: '// AUTOMATION', val: 'n8n, Voice & AI' },
          { label: '// TURNAROUND', val: 'Fast Sprint Delivery', icon: true },
        ].map((m) => (
          <div key={m.label}>
            <span className="block font-mono text-[11px] tracking-wider text-accent-purple">{m.label}</span>
            <span className="mt-1 flex items-center gap-1.5 font-medium">
              {m.icon && <Zap className="h-3.5 w-3.5 shrink-0 text-accent-purple" />}
              {m.val}
            </span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onExploreServices}
        className="hero-scroll icon-button"
        aria-label="Scroll to services"
      >
        <ArrowDown className="w-5 h-5" />
      </button>
    </div>
  </section>
);
