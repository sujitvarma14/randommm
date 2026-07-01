"use client";

import React, { useState, useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  const TOTAL_FRAMES = 240;

  const formatFrameNum = (num: number) => {
    return String(num).padStart(3, "0");
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Helper to paint a frame onto the canvas in an "object-cover" fashion
  const paintCanvas = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = containerRef.current;
    if (!container) return;

    const w = container.clientWidth;
    const h = container.clientHeight;

    // Resize canvas to container bounds
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    if (!imgW || !imgH) return;

    const imgRatio = imgW / imgH;
    const containerRatio = w / h;

    let drawW = w;
    let drawH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (containerRatio > imgRatio) {
      // Container is wider than image
      drawH = w / imgRatio;
      offsetY = (h - drawH) / 2;
    } else {
      // Container is taller than image
      drawW = h * imgRatio;
      offsetX = (w - drawW) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Preload frames
  useEffect(() => {
    let active = true;
    let loadedCount = 0;

    // Preload the first frame immediately for immediate visual render
    const firstImg = new Image();
    firstImg.src = `/hero frames/ezgif-frame-001.jpg`;
    firstImg.onload = () => {
      if (!active) return;
      loadedImagesRef.current[0] = firstImg;
      paintCanvas(firstImg);
    };

    // Load remaining frames
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/hero frames/ezgif-frame-${formatFrameNum(i)}.jpg`;
      img.onload = () => {
        if (!active) return;
        loadedImagesRef.current[i - 1] = img;
        loadedCount++;
        
        const progress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setLoadingProgress(progress);

        if (loadedCount >= 40 && !isPreloaded) {
          // Allow playing once at least 40 frames are loaded to avoid gaps
          setIsPreloaded(true);
        }
      };
    }

    // Handle canvas resizing dynamically
    const handleResize = () => {
      const activeIdx = currentFrameRef.current;
      const activeImg = loadedImagesRef.current[activeIdx];
      if (activeImg && activeImg.complete) {
        paintCanvas(activeImg);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      active = false;
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Animation Loop (Runs at 24fps)
  useEffect(() => {
    let frameId: number;
    let lastTime = performance.now();
    const fps = 24;
    const interval = 1000 / fps;

    const animate = (time: number) => {
      const elapsed = time - lastTime;

      if (elapsed >= interval) {
        lastTime = time - (elapsed % interval);

        // Advance to next frame
        const nextFrame = (currentFrameRef.current + 1) % TOTAL_FRAMES;
        currentFrameRef.current = nextFrame;

        // Paint to canvas if frame has loaded
        const img = loadedImagesRef.current[nextFrame];
        if (img && img.complete) {
          paintCanvas(img);
        }
      }
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0a08]"
    >
      {/* HTML5 Canvas Frame Player (Full screen cover background) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 w-full h-full object-cover transition-opacity duration-1000"
      />

      {/* Dark Semi-Transparent Scrim (Ensures text readability and matches twilight look) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/75 to-transparent"></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-ink/90 via-transparent to-ink/90"></div>

      {/* Luxury Asset Loading Indicator (Overlay) */}
      {loadingProgress < 100 && (
        <div className="absolute bottom-6 right-8 z-30 flex items-center gap-3 text-cream/40 text-[9px] font-sans tracking-[0.25em]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
          <span>PRELOADING GOVINDA PROPERTIES MATRIX // {loadingProgress}%</span>
        </div>
      )}

      {/* Main Hero Content */}
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-20 py-20 text-center flex flex-col items-center">
        {/* Micro-Branding */}
        <div className="inline-flex items-center gap-3 mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          <span className="w-8 h-[1px] bg-gold/50"></span>
          <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-medium uppercase">
            A Trusted Real Estate Agency Across Hyderabad
          </span>
          <span className="w-8 h-[1px] bg-gold/50"></span>
        </div>

        {/* Hero Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-cream font-serif mb-8 leading-[1.1] tracking-wider max-w-5xl opacity-0 animate-fade-in"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          GOVINDA <br />
          <span className="bg-gradient-to-r from-gold via-[#e3d1ae] to-gold bg-clip-text text-transparent">
            PROPERTIES
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="text-sm md:text-base text-cream/70 font-sans font-light tracking-widest max-w-2xl leading-relaxed mb-12 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          A trusted real estate agency helping you find, buy, rent, and manage properties across Hyderabad — with a personal touch and professional guidance every step of the way.
        </p>

        {/* Interactive Luxury CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-6 items-center opacity-0 animate-fade-in"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <button
            onClick={(e) => handleScrollTo(e, "#anthology")}
            className="bg-gold hover:bg-gold/95 text-ink font-sans font-bold text-xs tracking-[0.2em] uppercase px-10 py-5 rounded-none transition-all duration-300 active:scale-95 shadow-[0_4px_20px_rgba(200,169,106,0.35)] hover:shadow-[0_4px_30px_rgba(200,169,106,0.5)] cursor-pointer"
          >
            Explore Anthology
          </button>
          <button
            onClick={(e) => handleScrollTo(e, "#concierge")}
            className="border border-cream/30 hover:border-gold hover:bg-cream/5 text-cream font-sans font-bold text-xs tracking-[0.2em] uppercase px-10 py-5 rounded-none transition-all duration-300 cursor-pointer"
          >
            Private Registry
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-10 flex flex-col items-center opacity-0 animate-fade-in cursor-pointer"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
          onClick={(e) => {
            const target = document.querySelector("#anthology");
            if (target) {
              window.scrollTo({
                top: target.getBoundingClientRect().top + window.pageYOffset - 80,
                behavior: "smooth"
              });
            }
          }}
        >
          <span className="text-[9px] tracking-[0.3em] text-cream/45 uppercase mb-2">Scroll to Discover</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-gold/70 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
