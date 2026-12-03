/**
 * ScrollFilm — one continuous piece of Will's own footage, played by the scroll.
 * Desktop: harvest drone at midday → golden hour → night falls on a bar (landscape frames).
 * Phones: the herd → the combine → the grill → last orders (portrait frames, so nothing is cropped away).
 * Frames are drawn on a canvas (scrubbing a <video> stutters). Reduced motion: one still and plain text.
 */
import { useEffect, useRef, useState } from "react";
import { clamp, prefersReducedMotion, claimDarkNav } from "@/hooks/useReveal";

const SETS = {
  d: { n: 68, path: "/film/d/" },
  m: { n: 91, path: "/film/m/" },
} as const;
type SetKey = keyof typeof SETS;

const CHAPTERS = [
  { from: 0, to: 0.3, tag: "Scene 01 · In the field", title: "Where your story starts.", body: "Drone and ground footage of the land, the herd and the work, shot by us." },
  { from: 0.34, to: 0.64, tag: "Scene 02 · On the job", title: "The busy days, filmed properly.", body: "Harvest, service, the counter. Graded so it looks like you always hoped it would." },
  { from: 0.68, to: 1.01, tag: "Scene 03 · After dark", title: "All the way to last orders.", body: "One studio from the first shot to the website it ends up on." },
];

const frameUrl = (k: SetKey, i: number) => `${SETS[k].path}${String(i + 1).padStart(3, "0")}.webp`;

function Letters({ text }: { text: string }) {
  // Words stay whole (nowrap); each letter blurs in on its own delay.
  let n = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {Array.from(w).map((ch, ci) => (
            <span key={ci} className="film-l inline-block" style={{ transitionDelay: `${(n++) * 22}ms` }}>{ch}</span>
          ))}
          {" "}
        </span>
      ))}
    </span>
  );
}

