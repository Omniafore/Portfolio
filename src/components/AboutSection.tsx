import React from 'react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Concept to Production',
      desc: 'We transform abstract ideas and ambitious design briefs into scalable, battle-tested production platforms using modern component architecture and rigorous prototyping.',
      tag: 'ARCHITECTURE'
    },
    {
      num: '02',
      title: 'High-Tech Aesthetic Discipline',
      desc: 'Controlled neon palettes, dark foundation tones, and kinetic micro-animations that command authority without clutter, elevating your brand into an unforgettable digital flagship.',
      tag: 'DESIGN LANGUAGE'
    },
    {
      num: '03',
      title: 'Autonomous & Scalable Systems',
      desc: 'Beyond standard web design: we architect automated n8n workflows, AI voice dispatchers, and custom SaaS platforms built to scale your business operations 24/7.',
      tag: 'INTELLIGENCE'
    }
  ];

  return (
    <section id="about" className="portfolio-section section-space">
      <div className="shell">
        
        {/* Section Header */}
        <div className="section-heading about-heading">
          <div className="eyebrow">
            <span>// 01 ARCHITECTURE & AGENCY VISION</span>
          </div>

          <h2 className="section-title">
            Creativity Meets Technology.
          </h2>

          <p className="section-intro">
            At OMNIAFORE, we engineer digital artifacts that capture attention and drive measurable business impact. 
            From responsive, high-converting interfaces to autonomous intelligent backends, we bridge the gap between creative visual 
            storytelling and high-performance software engineering.
          </p>
        </div>

        <div className="about-pillars">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="pillar"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold tracking-wider text-section">
                    // {pillar.tag}
                  </span>
                  <span className="font-mono text-xs text-primary-muted">
                    {pillar.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-3">
                  {pillar.title}
                </h3>
                <p className="body-copy">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-mono text-primary-muted">
                <span>OPERATIONAL SPECIFICATION</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
