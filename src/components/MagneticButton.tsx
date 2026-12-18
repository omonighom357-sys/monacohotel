import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode, useRef } from 'react';
import { useMagnetic } from '../hooks/useScrollMotion';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
}

export function MagneticButton({
  children,
  strength = 0.22,
  className = '',
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useMagnetic(ref, strength);

  return (
    <button
      ref={ref}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

interface MagneticAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  strength?: number;
}

export function MagneticAnchor({
  children,
  strength = 0.2,
  className = '',
  ...rest
}: MagneticAnchorProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref, strength);

  return (
    <a
      ref={ref}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
