"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";

export default function CTA() {
  const container = useRef<HTMLDivElement>(null);

  // Magnetic Button Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const halfWidth = rect.width / 2;
    const halfHeight = rect.height / 2;
    const clientX = e.clientX - rect.left - halfWidth;
    const clientY = e.clientY - rect.top - halfHeight;
    x.set(clientX * 0.4); // Magnetic intensity multiplier
    y.set(clientY * 0.4);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section ref={container} className="relative py-48 px-8 md:px-24 bg-black overflow-hidden flex flex-col items-center justify-center text-center">

      {/* Animated Background Mesh Gradient effect using CSS and Framer */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-neutral-800 to-transparent rounded-full mix-blend-screen opacity-20 blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-12">
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mix-blend-difference text-white leading-none">
          Taste the <br /> Difference.
        </h2>

        <p className="text-neutral-400 font-light text-xl md:text-2xl max-w-2xl">
          Subscribe to our bespoke beans directly sourced and meticulously roasted. Elevate your mornings.
        </p>

        <motion.button
          style={{ x: springX, y: springY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative px-12 py-6 bg-white text-black font-medium text-lg uppercase tracking-widest rounded-full group overflow-hidden mt-8 transform-gpu"
        >
          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Join the Waitlist</span>
          <div className="absolute inset-x-0 bottom-0 h-0 bg-neutral-900 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:h-full z-0" />
        </motion.button>
      </div>

    </section>
  );
}
