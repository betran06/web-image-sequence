"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Bento() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 px-8 md:px-24 bg-black text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter">
            Our Quality Focus
          </h2>
          <p className="text-neutral-400 max-w-sm text-lg font-light leading-relaxed">
            The meticulously refined process that guarantees consistently flawless extraction and profile.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-2 relative bg-neutral-900 rounded-3xl overflow-hidden group p-8 flex flex-col justify-end"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute inset-0 bg-neutral-900 transition-transform duration-700 ease-in-out group-hover:scale-105" />

            <div className="relative z-20">
              <h3 className="text-2xl font-medium mb-2">Sustainable Farming</h3>
              <p className="text-neutral-300 font-light max-w-md">
                We work directly with local farmers to ensure every bean is grown with respect for the earth and the communities.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="md:col-span-1 relative bg-neutral-900/50 rounded-3xl overflow-hidden group p-8 flex flex-col justify-end border border-neutral-800"
          >
            <div className="relative z-20">
              <h3 className="text-2xl font-medium mb-2">Artisan Roasting</h3>
              <p className="text-neutral-400 font-light">Small batches. Precise temperatures.</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="md:col-span-1 relative bg-white text-black rounded-3xl overflow-hidden p-8 flex flex-col justify-between"
          >
            <h3 className="text-2xl font-medium">95+ Score</h3>
            <p className="font-light text-neutral-600 mt-auto">Certified specialty grade beans meticulously assessed by Q-graders globally.</p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="md:col-span-2 relative bg-neutral-900 rounded-3xl overflow-hidden group p-8 flex flex-col justify-end border border-neutral-800"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neutral-800 blur-3xl opacity-50 rounded-full mix-blend-screen translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-20">
              <h3 className="text-2xl font-medium mb-2">Cutting-Edge Equipment</h3>
              <p className="text-neutral-400 font-light max-w-lg">
                Utilizing state-of-the-art espresso machines and grinders to achieve the perfect balance of yield, flavor, and texture.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
