import type { CSSProperties } from 'react';

const FLAKE_COUNT = 28;

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const rand = (n: number) => ((seed * (n + 1)) % 1000) / 1000;
  return {
    left: `${(i / FLAKE_COUNT) * 100 + rand(1) * 3}%`,
    size: `${2 + Math.round(rand(2) * 3)}px`,
    duration: `${14 + Math.round(rand(3) * 14)}s`,
    delay: `-${Math.round(rand(4) * 28)}s`,
    drift: `${Math.round((rand(5) - 0.5) * 80)}px`,
    opacity: 0.35 + rand(6) * 0.4,
  };
});

export function Snowfall() {
  return (
    <div
      className="snowfall pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--drift': flake.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
