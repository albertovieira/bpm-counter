"use client";

import { useBPM } from "@/hooks/useBPM";
import { LavaBackground } from "@/components/LavaBackground";
import { BPMDisplay } from "@/components/BPMDisplay";
import { useEffect } from "react";

export default function Home() {
  const { bpm, tap } = useBPM();
  console.log("Render Home, BPM:", bpm);

  // Prevent default double-tap zoom on mobile
  useEffect(() => {
    const handleTouch = (e: TouchEvent) => {
      // e.preventDefault(); // We might not want to prevent default everywhere, but for a tapper app it's good.
      // Actually, let's just use touch-action: manipulation in CSS
    };
    document.addEventListener("touchstart", handleTouch, { passive: false });
    return () => document.removeEventListener("touchstart", handleTouch);
  }, []);

  return (
    <main
      className="relative w-screen h-screen overflow-hidden cursor-pointer touch-manipulation"
      onPointerDown={tap}
    >
      <LavaBackground bpm={bpm} />
      <BPMDisplay bpm={bpm} />
    </main>
  );
}
