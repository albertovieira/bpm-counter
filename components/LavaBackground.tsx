"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import clsx from "clsx";

interface LavaBackgroundProps {
    bpm: number | null;
}

export function LavaBackground({ bpm }: LavaBackgroundProps) {
    const speedMultiplier = useMemo(() => {
        if (!bpm) return 1;
        // Map BPM 60-180 to speed 1-5
        const normalized = Math.max(0.5, Math.min(3, bpm / 60));
        return normalized;
    }, [bpm]);

    const colors = useMemo(() => {
        if (!bpm || bpm < 80) {
            // Dark / Slow (Deep Purples, Dark Blues)
            return ["#1a0b2e", "#2d1b4e", "#432c7a", "#0f0518"];
        } else if (bpm < 130) {
            // Medium (Reds, Oranges, Purples)
            return ["#4a0e0e", "#7a1c1c", "#9c2b2b", "#2a0808"];
        } else {
            // Fast / Vibrant (Neon Pinks, Bright Yellows, Cyans)
            return ["#ff0055", "#ffcc00", "#00ccff", "#9900ff"];
        }
    }, [bpm]);

    // Adjust opacity/vibrancy based on BPM
    const opacity = bpm && bpm > 130 ? 0.8 : 0.6;
    const blurAmount = "100px"; // High blur for smooth gradients

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden -z-10 bg-black pointer-events-none">
            {/* Base background color layer */}
            <div
                className="absolute inset-0 transition-colors duration-1000 ease-in-out"
                style={{ backgroundColor: colors[3] }}
            />

            {/* Moving Blobs */}
            <motion.div
                className="absolute top-[-50%] left-[-50%] w-[180%] h-[150%] md:top-[-20%] md:left-[-20%] md:w-[70%] md:h-[70%] rounded-full opacity-60 mix-blend-screen filter blur-[80px]"
                style={{ backgroundColor: colors[0] }}
                animate={{
                    x: [0, 100, -50, 0],
                    y: [0, -100, 50, 0],
                    scale: [1, 1.2, 0.9, 1],
                }}
                transition={{
                    duration: 20 / speedMultiplier,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute top-[10%] right-[-50%] w-[160%] h-[140%] md:top-[20%] md:right-[-10%] md:w-[60%] md:h-[60%] rounded-full opacity-60 mix-blend-screen filter blur-[80px]"
                style={{ backgroundColor: colors[1] }}
                animate={{
                    x: [0, -70, 30, 0],
                    y: [0, 80, -40, 0],
                    scale: [1, 1.1, 0.8, 1],
                }}
                transition={{
                    duration: 25 / speedMultiplier,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-[-50%] left-[-20%] w-[180%] h-[160%] md:bottom-[-10%] md:left-[20%] md:w-[80%] md:h-[80%] rounded-full opacity-60 mix-blend-screen filter blur-[80px]"
                style={{ backgroundColor: colors[2] }}
                animate={{
                    x: [0, 50, -60, 0],
                    y: [0, -40, 60, 0],
                    scale: [1, 1.3, 0.9, 1],
                }}
                transition={{
                    duration: 30 / speedMultiplier,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Overlay to smooth things out further if needed */}
            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
        </div>
    );
}
