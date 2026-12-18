import { useEffect, useRef, useState, CSSProperties } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  style?: CSSProperties;
  staggerMs?: number;
  baseDelayMs?: number;
  reversible?: boolean;
}

export function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  style,
  staggerMs = 42,
  baseDelayMs = 40,
  reversible = true,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else if (reversible && entry.intersectionRatio === 0) {
            setVisible(false);
          }
        });
      },
      { threshold: [0, 0.12], rootMargin: '-20px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reversible, reducedMotion]);

  if (reducedMotion) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  const words = text.split(' ');

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      aria-label={text}
      className={className}
      style={style}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <span
            className="inline-block will-change-transform transition-all duration-[780ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: visible
                ? 'translate3d(0, 0, 0) rotate(0deg)'
                : 'translate3d(0, 112%, 0) rotate(1.4deg)',
              opacity: visible ? 1 : 0,
              transitionDelay: visible ? `${baseDelayMs + idx * staggerMs}ms` : '0ms',
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
