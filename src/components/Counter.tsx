import { useEffect, useState } from "react";
import { animate } from "motion";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  format?: (value: number) => string;
  className?: string;
}

export function Counter({ from, to, duration = 2, format = (v) => v.toString(), className = "" }: CounterProps) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      onUpdate: (val) => setValue(val)
    });
    return () => controls.stop();
  }, [from, to, duration]);

  return <span className={className}>{format(value)}</span>;
}
