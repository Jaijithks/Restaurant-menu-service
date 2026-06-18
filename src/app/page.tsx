"use client";

import { useEffect, useRef, useState } from "react";
import ScrollSequence from "../components/ScrollSequence";
import MenuSection from "../components/MenuSection";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  
  const [sequence1Images, setSequence1Images] = useState<HTMLImageElement[]>([]);
  const [sequence2Images, setSequence2Images] = useState<HTMLImageElement[]>([]);

  const section1Ref = useRef<HTMLDivElement | null>(null);
  const section2Ref = useRef<HTMLDivElement | null>(null);

  const [progress1, setProgress1] = useState(0);
  const [progress2, setProgress2] = useState(0);
  const [opacity1, setOpacity1] = useState(0);
  const [opacity2, setOpacity2] = useState(0);




  // Preload Images
  useEffect(() => {
    const seq1Urls = Array.from({ length: 64 }, (_, i) => {
      const frame = String(i).padStart(3, "0");
      return `/sequence/${frame}.webp`;
    });

    const seq2Urls = Array.from({ length: 120 }, (_, i) => {
      const frame = String(i).padStart(3, "0");
      return `/sequence mandi/${frame}.webp`;
    });

    const allUrls = [...seq1Urls, ...seq2Urls];
    const total = allUrls.length;
    let loaded = 0;

    const loadedImagesMap: Record<string, HTMLImageElement> = {};

    const preloadImage = (url: string) => {
      return new Promise<void>((resolve) => {
        const img = new window.Image();
        img.src = url;
        img.onload = () => {
          loadedImagesMap[url] = img;
          loaded++;
          setProgress(Math.round((loaded / total) * 100));
          resolve();
        };
        img.onerror = () => {
          // Resolve on error to avoid blocking the site
          loaded++;
          setProgress(Math.round((loaded / total) * 100));
          resolve();
        };
      });
    };

    Promise.all(allUrls.map(preloadImage)).then(() => {
      const seq1Imgs = seq1Urls.map((url) => loadedImagesMap[url]).filter(Boolean);
      const seq2Imgs = seq2Urls.map((url) => loadedImagesMap[url]).filter(Boolean);

      setSequence1Images(seq1Imgs);
      setSequence2Images(seq2Imgs);

      // Add a slight delay for smooth visual exit transition
      setTimeout(() => {
        setLoading(false);
      }, 500);
    });
  }, []);

  // Track scroll progress for text overlay fades, sequence frame mapping, and seamless cross-fades
  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      const s1 = section1Ref.current;
      const s2 = section2Ref.current;
      const vh = window.innerHeight;

      // Track progress for Section 1 (Cook Preparing)
      if (s1) {
        const rect = s1.getBoundingClientRect();
        const total = rect.height - vh;
        if (total > 0) {
          setProgress1(Math.min(Math.max(-rect.top / total, 0), 1));
        }
      }

      // Track progress for Section 2 (Mandi Presentation)
      if (s2) {
        const rect = s2.getBoundingClientRect();
        const total = rect.height - vh;
        if (total > 0) {
          setProgress2(Math.min(Math.max(-rect.top / total, 0), 1));
        }
      }

      // Calculate perfect cross-fading opacities
      if (s1 && s2) {
        const r1 = s1.getBoundingClientRect();
        const r2 = s2.getBoundingClientRect();

        // 1. Cook Preparing (Canvas 1)
        if (r1.top >= vh || r1.bottom <= 0) {
          setOpacity1(0);
        } else if (r1.top > 0) {
          // Fade in Canvas 1 as we leave the Hero section
          setOpacity1((vh - r1.top) / vh);
        } else if (r2.top > 0) {
          // Cross-fade Canvas 1 to Canvas 2 as Section 2 enters
          setOpacity1(r2.top / vh);
        } else {
          setOpacity1(0);
        }

        // 2. Mandi Presentation (Canvas 2)
        if (r2.top >= vh || r2.bottom <= 0) {
          setOpacity2(0);
        } else if (r2.top > 0) {
          // Cross-fade in Canvas 2 as Section 2 scrolls up
          setOpacity2((vh - r2.top) / vh);
        } else if (r2.bottom < vh) {
          // Fade out Canvas 2 as the Menu section enters
          setOpacity2(r2.bottom / vh);
        } else {
          setOpacity2(1);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [loading]);

  return (
    <main className="relative min-h-screen bg-[#0d0c0a] overflow-x-hidden w-full flex flex-col">
      {/* 1. Preloader Screen */}
      <div
        className={`fixed inset-0 bg-[#0d0c0a] z-50 flex flex-col items-center justify-center transition-all duration-700 pointer-events-none ${
          loading ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="text-center px-4 flex flex-col items-center">
          {/* Logo Icon */}
          <div className="w-20 h-20 mb-6 rounded-full border border-gold-500/20 flex items-center justify-center bg-dark-800/30 relative shadow-[0_0_30px_rgba(212,175,55,0.1)]">
            <svg className="w-10 h-10 text-gold-500 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <div className="absolute inset-0 rounded-full border border-dashed border-gold-500/30 animate-spin" style={{ animationDuration: "12s" }}></div>
          </div>
          
          <h1 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider mb-2 text-gold-500 text-gold-gradient">
            Sultan's Mandi
          </h1>
          <p className="text-dark-400 font-outfit text-xs md:text-sm tracking-widest uppercase mb-12">
            Arabian Mandi & Grills
          </p>
          
          {/* Progress Circle & Text */}
          <div className="relative flex items-center justify-center mb-4">
            <svg className="w-20 h-20 transform -rotate-90">
              {/* Background Circle */}
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-dark-800 fill-none"
                strokeWidth="4"
              />
              {/* Progress Circle */}
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-gold-500 fill-none transition-all duration-300"
                strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 34}`}
                strokeDashoffset={`${2 * Math.PI * 34 * (1 - progress / 100)}`}
              />
            </svg>
            <span className="absolute font-outfit font-bold text-gold-400 text-sm">{progress}%</span>
          </div>
          
          <p className="text-dark-300 font-outfit font-light text-xs animate-pulse-slow">
            Preparing the Kitchen...
          </p>
        </div>
      </div>

      {/* 2. Fixed Canvas Background Container (z-0) */}
      {!loading && (
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Canvas 1: Cook Preparing */}
          <div
            className="absolute inset-0 transition-opacity duration-150 ease-out"
            style={{
              opacity: opacity1,
              display: opacity1 > 0.01 ? "block" : "none",
            }}
          >
            <ScrollSequence images={sequence1Images} progress={progress1} />
          </div>

          {/* Canvas 2: Food Presentation */}
          <div
            className="absolute inset-0 transition-opacity duration-150 ease-out"
            style={{
              opacity: opacity2,
              display: opacity2 > 0.01 ? "block" : "none",
            }}
          >
            <ScrollSequence images={sequence2Images} progress={progress2} />
          </div>

          {/* Vignette Gradients: Fades the video outer edges to black background */}
          <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,_rgba(13,12,10,0)_30%,_#0d0c0a_82%)] md:bg-[radial-gradient(ellipse_at_center,_rgba(13,12,10,0)_40%,_#0d0c0a_82%)]"></div>
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0d0c0a] to-transparent z-10"></div>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d0c0a] to-transparent z-10"></div>
        </div>
      )}

      {/* 3. Fixed Sticky Text Overlays (z-20) */}
      {!loading && (
        <>
          {/* Section 1 Text: Cook Preparing */}
          <div
            className="fixed inset-x-0 bottom-24 z-20 flex justify-center px-4 pointer-events-none select-none transition-all duration-150 ease-out"
            style={{
              opacity: opacity1,
              display: opacity1 > 0.05 ? "flex" : "none",
              transform: `translateY(${(1 - opacity1) * 20}px)`,
            }}
          >
            <div className="glass-card rounded-2xl px-6 py-4.5 text-center max-w-sm w-full shadow-[0_15px_40px_rgba(0,0,0,0.85)] border border-gold-500/15">
              <h3 className="font-cinzel text-lg md:text-xl font-bold text-gold-400 tracking-wider mb-1 animate-glow">
                Crafting Culinary Art
              </h3>
              <p className="text-dark-200 text-xs md:text-sm font-light leading-relaxed">
                Watch as our master chef carefully prepares every signature recipe with traditional wood-fire grills.
              </p>
            </div>
          </div>

          {/* Section 2 Text: "What would you like to have today?" */}
          <div
            className="fixed inset-x-0 top-28 z-20 flex justify-center px-4 pointer-events-none select-none transition-all duration-150 ease-out"
            style={{
              opacity: opacity2,
              display: opacity2 > 0.05 ? "flex" : "none",
              transform: `translateY(${(opacity2 - 1) * 20}px)`,
            }}
          >
            <div className="glass-card rounded-2xl px-6 py-5 text-center max-w-sm w-full shadow-[0_15px_40px_rgba(0,0,0,0.85)] border border-gold-500/20">
              <h3 className="font-cinzel text-lg md:text-xl font-bold tracking-widest text-gold-400 text-gold-gradient mb-1">
                What would you like to have today?
              </h3>
              <p className="text-dark-200 text-xs md:text-sm font-light leading-relaxed">
                Explore our traditional Mandi, Al-Fahm, and grills below.
              </p>
            </div>
          </div>
        </>
      )}

      {/* 4. Scrollable Document flow (z-10) */}
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center px-4 text-center select-none bg-gradient-to-b from-[#0d0c0a] via-dark-900 to-transparent z-10">
        {/* Soft atmospheric background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="z-10 flex flex-col items-center max-w-4xl">
          <p className="text-gold-500 font-outfit text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-glow">
            Welcome to
          </p>
          <h2 className="font-cinzel text-5xl md:text-8xl font-black tracking-wider text-gold-gradient mb-6">
            SULTAN'S MANDI
          </h2>
          <div className="h-[1px] w-40 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent mb-8"></div>
          <p className="text-dark-200 font-outfit font-light text-base md:text-xl max-w-xl mx-auto leading-relaxed mb-16">
            Step into a world of rich heritage, aromatic wood-smoked rice, and perfectly charred, juicy Arabian grills.
          </p>
          
          {/* Scroll Down Hint */}
          <div className="flex flex-col items-center gap-2 animate-bounce cursor-pointer">
            <span className="text-gold-500/60 font-outfit text-[10px] tracking-[0.2em] uppercase">Scroll to Explore</span>
            <svg className="w-5 h-5 text-gold-500/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Spacer for Section 1 (Chef Preparing) */}
      <section ref={section1Ref} className="relative h-[180vh] w-full bg-transparent z-10"></section>

      {/* Spacer for Section 2 (Mandi Presentation) */}
      <section ref={section2Ref} className="relative h-[200vh] w-full bg-transparent z-10"></section>




      {/* 5. Menu Page Section */}
      <div className="relative bg-[#0d0c0a] z-30 shadow-[0_-30px_50px_rgba(13,12,10,0.95)]">
        <MenuSection />
      </div>

      {/* 6. Contact Section & Footer */}
      <section id="contact-section" className="relative bg-[#0b0a09] border-t border-gold-500/10 py-20 px-4 z-30">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-gold-400 mb-2">
              Find Us & Timings
            </h2>
            <div className="h-[1px] w-16 bg-gold-500/40 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
            {/* Address */}
            <div className="glass-card rounded-2xl p-6 border border-gold-500/10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-900/30 border border-gold-500/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="font-cinzel text-sm font-semibold text-gold-300 tracking-wider mb-2">Address</h4>
              <p className="text-dark-300 text-xs md:text-sm font-light leading-relaxed">
                Sultan's Mandi & Grill<br />
                45 Marine Drive, Block B<br />
                Kochi, Kerala, 682031
              </p>
            </div>

            {/* Phone */}
            <div className="glass-card rounded-2xl p-6 border border-gold-500/10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-900/30 border border-gold-500/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h4 className="font-cinzel text-sm font-semibold text-gold-300 tracking-wider mb-2">Reservations</h4>
              <p className="text-dark-300 text-xs md:text-sm font-light leading-relaxed">
                Phone: <a href="tel:+914842389012" className="text-gold-400 hover:underline">+91 484 238 9012</a><br />
                Mobile: <a href="tel:+919876543210" className="text-gold-400 hover:underline">+91 98765 43210</a>
              </p>
            </div>

            {/* Timings */}
            <div className="glass-card rounded-2xl p-6 border border-gold-500/10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gold-900/30 border border-gold-500/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-cinzel text-sm font-semibold text-gold-300 tracking-wider mb-2">Opening Hours</h4>
              <p className="text-dark-300 text-xs md:text-sm font-light leading-relaxed">
                Open Daily<br />
                Morning 9:00 AM<br />
                to Night 10:00 PM
              </p>
            </div>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/10 to-transparent mb-8"></div>
          
          <div className="text-center text-dark-400 text-xs font-light">
            <p className="mb-2">© {new Date().getFullYear()} Sultan's Mandi. All rights reserved.</p>
            <p className="text-[10px] text-dark-500 uppercase tracking-widest">Premium QR Dining Experience</p>
          </div>
        </div>
      </section>
    </main>
  );
}

