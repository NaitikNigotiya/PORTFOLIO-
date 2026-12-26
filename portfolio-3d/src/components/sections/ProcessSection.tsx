'use client';

import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { EXPERIENCES, JOURNEY_MILESTONES, PROCESS_STEPS } from '@/data/profile';

type LedgerMode = 'experience' | 'process' | 'timeline';

export function ProcessSection() {
  const [mode, setMode] = useState<LedgerMode>('experience');
  const [openId, setOpenId] = useState<string | null>(EXPERIENCES[0].id);

  const toggleRow = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-[#0F0F0F] px-5 py-24 text-[#F0F0F0] sm:px-8 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left column: Santalarch calm single editorial sentence + mode switch */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-6">
            <p className="max-w-xs text-sm leading-relaxed text-white/75 sm:text-base">
              Every project and role is structured through a sequence of clearly defined execution
              stages.
            </p>

            <div className="flex flex-wrap gap-5 text-xs">
              {(
                [
                  { id: 'experience', label: 'Experience' },
                  { id: 'process', label: 'Process' },
                  { id: 'timeline', label: 'Timeline' },
                ] as const
              ).map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setMode(tab.id);
                      setOpenId(null);
                    }}
                    className={`min-h-[36px] tracking-tight transition-opacity ${
                      active
                        ? 'underline decoration-1 underline-offset-4 opacity-100'
                        : 'opacity-45 hover:opacity-85'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="font-mono-tabular hidden text-[11px] tracking-wider text-white/35 uppercase lg:inline">
            2025 — PRESENT
          </span>
        </div>

        {/* Right column: Giant minimalist '+' expandable Santalarch rows */}
        <div className="lg:col-span-7">
          {mode === 'experience' ? (
            <div className="divide-y divide-white/15 border-y border-white/15">
              {EXPERIENCES.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleRow(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-opacity hover:opacity-75 sm:py-7"
                    >
                      <span className="text-2xl font-normal tracking-tight sm:text-4xl">
                        {item.role}
                      </span>
                      {isOpen ? (
                        <Minus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen ? (
                      <div className="space-y-4 pb-7 text-sm text-white/70">
                        <div className="font-mono-tabular flex flex-wrap gap-4 text-xs text-white/50">
                          <span>{item.organization}</span>
                          <span>{item.period}</span>
                        </div>
                        <p className="max-w-xl leading-relaxed">{item.summary}</p>
                        {item.links.length > 0 ? (
                          <div className="flex flex-wrap gap-5 pt-1 text-xs text-white/90">
                            {item.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="santal-link-underline inline-flex items-center gap-1"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}

          {mode === 'process' ? (
            <div className="divide-y divide-white/15 border-y border-white/15">
              {PROCESS_STEPS.map((step) => {
                const isOpen = openId === step.step;
                return (
                  <div key={step.step}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleRow(step.step)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-opacity hover:opacity-75 sm:py-7"
                    >
                      <span className="text-2xl font-normal tracking-tight sm:text-4xl">
                        {step.title}
                      </span>
                      {isOpen ? (
                        <Minus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen ? (
                      <p className="max-w-xl pb-7 text-sm leading-relaxed text-white/70">
                        {step.detail}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}

          {mode === 'timeline' ? (
            <div className="divide-y divide-white/15 border-y border-white/15">
              {JOURNEY_MILESTONES.map((milestone) => {
                const isOpen = openId === milestone.id;
                return (
                  <div key={milestone.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleRow(milestone.id)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-opacity hover:opacity-75 sm:py-7"
                    >
                      <span className="text-2xl font-normal tracking-tight sm:text-4xl">
                        {milestone.title}
                      </span>
                      {isOpen ? (
                        <Minus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0 opacity-75" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen ? (
                      <div className="space-y-2 pb-7 text-sm text-white/70">
                        <div className="font-mono-tabular text-xs text-white/50">
                          {milestone.period} · {milestone.kicker}
                        </div>
                        <p className="max-w-xl leading-relaxed">{milestone.description}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
