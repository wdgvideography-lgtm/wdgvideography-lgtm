/**
 * WhatWeMake — huge 3D lettering stands up off the floor as you scroll (the face is cut from our own
 * harvest footage, the sides are solid ink), then the four things we make wipe across the screen
 * on a diagonal, one panel at a time. Reduced motion: the word stands still and the panels stack.
 */
import { useEffect, useRef, useState } from "react";
import { clamp, easeInOut, prefersReducedMotion } from "@/hooks/useReveal";
import { WAYS } from "./Services";

const DEPTH = 16; // extrusion layers
const extrude = (c1: string, c2: string) =>
  Array.from({ length: DEPTH }, (_, i) => `${(i + 1) * 0.6}px ${(i + 1) * 0.9}px 0 ${i < DEPTH / 2 ? c1 : c2}`).join(",") +
  ", 18px 34px 40px rgba(0,0,0,.35)";

const THEMES = [
  { bg: "var(--color-ink)", fg: "#fff", sub: "rgba(255,255,255,.72)", accent: "var(--color-gold)" },
  { bg: "var(--color-gold)", fg: "var(--color-ink)", sub: "rgba(20,18,15,.75)", accent: "var(--color-ink)" },
  { bg: "var(--color-paper)", fg: "var(--color-ink)", sub: "var(--muted-foreground)", accent: "var(--color-gold-dark)" },
  { bg: "#1d1a16", fg: "#fff", sub: "rgba(255,255,255,.72)", accent: "var(--color-gold)" },
];

function Word({ text }: { text: string }) {
  return (
    <span className="relative inline-block" aria-hidden="true">
      <span className="block" style={{ color: "#2a2520", textShadow: extrude("#3a332b", "#14110e") }}>{text}</span>
      <span className="absolute inset-0 block make-face">{text}</span>
    </span>
  );
}

export default function WhatWeMake() {
  const [reduced] = useState(() => prefersReducedMotion());
  const wordSec = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const panelSec = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const ws = wordSec.current, w = word.current;
      if (ws && w) {
        const r = ws.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          const p = easeInOut(clamp(-r.top / (r.height - innerHeight) / 0.7));
          w.style.transform = `perspective(1200px) translateY(${(1 - p) * 22}vh) rotateX(${(1 - p) * 72}deg) scale(${0.82 + p * 0.18})`;
          w.style.opacity = String(clamp(p * 3));
        }
      }
      const ps = panelSec.current;
      if (ps) {
        const r = ps.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          const f = clamp(-r.top / (r.height - innerHeight)) * (WAYS.length - 0.35) + 0.35;
          panels.current.forEach((el, i) => {
            if (!el) return;
            const p = easeInOut(clamp(f - i));
            const top = 118 - p * 148; // leading edge runs from off the right to off the left
            el.style.clipPath = i === 0 && p >= 1 ? "none" : `polygon(${top}% 0, 130% 0, 130% 100%, ${top - 18}% 100%)`;
            const inner = inners.current[i];
            if (inner) inner.style.transform = `translateX(${(1 - p) * 12}vw)`;
          });
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <section id="services" data-drone="What we make" aria-label="What we make" style={{ scrollMarginTop: 80 }}>
      <div ref={wordSec} className="relative" style={{ height: reduced ? "auto" : "190vh" }}>
        <div className={`${reduced ? "" : "sticky top-0 h-[100svh]"} flex flex-col items-center justify-center overflow-hidden px-4 py-[12vh]`}>
          <p className="eyebrow mb-6">02 · What we make</p>
          <div ref={word} className="text-center will-change-transform" style={{ transformOrigin: "50% 100%" }}>
            <h2 className="sr-only">What we make</h2>
            <div className="font-[900] uppercase leading-[.84] tracking-[-.045em]" style={{ fontFamily: '"Inter Tight", system-ui, sans-serif', fontSize: "clamp(64px, 15.5vw, 280px)" }}>
              <Word text="What we" /><br /><Word text="make" />
            </div>
          </div>
          <p className="mt-10 text-muted-foreground max-w-md text-center">No juggling a developer, a photographer, a videographer and a web designer. One studio, so everything matches.</p>
        </div>
      </div>

      <div ref={panelSec} className="relative" style={{ height: reduced ? "auto" : `${WAYS.length * 110}vh` }}>
        <div className={reduced ? "" : "sticky top-0 h-[100svh] overflow-hidden"}>
          {WAYS.map((w, i) => {
            const t = THEMES[i % THEMES.length];
            return (
              <div key={w.n} ref={(el) => { panels.current[i] = el; }}
                className={`${reduced ? "relative min-h-[100svh]" : "absolute inset-0"} will-change-[clip-path]`}
                style={{ background: t.bg, color: t.fg, zIndex: i + 1, clipPath: reduced ? "none" : "polygon(118% 0,130% 0,130% 100%,100% 100%)" }}>
                <div ref={(el) => { inners.current[i] = el; }} className="h-full grid lg:grid-cols-2 gap-6 lg:gap-14 items-center px-5 sm:px-8 lg:px-14 pt-[88px] pb-10">
                  <div className={`order-2 ${i % 2 ? "lg:order-2" : "lg:order-1"}`}>
                    <p className="font-mono text-[12px] tracking-[.18em] uppercase" style={{ color: t.accent }}>{w.n} / 0{WAYS.length}</p>
                    <h3 className="font-[900] uppercase leading-[.9] tracking-[-.04em] mt-3" style={{ fontFamily: '"Inter Tight", system-ui, sans-serif', fontSize: "clamp(40px, 6.4vw, 112px)" }}>{w.title}</h3>
                    <p className="text-[16px] sm:text-[19px] mt-5 max-w-[42ch]" style={{ color: t.sub }}>{w.text}</p>
                    <a href={w.href} className="inline-flex items-center gap-2 mt-7 font-medium border-b-2 pb-1 hover:opacity-70 transition-opacity" style={{ borderColor: t.accent }}>Learn more <span aria-hidden="true">→</span></a>
                  </div>
                  <div className={`order-1 ${i % 2 ? "lg:order-1" : "lg:order-2"} relative h-[34svh] lg:h-[68svh] rounded-[18px] overflow-hidden shadow-[0_40px_90px_-30px_rgba(0,0,0,.55)]`} style={{ transform: `rotate(${i % 2 ? -2 : 2}deg)` }}>
                    {w.file ? (
                      <video src={`/media/${w.file}.mp4`} poster={`/media/${w.file}.jpg`} muted loop autoPlay playsInline preload="none" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true" />
                    ) : (
                      <img src={w.img} alt={w.imgAlt ?? ""} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
