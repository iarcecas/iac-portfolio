import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const navLinks = [
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'photography', href: '#photography', label: 'Photography' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const [activeId, setActiveId] = useState<string>('top');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const ids = ['top', 'projects', 'about', 'photography', 'contact'];

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const highlightedId = hoveredId ?? activeId;

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="liquid-glass-strong relative flex items-center justify-between overflow-hidden rounded-full px-4 py-2 sm:px-5">
          {/* Wordmark */}
          <a
            href="#top"
            className="group inline-flex items-baseline gap-1.5 whitespace-nowrap rounded-full py-1 pr-2 font-display text-[13px] tracking-[-0.015em] text-ink transition-colors hover:text-brand sm:text-sm"
            aria-label="Ignacio Arce Castro — Home"
          >
            <span className="font-semibold">Ignacio Arce</span>
            <span className="hidden font-medium text-muted transition-colors group-hover:text-brand sm:inline">
              Portfolio
            </span>
          </a>

          {/* Navigation pills with gliding liquid-glass active highlight */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="flex items-center gap-0.5 sm:gap-1"
          >
            {navLinks.map((link) => {
              const isHighlighted = highlightedId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onFocus={() => setHoveredId(link.id)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-[13px] ${
                    isHighlighted
                      ? 'text-brand dark:text-white'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-liquid-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-white/80 bg-mist/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/15 dark:bg-brand-solid/65 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Subtle scroll progress shimmer along the bottom rim */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-brand-solid via-brand to-mist opacity-80"
          />
        </div>
      </div>
    </header>
  );
}
