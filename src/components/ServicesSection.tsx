import React, { useState } from 'react';
import { BuildButton } from './BuildButton';
import { useCarousel } from './useCarousel';
import { 
  Globe, 
  Film, 
  Palette, 
  Cpu, 
  Bot, 
  ArrowUpRight, 
  ChevronDown, 
  Check, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  LayoutGrid
} from 'lucide-react';
import { servicesData } from '../data/services';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const { track, currentIndex, maxIndex, goTo } = useCarousel(servicesData.length, viewMode === 'slider');

  const toggleExpand = (id: string) => {
    setExpandedCardId(expandedCardId === id ? null : id);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-6 h-6 text-section" />;
      case 'Film':
        return <Film className="w-6 h-6 text-section" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-section" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-section" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-section" />;
      default:
        return <Sparkles className="w-6 h-6 text-section" />;
    }
  };

  const renderCard = (service: ServiceItem) => {
    const isExpanded = expandedCardId === service.id;

    return (
      <div
        key={service.id}
        className="card flex h-full flex-col justify-between"
      >
        <div className="flex flex-col flex-grow">
          {/* Top Bar: Number & Icon */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs font-medium text-section">
              {service.number}
            </span>
            <div className="p-1">
              {getIcon(service.iconName)}
            </div>
          </div>

          {/* Service Title */}
          <div className="mb-3">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-primary transition-colors leading-tight">
              {service.title}
            </h3>
          </div>

          {/* Short Description */}
          <div className="mb-5">
            <p className="body-copy">
              {service.shortDesc}
            </p>
          </div>

          {/* Tech Tags preview */}
          <div className="flex flex-wrap items-start gap-1.5 mb-4 min-h-[2rem]">
            {service.techTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1e1e2e] text-primary-muted border border-surface-border/80 shrink-0"
              >
                {tag}
              </span>
            ))}
            {service.techTags.length > 3 && (
              <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-surface text-section shrink-0">
                +{service.techTags.length - 3} more
              </span>
            )}
          </div>

          {/* Expandable Details Container */}
            {isExpanded && (
              <div className="overflow-hidden pt-3 border-t border-surface-border/60 mb-4">
                <div className="text-xs text-section mb-2 tracking-wider uppercase font-semibold">
                  // DELIVERABLES & SCOPE
                </div>
                <ul className="space-y-2 mb-4">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-base text-primary">
                      <Check className="w-3.5 h-3.5 text-section mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-xs text-section mb-2 tracking-wider uppercase font-semibold">
                  // STACK HIGHLIGHTS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {service.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card text-section border border-surface-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* Card Actions Footer - Anchored to bottom */}
        <div className="pt-4 border-t border-surface-border/40 mt-auto flex items-center justify-between">
          <button
            aria-expanded={isExpanded}
            onClick={() => toggleExpand(service.id)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary-muted hover:text-primary transition-colors cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Specs' : 'Expand Specs'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                isExpanded ? 'rotate-180 text-section' : ''
              }`}
            />
          </button>

          <button
            onClick={() => {
              if (onSelectService) {
                onSelectService(service.title);
              } else {
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView();
              }
            }}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-section cursor-pointer"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="services" className="portfolio-section section-space">
      <div className="shell">
        
        {/* Section Header */}
        <div className="section-heading with-controls">
          <div>
            <div className="eyebrow">
              <span>// 02 CORE CAPABILITIES</span>
            </div>
            <h2 className="section-title">
              What We Bring to Life.
            </h2>
            <p className="section-intro">
              Six specialized disciplines unified by technical precision, modern aesthetics, and seamless execution.
            </p>
          </div>

          {/* Controls: Mode Switch & Prev/Next */}
          <div className="flex items-center gap-3 shrink-0">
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

            {viewMode === 'slider' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => goTo(currentIndex - 1)}
                  className="icon-button"
                  aria-label="Previous service"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => goTo(currentIndex + 1)}
                  className="icon-button"
                  aria-label="Next service"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div ref={track} className={viewMode === 'slider' ? 'carousel-track' : 'card-grid'}>
          {servicesData.map(renderCard)}
        </div>

        <div className="carousel-footer">
          {viewMode === 'slider' && (
            <div className="pagination">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  aria-current={currentIndex === idx}
                  className="pagination-dot"
                  aria-label={`Go to service slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
          <BuildButton />
        </div>
      </div>
    </section>
  );
};
