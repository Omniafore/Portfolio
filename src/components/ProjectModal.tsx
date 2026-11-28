import React, { useEffect, useRef } from 'react';
import { X, Check, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { ProjectItem } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (serviceName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onInquire }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el || !project) return;
    el.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  if (!project) return null;

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="card">
        {/* Top Bar with Close */}
        <div className="flex items-start justify-between gap-2 pb-4 mb-6 border-b border-surface-border/60">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-accent-purple tracking-wider uppercase">
              // ARCHIVE SPECIFICATION
            </span>
            <span className="text-primary-muted">•</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface text-accent-purple">
              {project.badge}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-surface hover:bg-surface-cardHover text-primary hover:text-primary transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Preview */}
        <div className="mb-6">
          <ProjectVisual project={project} className="modal-visual" />
        </div>

        {/* Title & Tagline */}
        <h2 id="project-title" className="font-display font-bold text-2xl sm:text-3xl text-primary mb-2">
          {project.title}
        </h2>
        <p className="text-primary-muted text-base mb-4">
          {project.tagline}
        </p>

        {/* Detailed Overview */}
        <div className="mb-6">
          <h4 className="text-xs text-accent-purple uppercase tracking-wider mb-2 font-semibold">
            // ARCHITECTURAL OVERVIEW
          </h4>
          <p className="body-copy">
            {project.detailedOverview}
          </p>
        </div>

        {/* Key Deliverables & Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="card-pad rounded-xl bg-surface/40 border border-surface-border/60">
            <h5 className="font-display text-sm text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
              <span>Core Capabilities</span>
            </h5>
            <ul className="space-y-2 text-base text-primary">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-purple shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-pad rounded-xl bg-surface/40 border border-surface-border/60">
            <h5 className="font-display text-sm text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-accent-purple" />
              <span>Scope Deliverables</span>
            </h5>
            <ul className="space-y-2 text-base text-primary">
              {project.deliverables.map((del, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-purple shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h5 className="text-xs text-primary-muted uppercase tracking-wider mb-2 font-semibold">
            // TECHNOLOGY STACK
          </h5>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#1e1e2e] border border-surface-border text-xs font-mono text-accent-purple"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-surface-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm text-primary-muted text-center sm:text-left">
            * Note: Demonstrative concept specification for OMNIAFORE agency practice.
          </span>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-surface text-sm text-primary hover:text-primary transition-colors cursor-pointer"
            >
              Close Spec
            </button>
            <button
              onClick={() => {
                onClose();
                onInquire(project.category);
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-semibold text-[#1e1e2e] bg-accent-purple transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
