/**
 * DroneFlight — WDG's camera drone flies with you down the page, the way the lorry drives through
 * the reference site. It crosses the screen once per section (alternating direction), banks into
 * the turn, and the clapperboard slate it carries shows which scene you're in. Drawn in SVG.
 * Hidden over the hero, the film and the contact block, and for reduced-motion visitors.
 */
import { useEffect, useRef, useState } from "react";
import { clamp, easeInOut, prefersReducedMotion } from "@/hooks/useReveal";

function Rotor({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 14)`}>
      <ellipse rx="26" ry="3.2" fill="rgba(255,255,255,.18)" />
      <g className="drone-prop"><rect x="-24" y="-1.2" width="48" height="2.4" rx="1.2" fill="rgba(40,36,30,.75)" /></g>
      <circle r="3" fill="#2b2620" />
    </g>
  );
}

function Drone() {
  return (
    <svg viewBox="-80 0 160 70" width="100%" height="100%" aria-hidden="true">
      {/* arms */}
      <path d="M-56 16 L-14 30 M56 16 L14 30" stroke="#2b2620" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M-40 18 L-14 34 M40 18 L14 34" stroke="#1d1a16" strokeWidth="3.5" strokeLinecap="round" />
      <Rotor x={-56} /><Rotor x={56} /><Rotor x={-40} /><Rotor x={40} />
      {/* body */}
      <path d="M-22 26 Q-20 20 -10 19 L10 19 Q20 20 22 26 L18 40 Q0 46 -18 40 Z" fill="#26221d" />
      <path d="M-18 24 Q0 20 18 24" stroke="var(--color-gold)" strokeWidth="2" fill="none" />
      <text x="0" y="35" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="900" fontSize="8.5" fill="var(--color-gold)" letterSpacing=".5">WDG</text>
      {/* gimbal + camera */}
      <rect x="-2" y="42" width="4" height="5" fill="#1d1a16" />
      <rect x="-9" y="46" width="18" height="12" rx="3" fill="#1d1a16" />
      <circle cx="0" cy="52" r="4.2" fill="#0b0a09" stroke="#57503f" strokeWidth="1.2" />
      <circle cx="-1.2" cy="50.8" r="1.2" fill="rgba(140,180,255,.8)" />
      <circle className="drone-rec" cx="7" cy="48.5" r="1.3" fill="#ff3b30" />
    </svg>
  );
}

export default function DroneFlight() {
  const [reduced] = useState(() => prefersReducedMotion());
  const rig = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const slate = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const hang = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    let raf = 0, x = 0.5, lastX = 0.5, tilt = 0, shownLabel = "";
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const film = document.getElementById("home");
      const contact = document.getElementById("contact");
      const r = rig.current;
      if (!film || !contact || !r) return;
      const mid = innerHeight * 0.55;
      const start = film.getBoundingClientRect().bottom;
      const end = contact.getBoundingClientRect().top;
      const on = start < mid && end > innerHeight * 0.75;
      r.style.opacity = on ? "1" : "0";
      if (!on) return;

      // Which labelled section is under the drone, and how far through it are we?
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main [data-drone]")).filter((s) => s.id !== "home");
      let idx = -1, p = 0;
      secs.forEach((s, i) => {
        const b = s.getBoundingClientRect();
        if (b.top <= mid && b.bottom > mid) { idx = i; p = clamp((mid - b.top) / b.height); }
      });
      if (idx >= 0) {
        const k = easeInOut(clamp((p - 0.08) / 0.84));
        const target = idx % 2 === 0 ? 0.1 + k * 0.8 : 0.9 - k * 0.8;
        x += (target - x) * 0.08;
        const label = secs[idx].dataset.drone ?? "";
        if (label !== shownLabel && slate.current && num.current) {
          shownLabel = label;
          slate.current.textContent = label;
          num.current.textContent = `SC.${String(idx + 1).padStart(2, "0")}`;
          hang.current?.animate([{ transform: "rotate(-18deg)" }, { transform: "rotate(9deg)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(0deg)" }], { duration: 900, easing: "ease-out" });
        }
      }
      const v = (x - lastX) * innerWidth;
      lastX = x;
      tilt += (clamp(v * 1.6, -16, 16) - tilt) * 0.12;
      const bob = Math.sin(t / 520) * 5;
      r.style.transform = `translate3d(${x * innerWidth}px, ${bob}px, 0)`;
      if (body.current) body.current.style.transform = `rotate(${tilt}deg)`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  if (reduced) return null;
  return (
    <div ref={rig} className="fixed left-0 top-[74px] sm:top-auto sm:bottom-[2.5vh] z-30 pointer-events-none transition-opacity duration-500" style={{ opacity: 0, width: 0 }} aria-hidden="true">
      <div className="absolute -translate-x-1/2 top-0 sm:top-auto sm:bottom-0 flex flex-col items-center">
        <div ref={body} className="w-[64px] sm:w-[112px] aspect-[160/70] drop-shadow-[0_14px_14px_rgba(0,0,0,.28)]" style={{ transformOrigin: "50% 40%" }}><Drone /></div>
        <div ref={hang} className="flex flex-col items-center" style={{ transformOrigin: "50% 0" }}>
          <i className="block w-px h-5 sm:h-7 bg-[#2b2620]/70" />
          <div className="rounded-[6px] overflow-hidden shadow-[0_10px_24px_-8px_rgba(0,0,0,.45)] text-[10px] sm:text-[11px] font-mono">
            <div className="h-[9px] drone-clap" />
            <div className="bg-[#1d1a16] text-white px-2.5 py-1.5 flex gap-2 whitespace-nowrap">
              <span ref={num} className="text-gold">SC.01</span><span ref={slate} className="uppercase tracking-[.08em]">Which one's you?</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
