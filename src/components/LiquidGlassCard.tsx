import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

interface LiquidGlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverLift?: boolean;
}

export function LiquidGlassCard({
  children,
  className = '',
  hoverLift = true,
  onMouseMove,
  ...rest
}: LiquidGlassCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--glass-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--glass-y', `${event.clientY - rect.top}px`);
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`liquid-glass glass-specular ${
        hoverLift ? 'liquid-glass-hover hover:-translate-y-1' : ''
      } ${className}`}
      {...rest}
    >
      {/* Whisper-thin beveled top glass light catch */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-brand/30 to-transparent opacity-70"
      />
      {children}
    </div>
  );
}
