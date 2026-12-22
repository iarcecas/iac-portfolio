import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Monitor,
  Moon,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import { DARKROOM_EASE, Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface ContactFooterProps {
  themePreference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  onChangeTheme: (next: ThemePreference) => void;
}

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: typeof Monitor;
}[] = [
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];

export function ContactFooter({
  themePreference,
  resolvedTheme,
  onChangeTheme,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = profile.email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SpotlightCard className="overflow-hidden rounded-[3px] border border-hairline bg-surface p-6 transition-colors duration-300 hover:border-amber-safelight/80 sm:p-10">
              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-safelight">
                    04 · CONTACT
                  </p>
                  <h2 className="mt-2 font-serif text-4xl leading-none text-ink sm:text-5xl">
                    Let&rsquo;s build something{' '}
                    <span className="italic text-amber-safelight">thoughtful.</span>
                  </h2>
                  <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                    Open to software engineering internships, AI systems roles, and full-stack
                    collaborations.
                  </p>
                </div>

                {/* Email strip + tactile COPY -> COPIED button */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group/mail inline-flex items-center gap-2.5 rounded-[2px] border border-hairline bg-canvas px-4 py-2.5 font-mono text-xs tracking-[0.04em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-safelight hover:text-amber-safelight"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-safelight transition-transform duration-300 group-hover/mail:scale-110" />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className={`inline-flex min-w-[96px] items-center justify-center rounded-[2px] border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 active:scale-95 ${
                      copied
                        ? 'border-amber-safelight bg-amber-safelight text-on-accent'
                        : 'border-hairline bg-elevated text-ink hover:-translate-y-0.5 hover:border-amber-safelight hover:text-amber-safelight'
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: DARKROOM_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>COPIED</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: DARKROOM_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>COPY</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>

              {/* Social links row */}
              <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-hairline pt-6">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-wipe group/social font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink"
                >
                  <Linkedin className="h-3.5 w-3.5 text-amber-safelight transition-transform duration-300 group-hover/social:-translate-y-0.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-wipe group/social font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5 text-amber-safelight transition-transform duration-300 group-hover/social:-translate-y-0.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-wipe group/social font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink"
                >
                  <Instagram className="h-3.5 w-3.5 text-amber-safelight transition-transform duration-300 group-hover/social:-translate-y-0.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-hairline bg-canvas py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <p className="font-mono text-[11px] tracking-[0.1em] text-muted">
              © 2026 Ignacio Arce Castro · Toronto, ON
            </p>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
              <span
                className="inline-flex h-4 w-6 items-center justify-center rounded-[1px] border border-hairline bg-surface"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-safelight/85" />
              </span>
              <span>TORONTO · PORTFOLIO</span>
            </div>
          </div>

          {/* System-aware Theme Switch with sliding amber highlight */}
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:inline">
              {themePreference === 'system' ? `AUTO (${resolvedTheme})` : 'THEME'}
            </span>
            <div
              role="radiogroup"
              aria-label="Color theme preference"
              className="inline-flex items-center rounded-[2px] border border-hairline bg-surface p-0.5"
            >
              {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
                const isActive = themePreference === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => onChangeTheme(value)}
                    className={`relative inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-on-accent' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="footer-theme-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[2px] bg-amber-safelight"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
