import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BuildButton } from './BuildButton';
import { useCarousel } from './useCarousel';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectItem } from '../types';
import { ProjectVisual } from './ProjectVisual';
import { ProjectModal } from './ProjectModal';

export const FeaturedProjectsSlider: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Take top 6 featured projects
  const featured = projectsData.slice(0, 6);

  const { track, currentIndex, maxIndex, goTo } = useCarousel(featured.length);

  return (
    <section id="featured" className="portfolio-section section-space">
      <div className="shell">
        
        {/* Header */}
        <div className="section-heading with-controls">
          <div>
            <div className="eyebrow">
              <span>// FEATURED WEB PROJECTS</span>
            </div>
            <h2 className="section-title">
              Selected Web Development Work.
            </h2>
            <p className="section-intro">
              From high-conversion business websites to responsive e-commerce storefronts and interactive web apps, explore our featured builds.
            </p>
          </div>

          {/* Controls & Full Archive Link */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-primary bg-surface-card hover:bg-surface-cardHover border border-surface-border hover:border-accent-purple transition-all duration-200"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-section" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={() => goTo(currentIndex - 1)}
                className="icon-button"
                aria-label="Previous work"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(currentIndex + 1)}
                className="icon-button"
                aria-label="Next work"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div>
          <div className="carousel-track" ref={track}>
            {featured.map((project) => (
              <div
                key={project.id}
                className="min-w-0"
              >
                <div className="card project-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}>
                  <div>
                    {/* Visual Preview */}
                    <div className="project-preview">
                      <ProjectVisual project={project} />
                    </div>

                    {/* Metadata Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-section tracking-wider uppercase font-semibold">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-section px-2 py-0.5 rounded bg-[#1e1e2e] border border-surface-border">
                        {project.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-xl text-primary mb-2 transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="body-copy mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-surface-border/50">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1e1e2e] text-primary-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="inspect-project">
                      <span>Inspect Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
        <div className="carousel-footer">
          <div className="pagination">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                aria-current={currentIndex === idx}
                className="pagination-dot"
                aria-label={`Go to featured slide ${idx + 1}`}
              />
            ))}
          </div>
          <BuildButton />
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={() => {
          setSelectedProject(null);
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView();
        }}
      />
    </section>
  );
};
