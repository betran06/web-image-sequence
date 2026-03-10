"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLenis } from "@studio-freight/react-lenis";

export default function Footer() {
  const lenis = useLenis();

  return (
    <footer className="bg-black text-white pt-32 pb-8 px-8 md:px-24 border-t border-neutral-900 flex flex-col justify-between overflow-hidden">
      
      <div className="flex flex-col md:flex-row justify-between w-full h-full mb-32 gap-16">
        {/* Left Column */}
        <div className="flex flex-col justify-between max-w-sm">
          <h3 className="text-3xl font-medium tracking-tighter mb-8">
            Elevating your daily ritual.
          </h3>
          <p className="text-neutral-500 font-light text-sm">
            Tuku Coffee Roasters <br />
            123 Coffee Avenue, Jakarta, ID <br />
            hello@tukucoffee.com
          </p>
        </div>

        {/* Right Columns */}
        <div className="flex gap-16 md:gap-32">
          <div className="flex flex-col gap-4">
            <h4 className="text-neutral-600 uppercase tracking-widest text-xs font-semibold mb-2">Explore</h4>
            <Link href="#story" className="text-neutral-300 hover:text-white transition-colors">Story</Link>
            <Link href="#process" className="text-neutral-300 hover:text-white transition-colors">Process</Link>
            <Link href="#shop" className="text-neutral-300 hover:text-white transition-colors">Shop beans</Link>
            <Link href="#journal" className="text-neutral-300 hover:text-white transition-colors">Journal</Link>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-neutral-600 uppercase tracking-widest text-xs font-semibold mb-2">Social</h4>
            <a href="https://instagram.com" target="_blank" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
              Instagram <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="https://twitter.com" target="_blank" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
              Twitter <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="https://facebook.com" target="_blank" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 group">
              Facebook <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col md:flex-row items-end justify-between border-t border-neutral-900 pt-8 gap-8">
        <h1 className="text-[12vw] leading-none font-bold tracking-tighter mix-blend-difference text-white">
          TUKU.
        </h1>
        
        <div className="flex flex-col items-end gap-4 pb-4">
          <button 
            onClick={() => lenis?.scrollTo(0, { duration: 2 })}
            className="group flex flex-col items-center gap-2 text-neutral-500 hover:text-white transition-colors"
          >
            <span className="uppercase text-xs tracking-widest font-semibold">Back to top</span>
            <div className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-white transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
            </div>
          </button>
          
          <p className="text-xs text-neutral-600 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Tuku Coffee. All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}
