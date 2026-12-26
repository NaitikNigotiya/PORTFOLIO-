import Image from 'next/image';
import { MaskedHeading } from '@/components/motion/MaskedHeading';
import { PROFILE } from '@/data/profile';

export function AboutSection() {
  return (
    <>
      {/* Act 1: Clean Obsidian Editorial Philosophy */}
      <section
        id="philosophy"
        className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-[#0F0F0F] px-5 py-24 text-[#F0F0F0] sm:px-8 lg:py-32"
      >
        <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7 lg:pl-[10%]">
            <MaskedHeading
              as="h2"
              text="Architecture Shapes Experience"
              className="text-4xl font-normal tracking-[-0.04em] leading-[0.94] sm:text-6xl lg:text-7xl"
            />
            <p className="max-w-lg text-base leading-relaxed text-[#F0F0F0]/75 sm:text-lg">
              {PROFILE.bio[0]} Working across React, Next.js, TypeScript, and visual brand systems —
              transforming complex specifications into software with clarity and physical restraint.
            </p>
            <div className="font-mono-tabular flex flex-wrap gap-6 pt-2 text-xs tracking-wider text-[#F0F0F0]/55 uppercase">
              <span>{PROFILE.university}</span>
              <span>CGPA {PROFILE.cgpa}</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="flex justify-start lg:col-span-5 lg:justify-center">
            <div className="w-full max-w-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#161616]">
                <Image
                  src={PROFILE.aboutImage}
                  alt={PROFILE.name}
                  width={1365}
                  height={1024}
                  data-parallax-shift
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] tracking-tight text-white/55">
                <span>{PROFILE.name}</span>
                <span>{PROFILE.coordinates}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 2: Santalarch Split Typography Beat ("WE / CODE DESIGN ENGINEER SHIP") */}
      <section className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 lg:py-36">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="block text-[clamp(3.5rem,10vw,8.5rem)] font-medium tracking-[-0.055em] leading-[0.86]">
              WE
            </span>
          </div>

          <div className="space-y-1 lg:col-span-6">
            {['CODE', 'DESIGN', 'ENGINEER', 'SHIP'].map((verb) => (
              <div
                key={verb}
                className="text-[clamp(2.8rem,7.2vw,6.2rem)] font-medium tracking-[-0.055em] leading-[0.9]"
              >
                {verb}
              </div>
            ))}
            <p className="mt-8 max-w-md text-sm leading-relaxed opacity-75 sm:text-base">
              {PROFILE.bio[1]}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
