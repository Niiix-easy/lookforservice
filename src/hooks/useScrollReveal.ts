import { useEffect, useRef } from 'react';
import { isSoundEnabled } from './useSoundPreference';

/**
 * Intersection Observer-based scroll reveal.
 * Adds `.revealed` class when element enters viewport.
 * Optional sound ping on reveal (respects global preference).
 */
export const useScrollReveal = (options?: {
  threshold?: number;
  sound?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el);

          // Optional subtle sound (respects global preference)
          if (options?.sound && isSoundEnabled()) {
            playRevealSound();
          }
        }
      },
      { threshold: options?.threshold ?? 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.sound]);

  return ref;
};

/**
 * Apply scroll reveal to multiple children inside a container.
 * Each child with `.reveal-item` gets staggered animation.
 */
export const useScrollRevealGroup = (options?: {
  threshold?: number;
  sound?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = container.querySelectorAll('.reveal-item');
    if (!items.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((item, i) => {
            setTimeout(() => {
              (item as HTMLElement).classList.add('revealed');
            }, i * 80);
          });
          observer.unobserve(container);

          if (options?.sound && isSoundEnabled()) {
            playRevealSound();
          }
        }
      },
      { threshold: options?.threshold ?? 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [options?.threshold, options?.sound]);

  return ref;
};

// Tiny synthesized "pop" sound using Web Audio API — no files needed
let audioCtx: AudioContext | null = null;

function playRevealSound() {
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.12);
  } catch {
    // Silently fail if audio not allowed
  }
}

// Tap sound — slightly different tone for button interactions (respects global preference)
export function playTapSound() {
  if (!isSoundEnabled()) return;
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.06);
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.08);
  } catch {
    // Silently fail
  }
}
