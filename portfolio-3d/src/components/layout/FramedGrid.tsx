'use client';

import type { ReactNode } from 'react';

export function ArchitecturalGuides() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 mx-auto max-w-[1600px]"
    >
      {/* Primary center axis line (Santalarch vertical datum) */}
      <div
        className="absolute top-0 bottom-0 left-1/2 w-px"
        style={{ backgroundColor: 'var(--santal-hairline)' }}
      />
      {/* Left architectural alignment rail */}
      <div
        className="absolute top-0 bottom-0 left-[12.5%] hidden w-px lg:block"
        style={{ backgroundColor: 'var(--santal-hairline)', opacity: 0.45 }}
      />
      {/* Right architectural alignment rail */}
      <div
        className="absolute top-0 bottom-0 left-[87.5%] hidden w-px lg:block"
        style={{ backgroundColor: 'var(--santal-hairline)', opacity: 0.45 }}
      />
    </div>
  );
}

export function FramedShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh w-full overflow-x-clip">
      <ArchitecturalGuides />
      <div className="relative z-20">{children}</div>
    </div>
  );
}
