"use client";

import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

// Single rAF loop: GSAP's ticker drives Lenis, Lenis feeds ScrollTrigger.
function LenisGsapBridge() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  // Decided once on the client; ReactLenis in root mode renders children
  // without a wrapper, so both branches produce identical DOM for hydration.
  const [smooth] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  if (!smooth) return <>{children}</>;

  return (
    <ReactLenis root options={{ autoRaf: false, anchors: true }}>
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
