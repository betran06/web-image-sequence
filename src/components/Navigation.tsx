"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

const links = [
  { name: "Coffee", href: "#coffee" },
  { name: "Story", href: "#story" },
  { name: "Process", href: "#process" },
  { name: "Journal", href: "#journal" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex items-center justify-between px-8 py-6 ${scrolled && !isOpen ? "bg-black/50 backdrop-blur-md" : "bg-transparent"
          }`}
      >
        <Link href="/" className="text-2xl font-bold tracking-tighter z-[60] relative">
          TUKU.
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-[60] flex flex-col items-center justify-center w-12 h-12 gap-1.5 mix-blend-difference hover:opacity-75 transition-opacity"
          aria-label="Toggle Menu"
        >
          <span
            className={`w-8 h-[2px] bg-white transition-all duration-300 origin-center ${isOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
          />
          <span
            className={`w-8 h-[2px] bg-white transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            className={`w-8 h-[2px] bg-white transition-all duration-300 origin-center ${isOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
          />
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#0f0f0f] text-white flex flex-col justify-center px-8 md:px-24"
          >
            <div className="flex flex-col md:flex-row justify-between w-full mt-24">
              {/* Navigation Links */}
              <nav className="flex flex-col gap-4">
                {links.map((link, i) => (
                  <div key={link.name} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.3 + i * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-5xl md:text-8xl font-medium tracking-tight hover:italic hover:text-neutral-400 transition-all duration-300 inline-block"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </nav>

              {/* Socials & Info */}
              <div className="flex flex-col justify-end mt-16 md:mt-0 gap-12 text-neutral-400">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col gap-2"
                >
                  <h3 className="text-white font-medium mb-2 uppercase text-sm tracking-widest">Socials</h3>
                  <div className="flex gap-4">
                    <a href="#" className="hover:text-white transition-colors"><Instagram className="w-6 h-6" /></a>
                    <a href="#" className="hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
                    <a href="#" className="hover:text-white transition-colors"><Facebook className="w-6 h-6" /></a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="flex flex-col gap-2"
                >
                  <h3 className="text-white font-medium mb-2 uppercase text-sm tracking-widest">Location</h3>
                  <p>123 Coffee Avenue<br />Jakarta, Indonesia 12190</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
