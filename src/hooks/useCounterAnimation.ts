import { useEffect, useRef, useState } from 'react';

interface UseCounterAnimationOptions {
  end: number;
  duration?: number;
  start?: number;
  suffix?: string;
  enabled?: boolean;
}

export function useCounterAnimation({
  end,
  duration = 2000,
  start = 0,
  suffix = '',
  enabled = true,
}: UseCounterAnimationOptions) {
  const [count, setCount] = useState(start);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setCount(end);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            const startTime = Date.now();
            const startValue = start;
            const endValue = end;
            const range = endValue - startValue;

            const easeOutQuad = (t: number): number => {
              return t * (2 - t);
            };

            const animate = () => {
              const currentTime = Date.now();
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);

              const easedProgress = easeOutQuad(progress);
              const currentCount = Math.floor(
                startValue + range * easedProgress
              );

              setCount(currentCount);

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setCount(endValue);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px',
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [end, duration, start, enabled, hasAnimated]);

  return {
    count,
    displayValue: `${count}${suffix}`,
    elementRef,
  };
}
