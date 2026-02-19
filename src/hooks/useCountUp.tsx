import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

interface UseCountUpOptions {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  decimals?: number;
}

export function useCountUp({
  start = 0,
  end,
  duration = 2,
  delay = 0,
  decimals = 0,
}: UseCountUpOptions) {
  const ref = useRef<HTMLElement>(null);
  const motionValue = useMotionValue(start);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(start);

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        motionValue.set(end);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, end, delay, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(parseFloat(latest.toFixed(decimals)));
    });
    return unsubscribe;
  }, [springValue, decimals]);

  return { ref, value: displayValue, isInView };
}
