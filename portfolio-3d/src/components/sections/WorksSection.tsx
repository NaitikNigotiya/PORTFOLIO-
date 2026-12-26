'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { MaskedHeading } from '@/components/motion/MaskedHeading';
import { CaseStudyDrawer } from '@/components/sections/CaseStudyDrawer';
import { PROJECT_FILTERS, PROJECTS, type ProjectFilter, type ProjectItem } from '@/data/projects';

export function WorksSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [showAllInAll, setShowAllInAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return showAllInAll ? PROJECTS : PROJECTS.slice(0, 5);
    }
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter, showAllInAll]);

  return (
    <section
      id="works"
      className="relative bg-[#0F0F0F] px-5 py-24 text-[#F0F0F0] sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Santalarch centered minimal title + quiet filter tabs */}
        <div className="mb-16 flex flex-col items-center gap-6 text-center">
          <MaskedHeading
            as="h2"
            text="Our Featured Works"
            className="text-xl font-normal tracking-tight sm:text-2xl"
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-center gap-6"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] text-xs tracking-tight transition-opacity ${
                    isActive
                      ? 'underline decoration-1 underline-offset-4 opacity-100'
                      : 'opacity-45 hover:opacity-85'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean dark architectural plates with open negative space */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
          {filteredProjects.map((project, idx) => {
            const isLead = idx === 0 && filteredProjects.length % 2 === 1;
            const primaryLink = project.links[0];

            return (
              <article
                key={project.id}
                className={`swiss-card-group flex flex-col ${isLead ? 'md:col-span-2 lg:mx-auto lg:w-4/5' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} case study`}
                  style={{
                    aspectRatio: isLead
                      ? `${project.imageWidth} / ${project.imageHeight}`
                      : '16 / 9',
                  }}
                  className="swiss-card-media swiss-plate-3d relative block w-full overflow-hidden bg-[#171717] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0F0F0]"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes={
                      isLead ? '(max-width: 1024px) 100vw, 75vw' : '(max-width: 768px) 100vw, 45vw'
                    }
                    className="object-cover object-top"
                  />
                </button>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-[11px] text-white/45">
                        {project.index}
                      </span>
                      <h3 className="text-lg font-normal tracking-tight sm:text-xl">
                        <Link href={`/works/${project.slug}`} className="hover:opacity-75">
                          {project.title}
                        </Link>
                      </h3>
                    </div>
                    <p className="max-w-lg text-xs text-white/55 sm:text-sm">{project.summary}</p>
                  </div>

                  <div className="flex items-center gap-5 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="santal-link-underline inline-flex items-center gap-1 text-white/85"
                    >
                      <span>Case Study</span>
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>

                    {primaryLink ? (
                      <a
                        href={primaryLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="santal-link-underline inline-flex items-center gap-1 text-white/60 hover:text-white"
                      >
                        <span>{primaryLink.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Santalarch understated "Load more" toggle */}
        {activeFilter === 'All' && !showAllInAll ? (
          <div className="mt-20 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAll(true)}
              className="santal-link-underline min-h-[40px] px-4 py-2 text-xs tracking-tight text-white/80 hover:text-white"
            >
              Load more ({PROJECTS.length - 5} archived)
            </button>
          </div>
        ) : null}
      </div>

      <CaseStudyDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
