'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { useOptionalScrollControl } from '@/components/motion/SmoothScrollContext';
import { CERTIFICATES, type CertificateItem } from '@/data/certificates';

const subscribe = () => () => {};

export function CertificatesSection() {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { pauseScroll, resumeScroll } = useOptionalScrollControl();

  useEffect(() => {
    if (!activeCertificate) return;
    pauseScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      resumeScroll();
    };
  }, [activeCertificate, pauseScroll, resumeScroll]);

  return (
    <section
      id="certificates"
      className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 lg:py-28"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">Verified Credentials</h2>
          <p className="mt-3 max-w-xs text-xs leading-relaxed opacity-65 sm:text-sm">
            Academic publishing, engineering ethics, microprocessor coursework, and hackathon
            recognitions.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y border-y" style={{ borderColor: 'var(--santal-hairline)' }}>
            {CERTIFICATES.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    aria-label={`Inspect ${cert.title} certificate`}
                    className="relative hidden h-12 w-16 shrink-0 overflow-hidden bg-neutral-200 sm:block"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={cert.imageWidth}
                      height={cert.imageHeight}
                      sizes="64px"
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div>
                    <h3 className="text-sm font-medium tracking-tight sm:text-base">
                      {cert.title}
                    </h3>
                    <p className="text-xs opacity-60">
                      {cert.issuer} · {cert.displayDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    className="santal-link-underline inline-flex items-center gap-1"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="santal-link-underline inline-flex items-center gap-1 opacity-75 hover:opacity-100"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lightbox modal */}
      {activeCertificate && isClient
        ? createPortal(
            <div
              data-lenis-prevent
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0F0F]/75 p-4 backdrop-blur-[2px]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              onClick={() => setActiveCertificate(null)}
            >
              <div
                data-lenis-prevent
                className="max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain border border-neutral-400 bg-[#F0F0F0] text-[#0F0F0F]"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-neutral-300 px-5 py-3.5">
                  <div>
                    <span className="font-mono-tabular text-[11px] tracking-wider text-neutral-600 uppercase">
                      {activeCertificate.issuer}
                    </span>
                    <h3
                      id="certificate-modal-title"
                      className="text-base font-medium tracking-tight sm:text-lg"
                    >
                      {activeCertificate.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="bg-[#E8E8E8] p-4 sm:p-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <Image
                      src={activeCertificate.image}
                      alt={activeCertificate.title}
                      width={activeCertificate.imageWidth}
                      height={activeCertificate.imageHeight}
                      sizes="(max-width: 768px) 95vw, 720px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-300 px-5 py-3.5">
                  <span className="font-mono-tabular text-xs text-neutral-600">
                    Issued {activeCertificate.displayDate} · {activeCertificate.recipient}
                  </span>
                  {activeCertificate.verifyUrl ? (
                    <a
                      href={activeCertificate.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="santal-link-underline inline-flex items-center gap-1 text-xs font-medium text-[#0F0F0F]"
                    >
                      <span>Verify on Coursera</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
