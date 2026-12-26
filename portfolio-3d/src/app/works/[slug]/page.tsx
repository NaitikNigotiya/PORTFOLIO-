import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { FramedShell } from '@/components/layout/FramedGrid';
import { PROJECTS } from '@/data/projects';

interface ProjectRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: 'Project Not Found — Naitik Nigotiya' };
  }
  return {
    title: `${project.title} — Case Study · Naitik Nigotiya`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectRouteProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <FramedShell>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-sm"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--santal-paper) 90%, transparent)',
          borderColor: 'var(--santal-hairline)',
        }}
      >
        <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/#works"
            className="santal-link-underline inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-tight"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Works</span>
          </Link>
          <span className="font-mono-tabular text-[11px] opacity-60">
            {project.index} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:py-24">
        {/* Title & metadata header */}
        <section className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono-tabular block text-xs tracking-wider opacity-60 uppercase">
              {project.discipline} · {project.displayDate}
            </span>
            <h1 className="text-4xl font-normal tracking-[-0.04em] sm:text-6xl">{project.title}</h1>
            <p className="max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-col justify-end gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-5 text-xs font-medium">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="santal-link-underline inline-flex items-center gap-1"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase image plate */}
        <section className="mb-16">
          <div
            style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
            className="relative w-full overflow-hidden bg-[#171717]"
          >
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 1600px) 100vw, 1440px"
              className="object-cover object-top"
            />
          </div>
        </section>

        {/* Architecture & Stack */}
        <section
          className="grid grid-cols-1 gap-12 border-t pt-14 lg:grid-cols-12"
          style={{ borderColor: 'var(--santal-hairline)' }}
        >
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-xs font-medium tracking-wider opacity-50 uppercase">
              System Architecture
            </h2>
            <p className="max-w-2xl text-base leading-relaxed opacity-85">
              {project.architectureNote}
            </p>

            <h3 className="pt-4 text-xs font-medium tracking-wider opacity-50 uppercase">
              Key Deliverables
            </h3>
            <ul className="divide-y border-y" style={{ borderColor: 'var(--santal-hairline)' }}>
              {project.highlights.map((item) => (
                <li key={item} className="py-3.5 text-sm opacity-85">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h2 className="mb-4 text-xs font-medium tracking-wider opacity-50 uppercase">
              Technical Stack
            </h2>
            <ul className="divide-y border-y" style={{ borderColor: 'var(--santal-hairline)' }}>
              {project.stack.map((tech) => (
                <li key={tech} className="font-mono-tabular py-3 text-xs">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next / Previous */}
        <nav
          aria-label="Adjacent projects"
          className="mt-20 grid grid-cols-1 gap-8 border-t pt-10 sm:grid-cols-2"
          style={{ borderColor: 'var(--santal-hairline)' }}
        >
          <Link href={`/works/${prevProject.slug}`} className="group flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 opacity-50" aria-hidden="true" />
            <div>
              <span className="font-mono-tabular block text-[11px] opacity-50">
                Previous {prevProject.index}
              </span>
              <span className="santal-link-underline text-lg font-normal">{prevProject.title}</span>
            </div>
          </Link>

          <Link
            href={`/works/${nextProject.slug}`}
            className="group flex items-center justify-end gap-3 text-right"
          >
            <div>
              <span className="font-mono-tabular block text-[11px] opacity-50">
                Next {nextProject.index}
              </span>
              <span className="santal-link-underline text-lg font-normal">{nextProject.title}</span>
            </div>
            <ArrowRight className="h-4 w-4 opacity-50" aria-hidden="true" />
          </Link>
        </nav>
      </main>

      <Footer />
    </FramedShell>
  );
}
