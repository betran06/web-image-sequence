"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 192; // Max number of frames available in the /sequence/ directory

const Preloader = ({ progress }: { progress: number }) => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-white"
  >
    <div className="text-4xl font-bold tracking-tighter mb-4">TUKU.</div>
    <div className="w-64 h-1 bg-neutral-800 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-white"
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
    <div className="mt-4 text-sm uppercase tracking-widest text-neutral-400">
      Loading Experience
    </div>
  </motion.div>
);

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload Images
  useEffect(() => {
    let loaded = 0;
    const imgArray: HTMLImageElement[] = [];

    const loadImages = async () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const indexStr = i.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${indexStr}.png`;

        await new Promise((resolve) => {
          img.onload = () => {
            loaded++;
            setLoadedFrames(loaded);
            resolve(null);
          };
          img.onerror = () => resolve(null); // Continue even if one fails
        });

        imgArray.push(img);
      }
      setImages(imgArray);
      setIsLoaded(true);
    };

    loadImages();

    // Resize handler to redraw canvas
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!canvas.width || !canvas.height) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const img = images[index];
    if (!img) return;

    // Cover Fit Image
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  // Draw initial frame once loaded
  useEffect(() => {
    if (isLoaded) renderFrame(0);
  }, [isLoaded]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isLoaded) {
      const frameIndex = Math.floor(latest * (FRAME_COUNT - 1));
      requestAnimationFrame(() => renderFrame(frameIndex));
    }
  });

  // Text Overlays Interpolation
  // 0%: Title
  const opacity0 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.25], ["0%", "-50%"]);

  // 30%: Slogan 1 (Left)
  const opacity30 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y30 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], ["50%", "0%", "0%", "-50%"]);

  // 60%: Slogan 2 (Right)
  const opacity60 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const y60 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], ["50%", "0%", "0%", "-50%"]);

  // 90%: CTA (Centered)
  const opacity90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const y90 = useTransform(scrollYProgress, [0.8, 0.9, 1], ["50%", "0%", "0%"]);

  return (
    <>
      {!isLoaded && <Preloader progress={(loadedFrames / FRAME_COUNT) * 100} />}

      {/* 400vh container for scrollytelling duration */}
      <div ref={containerRef} className="relative h-[400vh] w-full bg-black z-0">

        {/* Sticky Canvas Container */}
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />

          {/* Overlays */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-center px-8 md:px-24">

            {/* 0% Title */}
            <motion.div
              style={{ opacity: opacity0, y: y0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white uppercase drop-shadow-2xl mix-blend-difference mb-4">
                The Origin
              </h1>
              <p className="text-xl md:text-3xl font-light tracking-wide text-neutral-300 max-w-2xl">
                Every bean has a story, pouring liquid gold.
              </p>
            </motion.div>

            {/* 30% Slogan Left */}
            <motion.div
              style={{ opacity: opacity30, y: y30 }}
              className="absolute left-8 md:left-24 inset-y-0 flex items-center max-w-xl"
            >
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mix-blend-difference">
                Sourced from the <br /> highlands.
              </h2>
            </motion.div>

            {/* 60% Slogan Right */}
            <motion.div
              style={{ opacity: opacity60, y: y60 }}
              className="absolute right-8 md:right-24 inset-y-0 flex items-center justify-end max-w-xl text-right"
            >
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mix-blend-difference">
                Roasted to <br /> pure perfection.
              </h2>
            </motion.div>

            {/* 90% CTA */}
            <motion.div
              style={{ opacity: opacity90, y: y90 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto"
            >
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mix-blend-difference mb-12">
                Taste the Truth.
              </h2>
              <button className="group relative px-10 py-5 bg-white text-black rounded-full overflow-hidden hover:scale-105 transition-transform duration-300">
                <span className="relative z-10 text-xl font-medium tracking-wide">Shop Now</span>
                <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
}
