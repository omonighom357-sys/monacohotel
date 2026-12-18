import { ReactNode, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

export type RevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-reveal'
  | 'clip-up'
  | 'clip-left'
  | 'clip-right'
  | 'clip-center';

interface RevealOnScrollProps {
  children: ReactNode;
  delayMs?: number;
  durationMs?: number;
  variant?: RevealVariant;
  reversible?: boolean;
  threshold?: number;
  className?: string;
}

function getHiddenState(variant: RevealVariant): {
  opacity: number;
  transform: string;
  clipPath?: string;
} {
  switch (variant) {
    case 'fade-down':
      return { opacity: 0, transform: 'translate3d(0, -24px, 0)' };
    case 'fade-left':
      return { opacity: 0, transform: 'translate3d(-32px, 0, 0)' };
    case 'fade-right':
      return { opacity: 0, transform: 'translate3d(32px, 0, 0)' };
    case 'scale-reveal':
      return { opacity: 0, transform: 'scale(0.94) translate3d(0, 14px, 0)' };
    case 'clip-up':
      return {
        opacity: 0.25,
        transform: 'translate3d(0, 18px, 0) scale(1.03)',
        clipPath: 'inset(16% 0% 0% 0%)',
      };
    case 'clip-left':
      return {
        opacity: 0.25,
        transform: 'translate3d(-18px, 0, 0) scale(1.03)',
        clipPath: 'inset(0% 16% 0% 0%)',
      };
    case 'clip-right':
      return {
        opacity: 0.25,
        transform: 'translate3d(18px, 0, 0) scale(1.03)',
        clipPath: 'inset(0% 0% 0% 16%)',
      };
    case 'clip-center':
      return {
        opacity: 0.2,
        transform: 'scale(0.97)',
        clipPath: 'inset(8% 8% 8% 8%)',
      };
    case 'fade-up':
    default:
      return { opacity: 0, transform: 'translate3d(0, 26px, 0)' };
  }
}

export function RevealOnScroll({
  children,
  delayMs = 0,
  durationMs = 820,
  variant = 'fade-up',
  reversible = true,
  threshold = 0.1,
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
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
          } else if (reversible) {
            // Only reset when completely outside viewport to avoid edge flicker
            if (entry.intersectionRatio === 0) {
              setVisible(false);
            }
          }
        });
      },
      {
        threshold: [0, threshold],
        rootMargin: '-24px 0px -24px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reversible, threshold, reducedMotion]);

  const hidden = getHiddenState(variant);
  const isClip = variant.startsWith('clip-');

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        opacity: visible ? 1 : hidden.opacity,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hidden.transform,
        clipPath: isClip
          ? visible
            ? 'inset(0% 0% 0% 0%)'
            : hidden.clipPath
          : undefined,
        transitionProperty: isClip
          ? 'opacity, transform, clip-path'
          : 'opacity, transform',
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
      };

  return (
    <div
      ref={ref}
      style={style}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
