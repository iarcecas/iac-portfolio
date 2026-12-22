export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crisp subtle dot-matrix canvas that softly blurs behind frosted glass cards */}
      <div className="bg-dot-matrix absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_35%,black_55%,transparent_100%)]" />

      {/* Noticeable, airy sky-to-slate liquid pools so Liquid Glass visibly refracts light */}
      <div
        className="animate-liquid-a absolute -right-20 -top-24 h-[540px] w-[540px] rounded-full opacity-80 blur-[90px] dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, #B8D7F5 0%, rgba(184, 215, 245, 0.45) 50%, transparent 74%)',
        }}
      />

      <div
        className="animate-liquid-b absolute -left-24 top-[28%] h-[500px] w-[500px] rounded-full opacity-75 blur-[95px] dark:opacity-28"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #C8DFF7 0%, rgba(200, 223, 247, 0.42) 52%, transparent 74%)',
        }}
      />

      <div
        className="animate-liquid-a absolute -bottom-28 right-[10%] h-[460px] w-[460px] rounded-full opacity-55 blur-[100px] dark:opacity-38"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #9BC4EC 0%, rgba(30, 73, 118, 0.22) 52%, transparent 74%)',
        }}
      />

      {/* Minimal slow-orbiting geometric rings — top right */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="animate-slow-orbit absolute -right-36 -top-32 h-[540px] w-[540px] text-brand/[0.11] dark:text-brand/[0.14]"
      >
        <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="300"
          cy="300"
          r="175"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle cx="540" cy="300" r="4" fill="currentColor" fillOpacity="0.6" />
        <circle cx="125" cy="300" r="3" fill="currentColor" fillOpacity="0.45" />
      </svg>

      {/* Minimal slow-orbiting geometric ring — lower left */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="animate-slow-orbit-reverse absolute -bottom-40 -left-36 h-[460px] w-[460px] text-brand/[0.09] dark:text-brand/[0.12]"
      >
        <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="250"
          cy="250"
          r="138"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 12"
        />
        <circle cx="250" cy="50" r="3.5" fill="currentColor" fillOpacity="0.55" />
      </svg>
    </div>
  );
}
