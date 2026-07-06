"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { PrintedBlock, PrintedHex, PrintedLBracket } from "./PrintedPieces";

gsap.registerPlugin(ScrollTrigger);

export function HeroObjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  // scroll layer — driven by ScrollTrigger scrub
  const scroll1 = useRef<HTMLDivElement>(null);
  const scroll2 = useRef<HTMLDivElement>(null);
  const scroll3 = useRef<HTMLDivElement>(null);
  // fall layer — piece 1 drops precipitously at a scroll threshold
  const fall1 = useRef<HTMLDivElement>(null);
  // mouse layer — driven by mousemove parallax
  const wrap1 = useRef<HTMLDivElement>(null);
  const wrap2 = useRef<HTMLDivElement>(null);
  const wrap3 = useRef<HTMLDivElement>(null);
  // inner layer — driven by float/tumble timelines
  const inner1 = useRef<HTMLDivElement>(null);
  const inner2 = useRef<HTMLDivElement>(null);
  const inner3 = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      // ── Float / tumble timelines (inner layer) ──────────────────────────────
      const tl1 = gsap.timeline({ repeat: -1 });
      tl1
        .to(inner1.current, {
          y: -22,
          rotateX: 12,
          rotateZ: 7,
          duration: 4.2,
          ease: "power1.inOut",
        })
        .to(inner1.current, {
          y: -8,
          rotateX: -6,
          rotateZ: -4,
          duration: 3.8,
          ease: "power1.inOut",
        })
        .to(inner1.current, { y: -26, rotateX: 9, rotateZ: 5, duration: 4.0, ease: "power1.inOut" })
        .to(inner1.current, { y: 0, rotateX: 0, rotateZ: 0, duration: 3.5, ease: "power2.inOut" });

      const tl2 = gsap.timeline({ repeat: -1, delay: 1.2 });
      tl2
        .to(inner2.current, { y: -14, rotateZ: -18, rotateX: 5, duration: 5.5, ease: "sine.inOut" })
        .to(inner2.current, { y: -4, rotateZ: 10, rotateX: -8, duration: 5.0, ease: "sine.inOut" })
        .to(inner2.current, { y: -18, rotateZ: -12, rotateX: 6, duration: 5.5, ease: "sine.inOut" })
        .to(inner2.current, { y: 0, rotateZ: 0, rotateX: 0, duration: 4.5, ease: "power1.inOut" });

      const tl3 = gsap.timeline({ repeat: -1, delay: 2.4 });
      tl3
        .to(inner3.current, {
          y: -18,
          rotateX: -14,
          rotateZ: 10,
          duration: 4.8,
          ease: "power1.inOut",
        })
        .to(inner3.current, { y: -6, rotateX: 8, rotateZ: -6, duration: 4.2, ease: "power1.inOut" })
        .to(inner3.current, {
          y: -22,
          rotateX: -10,
          rotateZ: 8,
          duration: 5.0,
          ease: "power1.inOut",
        })
        .to(inner3.current, { y: 0, rotateX: 0, rotateZ: 0, duration: 4.0, ease: "power2.inOut" });

      // ── Scroll parallax (scroll layer) ─────────────────────────────────────
      const section = containerRef.current?.closest("section") ?? containerRef.current;
      const st = { trigger: section, start: "top top", end: "bottom top", scrub: 1.5 };

      gsap.to(scroll1.current, { y: -340, x: 60, rotateZ: 50, ease: "none", scrollTrigger: st });
      gsap.to(scroll2.current, { y: -180, x: -80, rotateZ: -40, ease: "none", scrollTrigger: st });
      gsap.to(scroll3.current, { y: -500, x: -45, rotateZ: 70, ease: "none", scrollTrigger: st });

      // ── Precipitous fall (piece 1 only) ────────────────────────────────────
      ScrollTrigger.create({
        trigger: section,
        start: "38% top",
        onEnter: () => {
          gsap
            .timeline()
            .to(fall1.current, { y: -18, duration: 0.1, ease: "power2.out" })
            .to(fall1.current, {
              y: 900,
              rotateZ: -140,
              opacity: 0,
              duration: 0.75,
              ease: "power4.in",
            });
        },
        onLeaveBack: () => {
          gsap.set(fall1.current, { y: 0, rotateZ: 0, opacity: 1 });
        },
      });
    },
    { scope: containerRef }
  );

  // Mouse parallax — tilts pieces toward cursor (mouse layer)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;

      gsap.to(wrap1.current, {
        x: dx * 14,
        y: dy * 10,
        rotateX: dy * -6,
        rotateY: dx * 8,
        duration: 1.0,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(wrap2.current, {
        x: dx * 7,
        y: dy * 5,
        rotateX: dy * -4,
        rotateY: dx * 5,
        duration: 1.0,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(wrap3.current, {
        x: dx * 20,
        y: dy * 14,
        rotateX: dy * -8,
        rotateY: dx * 10,
        duration: 1.0,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const preserve3d: React.CSSProperties = { transformStyle: "preserve-3d" };
  const willChange: React.CSSProperties = {
    transformStyle: "preserve-3d",
    willChange: "transform",
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[400px] flex items-center justify-center overflow-hidden"
    >
      {/* Piece 1 — block */}
      <div
        ref={scroll1}
        className="absolute"
        style={{ top: "8%", left: "6%", perspective: "700px", ...preserve3d }}
      >
        <div ref={fall1} style={willChange}>
          <div ref={wrap1} style={preserve3d}>
            <div ref={inner1} style={willChange}>
              <PrintedBlock color="#c8302a" size={108} uid="h1" />
            </div>
          </div>
        </div>
      </div>

      {/* Piece 2 — hex nut */}
      <div
        ref={scroll2}
        className="absolute"
        style={{ top: "28%", right: "6%", perspective: "700px", ...preserve3d }}
      >
        <div ref={wrap2} style={preserve3d}>
          <div ref={inner2} style={willChange}>
            <PrintedHex color="#e8c018" size={118} uid="h2" />
          </div>
        </div>
      </div>

      {/* Piece 3 — L-bracket */}
      <div
        ref={scroll3}
        className="absolute"
        style={{ bottom: "8%", left: "22%", perspective: "700px", ...preserve3d }}
      >
        <div ref={wrap3} style={preserve3d}>
          <div ref={inner3} style={willChange}>
            <PrintedLBracket color="#1e3878" size={100} uid="h3" />
          </div>
        </div>
      </div>
    </div>
  );
}
