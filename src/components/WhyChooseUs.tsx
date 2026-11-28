import React, { useState } from 'react';
import { useCarousel } from './useCarousel';
import { 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Award, 
  Rocket, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  LayoutGrid, 
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { featuresData } from '../data/features';

export const WhyChooseUs: React.FC = () => {
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const { track, currentIndex, maxIndex, goTo } = useCarousel(featuresData.length, viewMode === 'slider');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-section" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-section" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-section" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-section" />;
      case 'Award':
        return <Award className="w-6 h-6 text-section" />;
      default:
        return <CheckCircle className="w-6 h-6 text-section" />;
    }
  };

  return (
    <section id="why-us" className="portfolio-section section-space">
      <div className="shell">
        
        {/* Section Header with Controls */}
        <div className="section-heading with-controls">
          <div>
            <div className="eyebrow">
              <span>// 03 THE OMNIAFORE ADVANTAGE</span>
            </div>
            <h2 className="section-title">
              Why Choose OMNIAFORE?
            </h2>
            <p className="section-intro">
              Engineered on velocity, technical discipline, and transparent collaboration. Here is how we redefine digital product delivery.
            </p>
          </div>

          {/* Slider / Grid Mode Switcher & Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {/* View Mode Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-surface-card border border-surface-border">
              <button
                onClick={() => setViewMode('slider')}
                aria-pressed={viewMode === 'slider'}
                className={`min-h-11 min-w-11 p-2 rounded-lg text-sm flex justify-center items-center gap-1.5 transition-all ${
                  viewMode === 'slider' 
                    ? 'bg-surface-cardHover text-section'
                    : 'text-primary-muted hover:text-primary'
                }`}
                title="Slider view"
                aria-label="Slider view"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Slider</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`min-h-11 min-w-11 p-2 rounded-lg text-sm flex justify-center items-center gap-1.5 transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-surface-cardHover text-section'
                    : 'text-primary-muted hover:text-primary'
                }`}
                title="Grid view"
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">All</span>
              </button>
            </div>

            {/* Slider Next/Prev Arrows (shown in slider mode) */}
            {viewMode === 'slider' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => goTo(currentIndex - 1)}
                  className="icon-button"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => goTo(currentIndex + 1)}
                  className="icon-button"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        {viewMode === 'slider' ? (
          /* Interactive Carousel / Slider */
          <div>
            <div className="carousel-track" ref={track}>
              {featuresData.map((feature, index) => (
                <div
                  key={feature.id}
                  className="min-w-0"
                >
                  <div className="card flex h-full flex-col justify-between">
                    <div>
                      {/* Metric / Category Chip */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="p-1">
                          {getIcon(feature.iconName)}
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded-full bg-background text-section border border-surface-border font-semibold">
                          {feature.metric}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-bold text-2xl text-primary mb-1 transition-colors">
                        {feature.title}
                      </h3>

                      {/* Subtagline */}
                      <span className="text-sm text-section block mb-3 font-medium">
                        {feature.tagline}
                      </span>

                      {/* Description */}
                      <p className="body-copy mb-4">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bottom Subtle Indicator */}
                    <div className="pt-4 border-t border-surface-border/40 flex items-center justify-between text-xs font-mono text-primary-muted group-hover:text-primary transition-colors">
                      <span>PILLAR // 0{index + 1}</span>
                      <span className="flex items-center gap-1 text-[11px] text-accent-green">
                        <Check className="w-3 h-3" />
                        <span>VERIFIED</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Indicators / Dots */}
            <div className="pagination">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  aria-current={currentIndex === idx}
                  className="pagination-dot"
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Grid View Mode */
          <div className="card-grid">
            {featuresData.map((feature, index) => (
              <div
                key={feature.id}
                className="card flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-1">
                      {getIcon(feature.iconName)}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-background text-section border border-surface-border font-semibold">
                      {feature.metric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-primary mb-1 transition-colors">
                    {feature.title}
                  </h3>

                  <span className="text-sm text-section block mb-3 font-medium">
                    {feature.tagline}
                  </span>

                  <p className="body-copy mb-4">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-surface-border/40 flex items-center justify-between text-xs font-mono text-primary-muted group-hover:text-primary transition-colors">
                  <span>PILLAR // 0{index + 1}</span>
                  <span className="flex items-center gap-1 text-[11px] text-accent-green">
                    <Check className="w-3 h-3" />
                    <span>VERIFIED</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Technical Guarantee Banner */}
        <div className="card guarantee">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-accent-blue shrink-0" />
            <div>
              <h4 className="font-display font-semibold text-sm text-primary">Full Sprint Guarantee & Direct SLA</h4>
              <p className="body-copy">
                Every project comes with milestone tracking, fast delivery guarantees, dedicated Slack/Email access, and post-launch monitoring.
              </p>
            </div>
          </div>
          <div className="text-xs font-medium text-section">
            FAST DELIVERY // ZERO OVERHEAD // 100% IP OWNERSHIP
          </div>
        </div>

      </div>
    </section>
  );
};
