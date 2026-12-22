import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  showCorners?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  showCorners = true,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-surface group relative ${className}`}
      {...rest}
    >
      {showCorners && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-amber-safelight/0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-1.5 group-hover:top-1.5 group-hover:border-amber-safelight/90"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-amber-safelight/0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:right-1.5 group-hover:top-1.5 group-hover:border-amber-safelight/90"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-amber-safelight/0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bottom-1.5 group-hover:left-1.5 group-hover:border-amber-safelight/90"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-amber-safelight/0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bottom-1.5 group-hover:right-1.5 group-hover:border-amber-safelight/90"
          />
        </>
      )}
      {children}
    </div>
  );
}
