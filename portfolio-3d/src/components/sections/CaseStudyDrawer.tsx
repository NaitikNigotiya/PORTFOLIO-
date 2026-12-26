'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { useOptionalScrollControl } from '@/components/motion/SmoothScrollContext';
import type { ProjectItem } from '@/data/projects';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const subscribe = () => () => {};

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { pauseScroll, resumeScroll } = useOptionalScrollControl();

  useEffect(() => {
    if (!project) return;

    pauseScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      resumeScroll();
    };
  }, [project, onClose, pauseScroll, resumeScroll]);

  if (!project || !isClient) return null;

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex justify-end bg-[#0E0E0E]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-neutral-400 bg-[#F0F0F0] text-[#0E0E0E]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Fixed header bar */}
        <div className="shrink-0 flex items-center justify-between border-b border-neutral-300 bg-[#F0F0F0] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tabular border border-neutral-400 px-2 py-0.5 text-[11px] font-medium text-[#0E0E0E]">
              [{project.index}]
            </span>
            <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-[#8F2424] uppercase">
              {project.discipline}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="swiss-ink-btn swiss-hover-fill inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-neutral-400 text-[#0E0E0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F2424]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dedicated scrollable content pane isolated from Lenis */}
        <div
          ref={scrollContainerRef}
          data-lenis-prevent
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus:outline-none"
        >
          {/* Media preview with fixed natural aspect ratio */}
          <div className="border-b border-neutral-300 bg-[#EAEAEA] p-5 sm:p-7">
            <div
              style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
              className="relative w-full overflow-hidden border border-neutral-300 bg-[#171717]"
            >
              <Image
                src={project.image}
                alt={`${project.title} project preview`}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono-tabular text-[11px] tracking-wider text-neutral-600 uppercase">
                DATE: {project.displayDate}
              </span>
              <span className="font-mono-tabular text-[11px] tracking-wider text-neutral-600 uppercase">
                SLUG: /works/{project.slug}
              </span>
            </div>
          </div>

          {/* Case study body */}
          <div className="flex flex-col gap-6 p-5 sm:p-7">
            <div className="space-y-2.5">
              <h3
                id="case-study-drawer-title"
                className="text-2xl font-semibold tracking-tight text-[#0E0E0E] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="text-base leading-relaxed text-neutral-800">{project.summary}</p>
            </div>

            <div className="border border-neutral-300 bg-[#EAEAEA] p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[#8F2424]" aria-hidden="true" />
                <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#0E0E0E] uppercase">
                  System Architecture Note
                </span>
              </div>
              <p className="text-sm leading-relaxed text-neutral-800">{project.architectureNote}</p>
            </div>

            <div>
              <h4 className="font-mono-tabular mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-neutral-600 uppercase">
                Key Deliverables
              </h4>
              <ul className="divide-y divide-neutral-300 border border-neutral-300">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 px-4 py-3 text-sm text-[#111111]"
                  >
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8F2424]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tabular mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-neutral-600 uppercase">
                Complete Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tabular border border-neutral-300 bg-[#EAEAEA] px-2.5 py-1 text-[11px] text-[#0E0E0E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer links */}
          <div className="border-t border-neutral-300 bg-[#EAEAEA] p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    link.variant === 'primary'
                      ? 'swiss-ink-btn inline-flex min-h-[42px] items-center gap-1.5 border border-[#0E0E0E] bg-[#0E0E0E] px-4 py-2 text-xs font-medium text-[#F0F0F0] hover:border-[#8F2424] hover:bg-[#8F2424]'
                      : 'swiss-ink-btn swiss-hover-fill inline-flex min-h-[42px] items-center gap-1.5 border border-neutral-400 bg-[#F0F0F0] px-4 py-2 text-xs font-medium text-[#0E0E0E]'
                  }
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
              <Link
                href={`/works/${project.slug}`}
                onClick={onClose}
                className="swiss-ink-btn swiss-hover-red ml-auto inline-flex min-h-[42px] items-center gap-1.5 border border-neutral-400 px-4 py-2 font-mono text-[11px] font-medium tracking-wider text-[#0E0E0E] uppercase"
              >
                <span>Dedicated Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
