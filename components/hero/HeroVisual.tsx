"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

// If WebGL crashes or the context is lost, the static poster below simply remains.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Weak mobile devices keep the poster; the shader is a garnish, not the content.
    if (
      navigator.hardwareConcurrency <= 4 &&
      window.matchMedia("(max-width: 768px)").matches
    )
      return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMount(true);
      },
      { rootMargin: "160px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      {/* Poster: pure CSS, present from the first server-rendered paint. */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_30%,var(--color-accent-soft)_0%,var(--color-surface)_55%)]" />
      {mount && visible && (
        <SceneBoundary>
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <HeroScene onReady={() => setReady(true)} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
