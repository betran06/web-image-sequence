"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Probably the best espresso I've had outside of Milan. The balance of acidity and sweetness is just profound.",
    author: "James Hoffmann",
    role: "Coffee Aficionado"
  },
  {
    quote: "Tuku's dedication to sustainable sourcing without compromising flavor is setting a new standard in the industry.",
    author: "Jane Doe",
    role: "Culinary Director"
  },
  {
    quote: "A true masterclass in roasting. Every batch tells the full story of the bean's origin in a remarkable way.",
    author: "John Smith",
    role: "Q-Grader"
  }
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden px-8">
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 opacity-50" />
      
      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center justify-center text-center">
        <h2 className="uppercase tracking-[0.2em] text-neutral-500 text-sm font-medium mb-16">
          Voices of the Industry
        </h2>

        <div className="h-64 relative w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute flex flex-col items-center gap-8"
            >
              <p className="text-3xl md:text-5xl lg:text-7xl font-serif italic text-white leading-tight">
                "{testimonials[index].quote}"
              </p>
              
              <div className="flex flex-col gap-1 items-center">
                <span className="text-lg font-medium text-white">{testimonials[index].author}</span>
                <span className="text-sm font-light text-neutral-400 uppercase tracking-widest">{testimonials[index].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress indicators */}
        <div className="flex gap-4 mt-24">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className="relative p-2 flex items-center justify-center"
            >
              <span className={`h-1 w-12 rounded-full transition-all duration-700 ${i === index ? 'bg-white' : 'bg-neutral-800'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
