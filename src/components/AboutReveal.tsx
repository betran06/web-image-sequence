"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function AboutReveal() {
  const container = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "end 0.5"]
  });

  const text = "We believe that every cup of coffee is a journey. From the high altitude farms to the precise roasting process, we craft moments of clarity and passion, one drop at a time.";
  const words = text.split(" ");

  return (
    <section 
      ref={container}
      className="py-32 px-8 md:px-24 bg-black flex items-center justify-center min-h-[70vh]"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap gap-x-3 gap-y-2 justify-center">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + (1 / words.length);
          return (
            <Word key={i} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          )
        })}
      </div>
    </section>
  );
}

const Word = ({ children, progress, range }: { children: string, progress: any, range: number[] }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, ["10%", "0%"]);
  
  return (
    <motion.span 
      className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-tight"
      style={{ opacity, y }}
    >
      {children}
    </motion.span>
  );
}
