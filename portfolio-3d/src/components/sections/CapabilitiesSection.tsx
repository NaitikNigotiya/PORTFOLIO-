'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BarChart3 } from 'lucide-react';
import {
  SiFirebase,
  SiGithub,
  SiN8N,
  SiPwa,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { STACK_CATEGORIES, type StackBrandIconId } from '@/data/stack';

function StackBrandIcon({ id }: { id: StackBrandIconId }) {
  switch (id) {
    case 'react':
      return <SiReact className="h-5 w-5 text-[#61DAFB]" aria-hidden="true" />;
    case 'typescript':
      return <SiTypescript className="h-5 w-5 text-[#3178C6]" aria-hidden="true" />;
    case 'tailwindcss':
      return <SiTailwindcss className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />;
    case 'firebase':
      return <SiFirebase className="h-5 w-5 text-[#FFCA28]" aria-hidden="true" />;
    case 'vite':
      return <SiVite className="h-5 w-5 text-[#9382FF]" aria-hidden="true" />;
    case 'pwa':
      return <SiPwa className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case 'recharts':
      return <BarChart3 className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />;
    case 'github':
      return <SiGithub className="h-5 w-5 text-[#F0F0F0]" aria-hidden="true" />;
    case 'n8n':
      return <SiN8N className="h-5 w-5 text-[#FF6D5A]" aria-hidden="true" />;
  }
}

export function CapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentCategory = STACK_CATEGORIES[activeIdx];

  return (
    <section
      id="stack"
      className="relative border-t border-white/10 bg-[#0F0F0F] px-5 py-24 text-[#F0F0F0] sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 text-xs font-medium tracking-wider text-white/45 uppercase">
          What we build with
        </div>

        {/* Santalarch large horizontal selector strip */}
        <div
          role="group"
          aria-label="Technical capability disciplines"
          className="mb-14 flex flex-wrap gap-x-10 gap-y-4 border-b border-white/15 pb-8"
        >
          {STACK_CATEGORIES.map((category, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`text-left text-3xl font-normal tracking-[-0.04em] transition-opacity sm:text-5xl lg:text-6xl ${
                  isActive
                    ? 'text-[#F0F0F0] opacity-100'
                    : 'text-[#F0F0F0] opacity-25 hover:opacity-60'
                }`}
              >
                {category.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Active category description + minimal icon & tool strip */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm text-base leading-relaxed text-white/80 sm:text-lg">
              {currentCategory.description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
              {currentCategory.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-3.5 border-b border-white/10 pb-3.5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/[0.04]">
                    {item.iconId !== undefined ? (
                      <StackBrandIcon id={item.iconId} />
                    ) : (
                      <Image
                        src={item.iconSrc}
                        alt=""
                        width={20}
                        height={20}
                        sizes="20px"
                        className="h-5 w-5 object-contain"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-normal text-[#F0F0F0]">{item.name}</div>
                    <div className="truncate text-[11px] text-white/45">{item.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Santalarch bottom-right discipline progress readout */}
        <div className="font-mono-tabular mt-16 flex items-center justify-end gap-4 text-xs text-white/55">
          <span>{currentCategory.title}</span>
          <span>
            {currentCategory.index} | {String(STACK_CATEGORIES.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
