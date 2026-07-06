"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { PrintedBlock, PrintedHex, PrintedLBracket } from "./PrintedPieces";

gsap.registerPlugin(ScrollTrigger);

type PieceType = "block" | "hex" | "bracket";

// Delays spread over ~3s so pieces arrive one by one, not in a wave
const PIECES: {
  id: string;
  type: PieceType;
  color: string;
  size: number;
  x: number;
  rotateStart: number;
  rotateFinal: number;
  delay: number;
  duration: number;
}[] = [
  {
    id: "fr1",
    type: "block",
    color: "#c8302a",
    size: 68,
    x: 3,
    rotateStart: -20,
    rotateFinal: 12,
    delay: 0,
    duration: 1.6,
  },
  {
    id: "fr2",
    type: "hex",
    color: "#e8c018",
    size: 82,
    x: 10,
    rotateStart: 15,
    rotateFinal: -8,
    delay: 0.55,
    duration: 1.5,
  },
  {
    id: "fr3",
    type: "bracket",
    color: "#1e3878",
    size: 64,
    x: 18,
    rotateStart: -10,
    rotateFinal: 18,
    delay: 0.2,
    duration: 1.7,
  },
  {
    id: "fr4",
    type: "hex",
    color: "#c8302a",
    size: 58,
    x: 26,
    rotateStart: 25,
    rotateFinal: -14,
    delay: 1.1,
    duration: 1.45,
  },
  {
    id: "fr5",
    type: "block",
    color: "#1e3878",
    size: 76,
    x: 34,
    rotateStart: -28,
    rotateFinal: 8,
    delay: 0.38,
    duration: 1.6,
  },
  {
    id: "fr6",
    type: "bracket",
    color: "#e8c018",
    size: 72,
    x: 42,
    rotateStart: 12,
    rotateFinal: -20,
    delay: 1.7,
    duration: 1.55,
  },
  {
    id: "fr7",
    type: "block",
    color: "#e8c018",
    size: 55,
    x: 50,
    rotateStart: -16,
    rotateFinal: 22,
    delay: 0.75,
    duration: 1.5,
  },
  {
    id: "fr8",
    type: "hex",
    color: "#1e3878",
    size: 80,
    x: 58,
    rotateStart: 20,
    rotateFinal: -6,
    delay: 0.1,
    duration: 1.75,
  },
  {
    id: "fr9",
    type: "bracket",
    color: "#c8302a",
    size: 62,
    x: 66,
    rotateStart: -24,
    rotateFinal: 16,
    delay: 1.35,
    duration: 1.5,
  },
  {
    id: "fr10",
    type: "block",
    color: "#c8302a",
    size: 52,
    x: 74,
    rotateStart: 30,
    rotateFinal: -10,
    delay: 0.9,
    duration: 1.6,
  },
  {
    id: "fr11",
    type: "hex",
    color: "#e8c018",
    size: 70,
    x: 82,
    rotateStart: -8,
    rotateFinal: 24,
    delay: 2.1,
    duration: 1.45,
  },
  {
    id: "fr12",
    type: "bracket",
    color: "#1e3878",
    size: 60,
    x: 90,
    rotateStart: 18,
    rotateFinal: -18,
    delay: 0.48,
    duration: 1.65,
  },
];

export function FooterRain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const container = containerRef.current;
      if (!container) return;

      pieceRefs.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 0 });
      });

      const trigger = document.getElementById("cta") ?? container;

      const reset = () => {
        gsap.killTweensOf(pieceRefs.current);
        pieceRefs.current.forEach((el) => {
          if (el) gsap.set(el, { opacity: 0, y: 0, rotateZ: 0 });
        });
      };

      const play = () => {
        const ctaEl = document.getElementById("cta");
        const footer = container.closest("footer");
        if (!ctaEl || !footer) return;

        const ctaRect = ctaEl.getBoundingClientRect();
        const footerRect = footer.getBoundingClientRect();
        const aboveFooter = Math.round(footerRect.top - ctaRect.top);
        const totalH = aboveFooter + footer.clientHeight;

        gsap.set(container, { top: -aboveFooter, height: totalH });

        pieceRefs.current.forEach((el, i) => {
          if (!el) return;
          const p = PIECES[i];
          const floor = totalH - el.clientHeight - 4;

          gsap.set(el, { y: -(el.clientHeight + 10), rotateZ: p.rotateStart, opacity: 1 });
          gsap.to(el, { y: floor, duration: p.duration, delay: p.delay, ease: "bounce.out" });
          gsap.to(el, {
            rotateZ: p.rotateFinal,
            duration: p.duration * 0.65,
            delay: p.delay,
            ease: "power2.out",
          });
        });
      };

      ScrollTrigger.create({
        trigger,
        start: "top 80%",
        onEnter: play,
        onLeaveBack: reset,
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="absolute left-0 right-0 bottom-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {PIECES.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => {
            pieceRefs.current[i] = el;
          }}
          className="absolute"
          style={{ left: `${p.x}%`, top: 0, opacity: 0 }}
        >
          {p.type === "block" && <PrintedBlock color={p.color} size={p.size} uid={p.id} />}
          {p.type === "hex" && <PrintedHex color={p.color} size={p.size} uid={p.id} />}
          {p.type === "bracket" && <PrintedLBracket color={p.color} size={p.size} uid={p.id} />}
        </div>
      ))}
    </div>
  );
}
