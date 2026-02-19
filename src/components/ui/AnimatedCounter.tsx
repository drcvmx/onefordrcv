import { useRef, forwardRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCountUp } from "@/hooks/useCountUp";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  label,
  duration = 2,
  decimals = 0,
  className,
}: AnimatedCounterProps) {
  const { ref, value, isInView } = useCountUp({
    end,
    duration,
    decimals,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={cn("text-center", className)}
    >
      <span
        ref={ref as any}
        className="block font-serif text-4xl sm:text-5xl lg:text-6xl text-accent"
      >
        {prefix}{value.toLocaleString()}{suffix}
      </span>
      <span className="block mt-2 text-muted-foreground">{label}</span>
    </motion.div>
  );
}

// Stats section with animated counters
interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

interface AnimatedStatsProps {
  stats: Stat[];
  className?: string;
}

export function AnimatedStats({ stats, className }: AnimatedStatsProps) {
  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-8", className)}>
      {stats.map((stat, index) => (
        <AnimatedCounter
          key={stat.label}
          end={stat.value}
          suffix={stat.suffix}
          prefix={stat.prefix}
          label={stat.label}
        />
      ))}
    </div>
  );
}
