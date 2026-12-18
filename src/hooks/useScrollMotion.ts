import { RefObject, useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

type ScrollSubscriber = () => void;

const subscribers = new Set<ScrollSubscriber>();
let rafId: number | null = null;
let listenersAttached = false;

export const scrollMetrics = {
  y: 0,
  lastY: 0,
  velocity: 0,
  progress: 0,
  direction: 'down' as 'down' | 'up',
};

function notifySubscribers() {
  rafId = null;
  const currentY = window.scrollY;
  const docHeight = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const delta = currentY - scrollMetrics.lastY;
  scrollMetrics.y = currentY;
  scrollMetrics.progress = Math.min(1, Math.max(0, currentY / docHeight));
  if (Math.abs(delta) > 0.5) {
    scrollMetrics.direction = delta >= 0 ? 'down' : 'up';
  }
  scrollMetrics.velocity = Math.max(-40, Math.min(40, delta));
  scrollMetrics.lastY = currentY;

  subscribers.forEach((cb) => cb());
}

function scheduleTick() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(notifySubscribers);
}

function subscribeToScroll(cb: ScrollSubscriber): () => void {
  subscribers.add(cb);
  if (!listenersAttached && typeof window !== 'undefined') {
    listenersAttached = true;
    scrollMetrics.y = window.scrollY;
    scrollMetrics.lastY = window.scrollY;
    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });
  }
  // Initial sync
  scheduleTick();

  return () => {
    subscribers.delete(cb);
    if (subscribers.size === 0 && listenersAttached && typeof window !== 'undefined') {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      listenersAttached = false;
    }
  };
}

/**
 * High-performance 60fps scroll CSS variable driver.
 * Writes normalized `--scroll-p` (0..1 across viewport traversal) and
 * `--scroll-center` (-1..1 centered around viewport midpoint) directly to `ref.current.style`
 * with zero React re-renders per scroll frame.
 */
export function useScrollCSSVars(
  ref: RefObject<HTMLElement | null>,
  enabled = true
) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    if (reducedMotion) {
      el.style.setProperty('--scroll-p', '0.5');
      el.style.setProperty('--scroll-center', '0');
      return;
    }

    const update = () => {
      const target = ref.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const totalSpan = vh + rect.height;
      const rawP = totalSpan > 0 ? (vh - rect.top) / totalSpan : 0;
      const clampedP = Math.max(0, Math.min(1, rawP));

      const elementMid = rect.top + rect.height * 0.5;
      const viewportMid = vh * 0.5;
      const centerNorm = Math.max(
        -1,
        Math.min(1, (elementMid - viewportMid) / (vh * 0.65))
      );

      target.style.setProperty('--scroll-p', clampedP.toFixed(4));
      target.style.setProperty('--scroll-center', centerNorm.toFixed(4));
    };

    update();
    return subscribeToScroll(update);
  }, [ref, enabled, reducedMotion]);
}

/**
 * Drives a transform: scaleX(...) progress bar directly via DOM style at 60fps.
 */
export function useDocumentProgressBar(
  barRef: RefObject<HTMLElement | null>,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${scrollMetrics.progress.toFixed(4)})`;
      }
    };
    update();
    return subscribeToScroll(update);
  }, [barRef, enabled]);
}

/**
 * Subtle desktop-only pointer magnetic pull + sheen coordinate tracker.
 * Completely passive on touch devices and when prefers-reduced-motion is active.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  strength = 0.24,
  enabled = true
) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || reducedMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let frame: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const applyTransform = () => {
      frame = null;
      if (!ref.current) return;
      ref.current.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
    };

    const handleMove = (e: MouseEvent) => {
      const target = ref.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      targetX = Math.max(-14, Math.min(14, relX * strength));
      targetY = Math.max(-10, Math.min(10, relY * strength));

      const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      target.style.setProperty('--mx', `${px.toFixed(1)}%`);
      target.style.setProperty('--my', `${py.toFixed(1)}%`);

      if (frame === null) {
        frame = window.requestAnimationFrame(applyTransform);
      }
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      if (ref.current) {
        ref.current.style.transform = 'translate3d(0px, 0px, 0)';
      }
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [ref, strength, enabled, reducedMotion]);
}
