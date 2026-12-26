import { PROFILE } from '@/data/profile';

export function Footer() {
  return (
    <footer
      className="border-t px-5 py-6 sm:px-8"
      style={{ borderColor: 'var(--santal-hairline)' }}
    >
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 text-[11px] opacity-65">
        <span>{PROFILE.name} — Frontend &amp; Spatial Systems</span>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="santal-link-underline"
          >
            Instagram
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="santal-link-underline"
          >
            GitHub
          </a>
          <a href="#home" className="santal-link-underline">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
