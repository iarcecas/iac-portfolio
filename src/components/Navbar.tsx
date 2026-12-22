import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const navLinks = [
  { href: '#projects', label: 'Projects', frame: '01' },
  { href: '#about', label: 'About', frame: '02' },
  { href: '#photography', label: 'Photography', frame: '03' },
  { href: '#contact', label: 'Contact', frame: '04' },
];

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const [activeFrame, setActiveFrame] = useState('00');

  useEffect(() => {
    const sectionMap: { id: string; frame: string }[] = [
      { id: 'top', frame: '00' },
      { id: 'projects', frame: '01' },
      { id: 'about', frame: '02' },
      { id: 'photography', frame: '03' },
      { id: 'contact', frame: '04' },
    ];

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = '00';
      for (const section of sectionMap) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= marker) {
          current = section.frame;
        }
      }
      setActiveFrame(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-ink transition-colors hover:text-amber-safelight"
          aria-label="Ignacio Arce Castro — Home"
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-hairline bg-surface font-mono text-[10px] font-medium tracking-[0.14em] text-amber-safelight transition-all duration-300 group-hover:border-amber-safelight group-hover:bg-amber-safelight group-hover:text-on-accent"
            aria-hidden="true"
          >
            {profile.monogram}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-ink sm:inline">
            {profile.name}
          </span>
          <span className="hidden items-center gap-1.5 border-l border-hairline pl-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-safelight/90 md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-safelight" aria-hidden="true" />
            <span>IDX {activeFrame}A</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-7">
          {navLinks.map((link) => {
            const isActive = activeFrame === link.frame;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`link-wipe font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-amber-safelight' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="hidden text-[9px] text-amber-safelight/70 lg:inline">
                  {link.frame}
                </span>
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Hairline Kodak Gold scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-amber-safelight"
      />
    </header>
  );
}
