"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

/*
  3D-printed speech bubble shaped like the WhatsApp icon.
  Octagonal body + bottom-left tail, with isometric depth faces.
  Layer lines on every visible face — same FDM language as the rest of the site.
*/
function WASpeechBubble() {
  const uid = "wa";

  // Front face: speech bubble — octagon body with tail pointing bottom-left
  const front = "10,0 50,0 62,8 62,40 52,54 30,54 18,70 25,54 10,54 0,46 0,8";
  // Depth vector (+8, −4): right edge and bottom-right corner faces
  const right = "62,8 70,4 70,36 62,40";
  const corner = "62,40 70,36 60,50 52,54";

  return (
    <svg
      viewBox="0 0 72 74"
      width={88}
      height={90}
      aria-hidden="true"
      style={{
        display: "block",
        overflow: "visible",
        filter: "drop-shadow(2px 10px 20px rgba(0,0,0,0.5)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
      }}
    >
      <defs>
        <pattern
          id={`lp-f-${uid}`}
          x="0"
          y="0"
          width="400"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect width="400" height="0.85" fill="rgba(0,0,0,0.08)" />
        </pattern>
        <pattern
          id={`lp-r-${uid}`}
          x="0"
          y="0"
          width="400"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect width="400" height="0.85" fill="rgba(0,0,0,0.14)" />
        </pattern>
        <clipPath id={`cp-f-${uid}`}>
          <polygon points={front} />
        </clipPath>
        <clipPath id={`cp-r-${uid}`}>
          <polygon points={right} />
        </clipPath>
      </defs>

      {/* Corner depth face — darkest */}
      <polygon points={corner} fill="#0a7a3c" />

      {/* Right depth face */}
      <polygon points={right} fill="#0f9d4e" />
      <rect
        x="0"
        y="0"
        width="400"
        height="400"
        fill={`url(#lp-r-${uid})`}
        clipPath={`url(#cp-r-${uid})`}
      />
      <polygon points={right} fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />

      {/* Main front face */}
      <polygon points={front} fill="#25D366" />
      <rect
        x="0"
        y="0"
        width="400"
        height="400"
        fill={`url(#lp-f-${uid})`}
        clipPath={`url(#cp-f-${uid})`}
      />
      {/* Z-seam highlight */}
      <polygon points={front} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />

      {/* Phone handset icon — white, centered on face */}
      <g transform="translate(18,13) scale(1.55)" fill="white" fillOpacity="0.95">
        {/*
          Classic phone handset: earpiece top-right, mouthpiece bottom-left.
          ~16×12 bounding box before scale.
        */}
        <path d="M3,0 C2,0 0,1 0,3 C0,9 7,16 13,16 C15,16 16,14 16,13 L16,11 C16,10 15,9 14,9 L11,9 C10,9 10,10 10,10 L9,11 C8,11 5,8 5,7 L6,6 C6,6 7,5 7,4 L7,2 C7,1 6,0 5,0 Z" />
      </g>
    </svg>
  );
}

export function WhatsAppFAB() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.to(ref.current, {
        y: -8,
        rotateZ: 3,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className="fixed right-6 z-50"
      style={{
        willChange: "transform",
        bottom: "max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem))",
      }}
    >
      <a
        href="https://wa.me/5492915060651"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="block hover:scale-110 active:scale-95 transition-transform duration-200"
        style={{ transformOrigin: "50% 100%" }}
      >
        <WASpeechBubble />
      </a>
    </div>
  );
}
