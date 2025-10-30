import { useCounterAnimation } from '../hooks/useCounterAnimation';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  end,
  duration = 2000,
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const { displayValue, elementRef } = useCounterAnimation({
    end,
    duration,
    suffix,
    enabled: true,
  });

  return (
    <div ref={elementRef} className={className}>
      {displayValue}
    </div>
  );
}
