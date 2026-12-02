"use client";
import { useEffect, useRef } from "react";

/** Muted-by-default ambient pad generated with WebAudio (no audio file to ship). Starts only after a user gesture. */
export function useAmbient(on: boolean) {
  const ref = useRef<{ ctx: AudioContext; master: GainNode } | null>(null);

  useEffect(() => {
    if (on && !ref.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 700;
      filter.connect(master);
      master.connect(ctx.destination);
      // warm Amaj7-ish pad: each voice drifts slowly
      [110, 164.81, 220, 277.18, 415.3].forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 ? "sine" : "triangle";
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.16 / (1 + i * 0.4);
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.05 + i * 0.03;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.06;
        lfo.connect(lfoGain).connect(g.gain);
        osc.connect(g).connect(filter);
        osc.start();
        lfo.start();
      });
      ref.current = { ctx, master };
    }
    const r = ref.current;
    if (!r) return;
    if (on) {
      void r.ctx.resume();
      r.master.gain.cancelScheduledValues(r.ctx.currentTime);
      r.master.gain.linearRampToValueAtTime(0.35, r.ctx.currentTime + 1.5);
    } else {
      r.master.gain.cancelScheduledValues(r.ctx.currentTime);
      r.master.gain.linearRampToValueAtTime(0, r.ctx.currentTime + 0.6);
      const t = window.setTimeout(() => void r.ctx.suspend(), 700);
      return () => window.clearTimeout(t);
    }
  }, [on]);

  useEffect(() => () => void ref.current?.ctx.close(), []);
}
