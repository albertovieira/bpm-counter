"use client";

import { motion, AnimatePresence } from "framer-motion";

interface BPMDisplayProps {
    bpm: number | null;
}

export function BPMDisplay({ bpm }: BPMDisplayProps) {
    return (
        <div className="flex items-center justify-center w-full h-full pointer-events-none select-none z-10">
            <AnimatePresence mode="wait">
                {bpm ? (
                    <motion.div
                        key="bpm-value"
                        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="flex flex-col items-center"
                    >
                        <h1 className="text-9xl md:text-[12rem] font-[family-name:var(--font-barlow-thin)] leading-none tracking-tighter text-white drop-shadow-2xl">
                            {bpm}
                        </h1>
                        <p className="text-xl font-light text-white/50 tracking-[0.5em] uppercase mt-4">
                            BPM
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="tap-instruction"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <h2 className="text-4xl md:text-6xl font-thin text-white/80 tracking-widest">
                            TAP
                        </h2>
                        <p className="text-sm text-white/40 mt-4 tracking-widest uppercase">
                            Touch the screen
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
