"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

interface IsoBProps {
  size?: number;
  animated?: boolean;
  variant?: "color" | "mono" | "white";
  className?: string;
}

export function IsoB({ size = 48, animated = true, variant = "color", className }: IsoBProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!animated) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.to(svgRef.current, {
        y: -6,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: svgRef }
  );

  const h = size * (90 / 80);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 80 90"
      width={size}
      height={h}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
      className={className}
    >
      {variant === "color" && (
        <>
          <polygon points="8,28 40,10 40,74 8,92" fill="#C8302A" />
          <polygon points="40,10 72,28 72,92 40,74" fill="#1E3878" />
          <polygon points="8,28 40,10 72,28 40,46" fill="#E8C018" />
          <polygon points="14,34 32,24 32,42 14,52" fill="#FFFFFF" fillOpacity="0.95" />
          <polygon points="14,54 34,44 34,62 14,72" fill="#FFFFFF" fillOpacity="0.85" />
          <polygon points="32,24 44,30 44,42 32,42" fill="#FFFFFF" fillOpacity="0.45" />
          <polygon points="34,44 48,51 48,62 34,62" fill="#FFFFFF" fillOpacity="0.35" />
        </>
      )}
      {variant === "white" && (
        <>
          <polygon points="8,28 40,10 40,74 8,92" fill="#C8302A" />
          <polygon points="40,10 72,28 72,92 40,74" fill="#1E3878" />
          <polygon points="8,28 40,10 72,28 40,46" fill="#E8C018" />
          <polygon points="14,34 32,24 32,42 14,52" fill="#000000" fillOpacity="0.4" />
          <polygon points="14,54 34,44 34,62 14,72" fill="#000000" fillOpacity="0.35" />
          <polygon points="32,24 44,30 44,42 32,42" fill="#000000" fillOpacity="0.3" />
          <polygon points="34,44 48,51 48,62 34,62" fill="#000000" fillOpacity="0.25" />
        </>
      )}
      {variant === "mono" && (
        <>
          <polygon points="8,28 40,10 40,74 8,92" fill="#000000" />
          <polygon points="40,10 72,28 72,92 40,74" fill="#444444" />
          <polygon points="8,28 40,10 72,28 40,46" fill="#888888" />
          <polygon points="14,34 32,24 32,42 14,52" fill="#FFFFFF" fillOpacity="0.95" />
          <polygon points="14,54 34,44 34,62 14,72" fill="#FFFFFF" fillOpacity="0.85" />
          <polygon points="32,24 44,30 44,42 32,42" fill="#FFFFFF" fillOpacity="0.5" />
          <polygon points="34,44 48,51 48,62 34,62" fill="#FFFFFF" fillOpacity="0.4" />
        </>
      )}
    </svg>
  );
}
