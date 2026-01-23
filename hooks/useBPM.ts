"use client";

import { useState, useCallback, useRef } from "react";

interface UseBPMReturn {
  bpm: number | null;
  tap: () => void;
  reset: () => void;
}

export function useBPM(): UseBPMReturn {
  const [bpm, setBpm] = useState<number | null>(null);
  const tapsRef = useRef<number[]>([]);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const reset = useCallback(() => {
    tapsRef.current = [];
    setBpm(null);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const tap = useCallback(() => {
    // Haptic feedback
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(10);
    }

    const now = Date.now();
    const taps = tapsRef.current;

    // If last tap was more than 2 seconds ago, reset
    if (taps.length > 0 && now - taps[taps.length - 1] > 2000) {
      tapsRef.current = [now];
      setBpm(null);
      return;
    }

    taps.push(now);

    // Keep only last 8 taps for better accuracy/stability
    if (taps.length > 8) {
      taps.shift();
    }

    // Calculate BPM if we have at least 2 taps
    if (taps.length >= 2) {
      const intervals = [];
      for (let i = 1; i < taps.length; i++) {
        intervals.push(taps[i] - taps[i - 1]);
      }

      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBPM = Math.round(60000 / avgInterval);
      setBpm(calculatedBPM);
    }

    // Reset timer on every tap
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Auto-reset if no activity for 2 seconds
    timeoutRef.current = setTimeout(() => {
      reset();
    }, 2000);

  }, [reset]);

  return { bpm, tap, reset };
}
