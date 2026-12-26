import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/profile';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100svh-12rem)] w-full max-w-[1600px] flex-col justify-between overflow-hidden px-5 pt-10 pb-6 sm:px-8 lg:min-h-[calc(100svh-20.5rem)] lg:pt-12"
    >
      {/* Subtle Santalarch architectural diagonal hairline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="0"
          y1="0"
          x2="1600"
          y2="720"
          stroke="currentColor"
          strokeOpacity="0.07"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left aligned to Santalarch 12.5% column */}
        <div className="lg:col-span-6 lg:pl-[19%]">
          <p className="text-xs leading-snug font-medium tracking-tight opacity-85 sm:text-sm">
            Bold systems.
            <br />
            Quiet execution.
          </p>
        </div>

        {/* Right aligned cleanly against center vertical axis line */}
        <div className="space-y-6 lg:col-span-6 lg:pl-[4%]">
          <h1 className="max-w-md text-2xl leading-[1.12] font-normal tracking-[-0.03em] sm:text-3xl lg:text-[2.35rem]">
            Frontend engineer and visual designer built on uncompromising precision and intent.
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium tracking-tight">
            <a href="#works" className="santal-link-underline">
              Explore works
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="santal-link-underline inline-flex items-center gap-1 opacity-75 hover:opacity-100"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Santalarch bottom center-right scroll prompt */}
      <div className="relative z-10 flex items-center justify-end pt-6 lg:pr-[38%]">
        <span className="text-[11px] font-medium tracking-tight opacity-65">
          Scroll to discover
        </span>
      </div>
    </section>
  );
}
