"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

const StatsItem = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.round(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return (
    <div className="flex flex-col gap-4 border-l border-neutral-800 pl-8">
      <div className="text-6xl md:text-8xl font-bold tracking-tighter mix-blend-difference text-white">
        <span ref={ref}>0</span>
      </div>
      <div className="text-neutral-500 uppercase tracking-widest text-sm font-medium">
        {label}
      </div>
    </div>
  );
};

export default function Stats() {
  return (
    <section className="py-32 px-8 md:px-24 bg-black border-y border-neutral-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 md:gap-8">
        <StatsItem value={1920} label="Since Established" />
        <StatsItem value={95} label="Q-Grade Score" suffix="+" />
        <StatsItem value={42} label="Partner Farms" />
        <StatsItem value={2} label="Master Roasters" />
      </div>
    </section>
  );
}
