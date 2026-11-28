import React from 'react';
import { ProjectItem } from '../types';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

// The website previews share a browser frame. The illustration inside it
// follows the project subject, while the software preview uses a task board.
function WebsiteArtwork({ id }: { id: string }) {
  let motif: React.ReactNode;
  switch (id) {
    case 'proj-cafe-landing':
      motif = <>
        <path d="M-43 -13H28V-1A35.5 35.5 0 0 1-43 -1Z" fill="currentColor" />
        <path d="M28 -10H36C58 -10 53 16 29 14M-50 37H38M-21 -22C-30 -31 -11 -37 -18 -47M-2 -23C-9 -32 8 -37 2 -46" />
        <path d="M-35 -5V0Q-34 15 -23 21" className="art-ink" />
      </>;
      break;
    case 'proj-apparel-store':
      motif = <>
        <path d="M-18 -36L-39 -28 -55 -4 -36 6 -29 -4 -29 39H30V-4L37 6 55 -4 39 -28 18 -36Q0 -20 -18 -36Z" fill="currentColor" />
        <path d="M-18 -36Q0 -7 18 -36M-28 32H29M-46 -5L-36 0M37 0L47 -5" className="art-ink" />
        <path d="M10 -5H21V5L16 8 10 5Z" className="art-ink" />
      </>;
      break;
    case 'proj-service-quotes':
      motif = <>
        <path d="M-44 22A48 48 0 1 1 44 22" strokeWidth="9" opacity=".25" />
        <path d="M-44 22A48 48 0 0 1 24 -38" strokeWidth="9" />
        <path d="M0 0L24 -31" strokeWidth="4" />
        <circle r="6" fill="currentColor" /><path d="M-23 30H23M-12 38H12" />
      </>;
      break;
    default:
      motif = <>
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} rx="48" ry="16" transform={`rotate(${i * 20})`} />
        ))}
        <circle r="6" fill="currentColor" />
      </>;
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 300 130" className="project-art">
      <g fill="currentColor">
        <rect x="12" y="35" width="24" height="3" /><rect x="12" y="49" width="83" height="8" />
        <rect x="12" y="62" width="61" height="8" /><rect x="12" y="86" width="40" height="13" rx="6" fillOpacity=".3" />
      </g>
      <path d="M129 13V117" stroke="currentColor" opacity=".25" />
      <g transform="translate(211 65)" fill="none" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round">{motif}</g>
    </svg>
  );
}

function SoftwareArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 130" className="project-art">
      {[2, 3, 1].map((tasks, column) => (
        <g key={column} transform={`translate(${10 + column * 96} 12)`}>
          <rect width="87" height="107" rx="4" className="board-column" />
          <path d="M8 10H32" stroke="currentColor" strokeWidth="3" />
          {Array.from({ length: tasks }, (_, i) => (
            <g key={i} transform={`translate(7 ${20 + i * 28})`}>
              <rect width="73" height="23" rx="3" fill="currentColor" fillOpacity={column === 2 ? '.4' : '.15'} />
              <path d="M7 8H44M7 14H28" stroke="currentColor" strokeWidth="2" />
              <circle cx="64" cy="14" r="3" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, className = '' }) => {
  const { category, visualType } = project;

  return (
    <div className={`project-visual ${className}`}>
      {visualType === 'grid-dashboard' && (
        <div className="art-frame">
          <div className="art-toolbar">
            <span className="art-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="font-mono text-[9px] text-primary-muted">{project.badge}</span>
          </div>
          {category === 'Software' ? <SoftwareArtwork /> : <WebsiteArtwork id={project.id} />}
        </div>
      )}

      {visualType === 'motion-reel' && (
        <div className="relative w-5/6 h-4/5 rounded-lg border border-surface-border/10 bg-[#232136]/90 p-4 flex flex-col justify-between items-center text-center">
          <div className="w-full flex justify-between items-center text-[9px] font-mono text-primary-muted">
            <span className="text-accent-purple">REC [●] 4K 60FPS</span>
            <span>CHRONO 00:14:22</span>
          </div>

          <div className="relative flex items-center justify-center my-auto">
            <div className="w-14 h-14 rounded-full border-2 border-accent-purple/40 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-primary translate-x-0.5" />
              </div>
            </div>
          </div>

          {/* Audio Waveform Bars */}
          <div className="w-full flex items-center justify-center gap-1 h-6">
            {[40, 70, 30, 90, 60, 100, 45, 80, 50, 95, 30, 70, 85, 40].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-accent-purple/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {visualType === 'creative-poster' && (
        <div className="relative w-4/6 h-[88%] rounded-lg border-2 border-accent-purple/40 bg-[#1e1e2e] p-3 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[8px] tracking-widest text-accent-purple uppercase">// VISUAL SPEC</span>
            <span className="font-display font-extrabold text-xs text-primary">2026</span>
          </div>

          <div className="my-auto text-left">
            <div className="font-display font-extrabold text-2xl tracking-tighter text-transparent bg-clip-text bg-accent-purple leading-none mb-1">
              KUROGANE
            </div>
            <div className="font-mono text-[9px] text-accent-purple tracking-wider">
              黒鉄 // CYBER ARTISTRY
            </div>
          </div>

          <div className="border-t border-surface-border/10 pt-1.5 flex justify-between items-center text-[8px] font-mono text-primary-muted">
            <span>OMNIAFORE LAB</span>
            <span className="text-accent-purple">EDITION 01</span>
          </div>
        </div>
      )}

      {visualType === 'workflow-nodes' && (
        <div className="w-5/6 h-4/5 rounded-lg border border-surface-border/10 bg-[#232136]/90 p-3 flex items-center justify-between relative">
          {/* Node 1: Inbound Webhook */}
          <div className="w-16 h-12 rounded bg-[#1e1e2e] border border-accent-purple/50 p-1 flex flex-col justify-center items-center text-center">
            <div className="w-2 h-2 rounded-full bg-accent-purple mb-0.5" />
            <span className="font-mono text-[8px] text-primary">WEBHOOK</span>
          </div>

          {/* Connection Line */}
          <div className="flex-1 h-[2px] bg-accent-purple mx-1 relative">
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-purple" />
          </div>

          {/* Node 2: AI Processor */}
          <div className="w-18 h-14 rounded bg-[#1e1e2e] border border-accent-purple/80 p-1 flex flex-col justify-center items-center text-center">
            <span className="font-mono text-[8px] text-accent-purple">AI MODEL</span>
            <span className="font-mono text-[9px] text-primary font-bold">SYNTHEX</span>
          </div>

          {/* Connection Line */}
          <div className="flex-1 h-[2px] bg-accent-purple mx-1 relative">
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-purple" />
          </div>

          {/* Node 3: CRM Dispatch */}
          <div className="w-16 h-12 rounded bg-[#1e1e2e] border border-accent-purple/50 p-1 flex flex-col justify-center items-center text-center">
            <div className="w-2 h-2 rounded-full bg-accent-purple mb-0.5" />
            <span className="font-mono text-[8px] text-primary">DISPATCH</span>
          </div>
        </div>
      )}

      {/* Top Category Badge */}
      <div className="absolute top-2.5 left-2.5 z-10">
        <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-background text-primary border border-surface-border/10">
          {category}
        </span>
      </div>

      {/* Top Concept/Blueprint Badge */}
      <div className="absolute top-2.5 right-2.5 z-10">
        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-semibold uppercase bg-background text-section border border-surface-border">
          {project.badge}
        </span>
      </div>

    </div>
  );
};
