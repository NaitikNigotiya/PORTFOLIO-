'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const SERVICE_OPTIONS = [
  'Web Development',
  'Frontend Development',
  'Full Stack Web Application',
  'UI/UX Design',
  'Portfolio Website',
  'Business Website',
  'Landing Page',
  'n8n Workflow Automation',
  'Custom Project',
] as const;

const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000+',
  "Let's Discuss",
] as const;

const TIMELINE_OPTIONS = [
  'ASAP',
  'Within 1 Week',
  'Within 2 Weeks',
  'Within 1 Month',
  'Flexible',
] as const;

export function ContactSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>('Full Stack Web Application');
  const [budget, setBudget] = useState<string>("Let's Discuss");
  const [timeline, setTimeline] = useState<string>('Within 2 Weeks');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setStatus('error');
      setFeedback('Please enter your name, email, and project brief.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          service,
          budget,
          timeline,
          message: details,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFeedback('Inquiry sent. Expect a reply under 24 hours.');
        setName('');
        setEmail('');
        setDetails('');
      } else {
        setStatus('error');
        setFeedback('Gateway error. Please write directly via email.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network unavailable. Please write directly via email.');
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1600px] border-t px-5 py-24 sm:px-8 lg:py-32"
      style={{ borderColor: 'var(--santal-hairline)' }}
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Left signature underlined "Let's Talk" + optional expandable Formspree drawer */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="text-left text-[clamp(3rem,6.5vw,5.4rem)] font-normal tracking-[-0.045em] leading-none underline decoration-2 underline-offset-8 transition-opacity hover:opacity-70"
          >
            Let’s Talk
          </button>

          <div className="mt-6">
            <button
              type="button"
              aria-expanded={formOpen}
              onClick={() => setFormOpen((prev) => !prev)}
              className="santal-link-underline inline-flex items-center gap-1.5 text-xs font-medium tracking-tight opacity-80"
            >
              <span>{formOpen ? 'Close Project Brief' : 'Send a Project Brief'}</span>
              {formOpen ? (
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {formOpen ? (
            <form onSubmit={handleSubmit} className="mt-8 max-w-lg space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  className="w-full border-b bg-transparent py-2.5 focus:outline-none"
                  style={{ borderColor: 'var(--santal-hairline)' }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  className="w-full border-b bg-transparent py-2.5 focus:outline-none"
                  style={{ borderColor: 'var(--santal-hairline)' }}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  aria-label="Service Required"
                  className="w-full border-b bg-transparent py-2.5 text-xs focus:outline-none"
                  style={{ borderColor: 'var(--santal-hairline)' }}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0F0F0F]">
                      {opt}
                    </option>
                  ))}
                </select>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  aria-label="Budget Range"
                  className="w-full border-b bg-transparent py-2.5 text-xs focus:outline-none"
                  style={{ borderColor: 'var(--santal-hairline)' }}
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0F0F0F]">
                      {opt}
                    </option>
                  ))}
                </select>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  aria-label="Timeline"
                  className="w-full border-b bg-transparent py-2.5 text-xs focus:outline-none"
                  style={{ borderColor: 'var(--santal-hairline)' }}
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0F0F0F]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                required
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Project scope & goals *"
                aria-label="Project details"
                className="w-full border-b bg-transparent py-2.5 focus:outline-none"
                style={{ borderColor: 'var(--santal-hairline)' }}
              />

              {feedback ? (
                <p role="status" className="text-xs opacity-80">
                  {feedback}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="border px-5 py-2.5 text-xs font-medium tracking-tight transition-opacity hover:opacity-75 disabled:opacity-50"
                style={{
                  borderColor: 'var(--santal-ink)',
                  backgroundColor: 'var(--santal-ink)',
                  color: 'var(--santal-paper)',
                }}
              >
                {status === 'submitting' ? 'Transmitting...' : 'Submit Brief'}
              </button>
            </form>
          ) : null}
        </div>

        {/* Right 3 aligned Santalarch columns: Enquire | Address | Dossier */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-6">
          <div className="space-y-4">
            <span className="block text-xs opacity-50">Enquire</span>
            <div className="space-y-3 text-sm">
              <div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="santal-link-underline block font-medium"
                >
                  {PROFILE.email}
                </a>
                <span className="text-xs opacity-55">Direct Email</span>
              </div>
              <div>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="santal-link-underline block font-medium"
                >
                  WhatsApp Direct
                </a>
                <span className="text-xs opacity-55">Response {PROFILE.responseTime}</span>
              </div>
              <div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="santal-link-underline block font-medium"
                >
                  LinkedIn
                </a>
                <span className="text-xs opacity-55">/in/naitik-nigotiya</span>
              </div>
              <div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="santal-link-underline block font-medium"
                >
                  GitHub
                </a>
                <span className="text-xs opacity-55">@NaitikNigotiya</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <span className="block text-xs opacity-50">Address</span>
            <div className="text-sm font-medium leading-relaxed">
              <a
                href={PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="santal-link-underline block"
              >
                {PROFILE.university}
                <br />
                Greater Noida, UP
                <br />
                India
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <span className="block text-xs opacity-50">Digital Dossier</span>
            <div className="space-y-2 text-sm">
              <p className="font-medium">Nothing is secondary.</p>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="santal-link-underline inline-flex items-center gap-1"
              >
                <span>Read CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
