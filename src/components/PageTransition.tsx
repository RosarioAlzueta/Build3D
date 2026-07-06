"use client";

import gsap from "gsap";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/*
  Navigation transition — enter-only strategy.

  Why enter-only:
  Next.js App Router navigates at its own pace (0ms cached → 500ms+ server).
  Any animation that tries to block or time the exit will either feel sluggish
  or flicker depending on connection speed.

  Pattern:
  1. On internal link click: instantly zero-out the content (no duration) so
     the outgoing page disappears cleanly, regardless of when the router fires.
  2. On pathname change (new page ready): animate content in from a resting state.

  The result feels like a deliberate cut + graceful enter — matching how print
  and industrial design present new "states" without theatrical transitions.
*/

export function PageTransition({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isFirst = useRef(true);

  // Enter: lift content in when new route is mounted
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname triggers route-change animation
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    window.scrollTo(0, 0);

    gsap.fromTo(
      el,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.52, ease: "power3.out", clearProps: "opacity,transform" }
    );
  }, [pathname]);

  // Exit: hide content the moment a navigation click happens
  useEffect(() => {
    const hide = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a) return;

      const href = a.getAttribute("href") ?? "";
      if (!href.startsWith("/") || href === pathname || a.target === "_blank") return;

      // Instant cut — no duration, no blocking
      gsap.set(contentRef.current, { opacity: 0, y: 18 });
    };

    document.addEventListener("click", hide);
    return () => document.removeEventListener("click", hide);
  }, [pathname]);

  return (
    <div ref={contentRef} style={{ minHeight: "100dvh" }}>
      {children}
    </div>
  );
}
