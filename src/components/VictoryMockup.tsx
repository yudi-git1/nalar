import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { playSfx } from '../audio/sfx';

export type VictoryMetric = {
  label: string;
  value: number | string;
  format?: (count: number) => string;
  tone?: 'blue' | 'green' | 'orange';
};

type VictoryMockupProps = {
  className?: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  metrics: VictoryMetric[];
  children?: ReactNode;
};

function AnimatedValue({ metric }: { metric: VictoryMetric }) {
  const target = typeof metric.value === 'number' ? metric.value : null;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === null) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return undefined;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1000;
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(target * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  const visibleValue = target === null
    ? metric.value
    : metric.format?.(count) ?? String(count);

  return (
    <>
      <strong aria-hidden="true">{visibleValue}</strong>
    </>
  );
}

export default function VictoryMockup({
  className = '',
  eyebrow,
  title,
  subtitle,
  metrics,
  children,
}: VictoryMockupProps) {
  const playedVictoryRef = useRef(false);

  useEffect(() => {
    if (playedVictoryRef.current) return;
    playedVictoryRef.current = true;
    playSfx('victory');
  }, []);

  return (
    <section aria-labelledby="win-result-title" className={`win-result ${className}`.trim()}>
      <img alt="Maskot NALAR merayakan kemenangan" className="win-result__mascot" src="/assets/mascot-win.svg" />
      {eyebrow && <span className="win-result__eyebrow">{eyebrow}</span>}
      <h1 className="win-result__title" id="win-result-title">{title}</h1>
      <p className="win-result__subtitle">{subtitle}</p>
      <div aria-label="Ringkasan hasil" className="win-result__metrics">
        {metrics.map((metric, index) => (
          <div
            aria-label={`${metric.label}: ${typeof metric.value === 'number'
              ? metric.format?.(metric.value) ?? metric.value
              : metric.value}`}
            className={`win-result__metric${metric.tone ? ` is-${metric.tone}` : ''}`}
            key={`${metric.label}-${index}`}
            style={{ '--win-result-index': index } as CSSProperties}
          >
            <small>{metric.label}</small>
            <AnimatedValue metric={metric} />
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}
