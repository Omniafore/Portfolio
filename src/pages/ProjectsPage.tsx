import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowUpRight, ArrowLeft, Terminal, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types';
import { ProjectVisual } from '../components/ProjectVisual';
import { ProjectModal } from '../components/ProjectModal';

const categories: ProjectCategory[] = ['All', 'Websites', 'Software'];

export const ProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const navigate = useNavigate();

  // Filtered projects list based on Category and Search Query
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Handle case study inquiry
  const handleInquireFromModal = (category: string) => {
    let serviceMapping = 'Website Development';
    if (category === 'Video') serviceMapping = 'Video Editing & Animation';
    else if (category === 'Graphics') serviceMapping = 'Graphic Design & Image Editing';
    else if (category === 'Software') serviceMapping = 'Custom Software & Digital Platforms';
    else if (category === 'Automation') serviceMapping = 'AI & Business Automation';

    navigate('/#contact');
  };

  return (
    <main className="section-space projects-page">
      <div className="shell">
        {/* Top Breadcrumb & Return CTA */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-primary-muted hover:text-primary transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <div className="font-mono text-xs text-accent-purple flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-green" />
            <span>PROJECT ARCHIVE // LIVE REPOSITORY</span>
          </div>
        </div>

        {/* Page Header */}
        <div className="section-heading">
          <div className="eyebrow">
            <span>// 05 DIGITAL PORTFOLIO & WEB PROJECTS</span>
          </div>
          <h1 className="section-title">
            Curated Web Development Work.
          </h1>
          <p className="section-intro">
            Explore our portfolio of responsive web applications, modern business landing pages, e-commerce storefronts,
            and agile software tools. Engineered for fast load times, clean code architecture, and high conversion.
          </p>
        </div>

        {/* Controls Bar: Category Filters & Search */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-border pb-6">

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const count = cat === 'All'
                ? projectsData.length
                : projectsData.filter(p => p.category === cat).length;
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-accent-purple text-background font-semibold'
                      : 'bg-surface/80 text-primary-muted hover:text-primary hover:bg-surface-cardHover border border-surface-border'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded ${isActive ? 'bg-surface text-primary font-bold' : 'bg-[#1e1e2e] text-primary-muted'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-primary-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stack, title, scope..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-16 py-2 rounded-lg bg-[#232136] border border-surface-border text-base text-primary focus:outline-none focus:border-accent-purple transition-all placeholder:text-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-sm text-primary-muted hover:text-primary"
              >
                CLEAR
              </button>
            )}
          </div>

        </div>

        {/* Projects Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <div className="project-gallery">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="card project-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div>
                    {/* Thumbnail Preview Visual */}
                    <div className="project-preview">
                      <ProjectVisual project={project} />
                    </div>

                    {/* Category & Badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-accent-purple tracking-wider uppercase">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-accent-purple px-2 py-0.5 rounded bg-[#1e1e2e] border border-surface-border">
                        {project.badge}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-display font-bold text-xl text-primary mb-2 group-hover:text-accent-purple transition-colors">
                      {project.title}
                    </h3>

                    {/* Short Description */}
                    <p className="body-copy mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Card Footer: Tech tags & View Trigger */}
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
                      <span>Inspect Specification</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}

          </div>
        ) : (
          /* Empty State */
          <div className="py-20 text-center flex flex-col items-center">
            <Terminal className="w-12 h-12 text-primary-muted mb-4" />
            <h3 className="font-display font-semibold text-lg text-primary mb-2">No matching archive items found</h3>
            <p className="body-copy max-w-sm mb-6">
              Try adjusting your search criteria or resetting category filters to display all agency concept items.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-surface text-sm text-primary border border-surface-border hover:border-accent-purple transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Custom Project Callout */}
        <div className="card mt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs text-accent-purple block mb-1 uppercase tracking-wider">
              // BESPOKE SPECIFICATIONS
            </span>
            <h3 className="font-display font-bold text-2xl text-primary mb-2">
              Have a unique requirement beyond these concepts?
            </h3>
            <p className="body-copy max-w-xl">
              Our engineering team designs custom tailored architectures for startups, established enterprises, and creative founders.
            </p>
          </div>

          <button
            onClick={() => navigate('/#contact')}
            className="shrink-0 px-6 py-3.5 rounded-lg text-sm font-semibold tracking-wider uppercase text-[#1e1e2e] bg-accent-purple transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span>Initiate Project Brief</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Project Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromModal}
      />

    </main>
  );
};
