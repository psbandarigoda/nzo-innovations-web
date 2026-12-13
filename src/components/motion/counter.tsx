"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, motion } from "framer-motion";

type CounterProps = {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/** Renders the final value on the server and counts up from zero once scrolled into view. */
export function Counter({ value, suffix = "", duration = 2, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Must not trigger later than the AnimatedNumber fade-in, or the final value flashes before the count starts.
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const startTime = performance.now();
    const durationMs = duration * 1000;
    let frame = 0;

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, prefersReducedMotion, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefersReducedMotion ? value : count}
      {suffix}
    </span>
  );
}

export function AnimatedNumber({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      <Counter value={value} suffix={suffix} />
    </motion.span>
  );
}