export default function ScrollFilm() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [chapter, setChapter] = useState(-1);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = section.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const isReduced = reduced;

    let key: SetKey = window.innerWidth / window.innerHeight < 0.8 ? "m" : "d";
    let imgs: (HTMLImageElement | null)[] = [];
    let alive = true;
    let drawn = -1;

    const load = (k: SetKey) => {
      const { n } = SETS[k];
      imgs = new Array(n).fill(null);
      const want = isReduced ? [Math.floor(n * 0.4)] : [0, ...Array.from({ length: n - 1 }, (_, i) => i + 1)];
      // Frame 0 first (it's the poster), then the rest in order.
      let q = 0;
      const next = () => {
        if (!alive || q >= want.length || key !== k) return;
        const i = want[q++];
        const im = new Image();
        im.decoding = "async";
        im.onload = () => { if (key === k) { imgs[i] = im; if (drawn === -1 || isReduced) { drawn = -2; } } next(); };
        im.onerror = next;
        im.src = frameUrl(k, i);
      };
      for (let c = 0; c < 4; c++) next();
    };

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      drawn = -2;
    };

    const nearest = (i: number) => {
      for (let d = 0; d < imgs.length; d++) {
        if (imgs[i - d]) return imgs[i - d];
        if (imgs[i + d]) return imgs[i + d];
      }
      return null;
    };

    const draw = (i: number) => {
      const im = nearest(i);
      if (!im) return;
      const W = cv.width, H = cv.height;
      const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    };

    size();
    load(key);
    const onResize = () => {
      const k: SetKey = window.innerWidth / window.innerHeight < 0.8 ? "m" : "d";
      size();
      if (k !== key) { key = k; load(k); }
    };
    window.addEventListener("resize", onResize);

    let shown = 0, raf = 0, visible = false, lastCh = -1;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const target = clamp(-r.top / (r.height - window.innerHeight));
      shown += (target - shown) * (isReduced ? 1 : 0.12);
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const n = SETS[key].n;
      const i = isReduced ? Math.floor(n * 0.4) : Math.round(shown * (n - 1));
      if (i !== drawn) { draw(i); if (nearest(i)) drawn = i; }
      if (bar.current) bar.current.style.transform = `scaleY(${shown})`;
      if (tc.current) { const f = Math.round(shown * (n - 1)); tc.current.textContent = `00:00:${String(Math.floor(f / 15)).padStart(2, "0")}:${String(f % 15).padStart(2, "0")}`; }
      const ch = CHAPTERS.findIndex((c) => shown >= c.from && shown < c.to);
      if (ch !== lastCh) { lastCh = ch; setChapter(ch); }
      claimDarkNav("film", r.top <= 40 && r.bottom >= 80);
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
      if (!visible) claimDarkNav("film", false);
    });
    io.observe(el);

    return () => {
      alive = false;
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      claimDarkNav("film", false);
    };
  }, [reduced]);

  if (reduced) {
    // Plain version: one still and the three chapters as normal text.
    return (
      <section ref={section} id="film" data-drone="The film" className="relative bg-ink text-white" aria-label="From the field to last orders">
        <canvas ref={canvas} className="block w-full h-[70svh]" aria-hidden="true" />
        <div ref={bar} hidden /><span ref={tc} hidden />
        <div className="px-5 sm:px-8 lg:px-14 py-[10vh] grid gap-10 md:grid-cols-3">
          {CHAPTERS.map((c) => (
            <div key={c.tag}><p className="mono-tag text-white/55">{c.tag}</p><h3 className="font-display text-[34px] leading-tight mt-2">{c.title}</h3><p className="text-white/75 mt-2">{c.body}</p></div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={section} id="film" data-drone="The film" className="relative bg-ink" style={{ height: "520vh" }} aria-label="From the field to last orders">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-white">
        <canvas ref={canvas} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none film-grain" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, transparent 22%, transparent 48%, rgba(0,0,0,.72) 100%)" }} aria-hidden="true" />

        {/* HUD: corner marks, record light, live timecode, progress on the right edge */}
        <div className="absolute inset-4 sm:inset-8 pointer-events-none" aria-hidden="true">
          {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
            <i key={c} className={`absolute w-6 h-6 border-white/60 ${c}`} />
          ))}
          <div className="absolute top-[64px] sm:top-[72px] left-3 flex items-center gap-2 font-mono text-[11px] tracking-[.18em] text-white/80">
            <span className="w-2 h-2 rounded-full bg-[#ff3b30] film-rec" />REC <span ref={tc} className="ml-2 text-white/60">00:00:00:00</span>
          </div>
          <div className="hidden sm:block absolute top-[64px] sm:top-[72px] right-3 font-mono text-[11px] tracking-[.18em] text-white/60">WDG · SHOT ON LOCATION</div>
          <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-white/20"><div ref={bar} className="absolute inset-0 bg-gold origin-top" style={{ transform: "scaleY(0)" }} /></div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 px-5 sm:px-10 lg:px-14 pb-[9vh] sm:pb-[10vh]">
          {CHAPTERS.map((c, i) => (
            <div key={c.tag} className={`film-ch ${chapter === i ? "on" : ""} absolute left-5 right-5 sm:left-10 lg:left-14 bottom-[9vh] sm:bottom-[10vh] max-w-[760px]`} aria-hidden={chapter !== i}>
              <p className="mono-tag text-gold mb-3">{c.tag}</p>
              <h2 className="font-display text-[clamp(38px,6.2vw,104px)] leading-[.95]" aria-label={c.title}><Letters text={c.title} /></h2>
              <p className="film-body text-white/80 text-[16px] sm:text-[19px] mt-4 max-w-[46ch]">{c.body}</p>
              {i === CHAPTERS.length - 1 && (
                <a href="/get-a-quote" className={`film-body pill gold mt-6 inline-flex ${chapter === i ? "pointer-events-auto" : "pointer-events-none"}`} tabIndex={chapter === i ? 0 : -1}>Get my price</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
