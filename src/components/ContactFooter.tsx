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
import { LiquidGlassCard } from './LiquidGlassCard';
import { DARKROOM_EASE, Reveal } from './Reveal';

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
      <section id="contact" className="relative py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <LiquidGlassCard hoverLift={false} className="rounded-[32px] p-7 sm:p-11">
              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-mist/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand dark:border-brand/25 dark:bg-mist/50">
                    Contact
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
                    Let&rsquo;s build something{' '}
                    <span className="text-gradient-brand">thoughtful.</span>
                  </h2>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
                    Open to early graduate software engineering, AI systems, and full-stack roles
                    starting Spring 2027.
                  </p>
                </div>

                {/* Email pill + glossy liquid Copy button */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="liquid-glass liquid-glass-hover group inline-flex items-center gap-2.5 rounded-full px-5 py-3 font-mono text-xs font-medium text-ink hover:-translate-y-0.5 hover:text-brand"
                  >
                    <Mail className="h-4 w-4 text-brand" />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="btn-liquid-primary inline-flex min-w-[110px] items-center justify-center rounded-full px-5 py-3 text-xs font-semibold active:scale-95"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16, ease: DARKROOM_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16, ease: DARKROOM_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>

              {/* Social glass pills */}
              <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6 dark:border-white/10">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink hover:-translate-y-0.5 hover:text-brand"
                >
                  <Linkedin className="h-3.5 w-3.5 text-brand" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink hover:-translate-y-0.5 hover:text-brand"
                >
                  <Github className="h-3.5 w-3.5 text-brand" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink hover:-translate-y-0.5 hover:text-brand"
                >
                  <Instagram className="h-3.5 w-3.5 text-brand" />
                  <span>Instagram</span>
                </a>
              </div>
            </LiquidGlassCard>
          </Reveal>
        </div>
      </section>

      <footer className="relative pb-8 pt-2">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
          <p className="text-xs font-medium text-muted">
            © 2026 Ignacio Arce Castro · Toronto, ON
          </p>

          {/* Bottom Liquid Glass Theme Switch (System / Light / Dark) */}
          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-muted sm:inline">
              {themePreference === 'system'
                ? `Auto (${resolvedTheme === 'dark' ? 'Dark' : 'Light'})`
                : 'Appearance'}
            </span>
            <div
              role="radiogroup"
              aria-label="Color theme preference"
              className="liquid-glass-strong inline-flex items-center rounded-full p-1"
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
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="footer-liquid-theme-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="bg-gradient-brand absolute inset-0 rounded-full shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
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
