"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const TEXT =
  "+ Repuestos automotriz + Diseño a medida + Prototipos rápidos + Piezas industriales + Entrega 48hs + Todo el país";

export function Ticker() {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.to(trackRef.current, {
        x: "-50%",
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: trackRef }
  );

  const repeated = `${TEXT}\u00A0\u00A0\u00A0\u00A0\u00A0`;

  return (
    <div className="overflow-hidden border-t border-b border-[#0a0a0a] py-3" aria-hidden="true">
      <div ref={trackRef} className="flex whitespace-nowrap w-max">
        {(["a", "b"] as const).map((id) => (
          <span
            key={id}
            className="font-ibm text-xs uppercase tracking-[0.25em] text-[#0a0a0a] pr-8"
          >
            {repeated}
          </span>
        ))}
      </div>
    </div>
  );
}
