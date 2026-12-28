/**
 * BuildFilm — the homepage hero. A film played frame by frame as you scroll (high street at dawn → from the air →
 * up close → screen to street), with huge condensed headlines over it ("PEOPLE LOOK YOU UP FIRST." → "LET'S FIX THAT.").
 * Frames are drawn on a canvas (scrubbing a <video> stutters); landscape frames on wide screens, portrait on phones.
 * Reduced motion: the finished frame with the opening headline and the fix, no scrubbing.
 */
import { useEffect, useRef, useState } from "react";
import { clamp, prefersReducedMotion, claimDarkNav } from "@/hooks/useReveal";
import { FILM, frameUrl } from "./buildFilm";
import { whatsappLink } from "@/const";
import { RingMeButton } from "@/components/RingMe";

// The words follow the customer's problem: they get looked up, what's found lets them down, the work goes
// elsewhere, and then the fix. The first and last chapters carry the buttons, so nobody has to scroll to ask.
const CHAPTERS = [
  { from: -1, to: 0.15, n: "01", lines: ["People look", "you up first."], body: "Before they ring, book or turn up. What do they find?", cta: true },
  { from: 0.17, to: 0.44, n: "02", lines: ["An old", "website?"], body: "A few photos off your phone, and a Facebook page nobody's touched for months." },
  { from: 0.48, to: 0.64, n: "03", lines: ["They ring", "someone else."], body: "And you never hear about it." },
  { from: 0.69, to: 2, n: "04", lines: ["Let's", "fix that."], body: "We film your place, take the photos and build the website, so what they find is as good as the job you do.", cta: true },
];
const WHATSAPP = whatsappLink();

function Headline({ lines, label }: { lines: string[]; label: string }) {
  // Each line rises out of its own mask; letters stay inside whole words.
  return (
    <h2 className="cond text-[clamp(44px,min(13.5vw,19vh),220px)] max-sm:text-[clamp(44px,min(18vw,9.4vh),84px)] leading-[.9] uppercase" aria-label={label}>
      {lines.map((l, i) => (
        <span key={i} className="bf-line block overflow-hidden" aria-hidden="true">
          <span className="block" style={{ transitionDelay: `${i * 90}ms` }}>{l}</span>
        </span>
      ))}
    </h2>
  );
}

function Closing({ dark = true }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-7">
      <RingMeButton />
      <a href="/get-a-quote" className={`pill ghost ${dark ? "!text-white hover:!bg-white hover:!text-foreground" : ""}`}>Get my price</a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`pill ghost max-sm:!hidden ${dark ? "!text-white hover:!bg-white hover:!text-foreground" : ""}`}>WhatsApp Will</a>
      <p className={`w-full text-[13px] mt-1 pr-14 sm:pr-0 ${dark ? "text-white/80" : "text-muted-foreground"}`}>Websites from £800 · Films from £450 · Systems from £1,500</p>
    </div>
  );
}

export default function BuildFilm() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = section.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const pickSet = (): "d" | "m" => (window.innerWidth / window.innerHeight < 0.8 ? "m" : "d");
    const progress = () => {
      const r = el.getBoundingClientRect();
      return reduced ? 1 : clamp(-r.top / (r.height - window.innerHeight));
    };
    let set = pickSet();
    let imgs: (HTMLImageElement | null)[] = [];
    let token = 0;
    let drawn = -1;
    let shown = progress(); // start where the visitor already is (mid-page loads)
    let raf = 0, visible = false, lastCh = -1, idleId = 0;
    let pendingStart: (() => void) | null = null;
    const count = () => FILM[set];
    const kick = () => { if (!raf && (visible || reduced)) raf = requestAnimationFrame(tick); };

    const load = () => {
      const my = ++token;
      const n = count();
      const fresh: (HTMLImageElement | null)[] = new Array(n).fill(null);
      let swapped = false;
      const here = Math.round(shown * (n - 1));
      // Reduced motion: only the finished frame. Otherwise the frame under the visitor first, then every
      // other frame outwards from it (so scrubbing works early), then the gaps.
      let want: number[];
      if (reduced) want = [n - 1];
      else {
        const order: number[] = [];
        for (let d = 0; d < n; d++) { if (here - d >= 0) order.push(here - d); if (d && here + d < n) order.push(here + d); }
        want = [...order.filter((i) => i % 2 === here % 2), ...order.filter((i) => i % 2 !== here % 2)];
      }
      let q = 0;
      const next = () => {
        if (my !== token || q >= want.length) return;
        const i = want[q++];
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          if (my !== token) return;
          fresh[i] = im;
          // Keep showing the old frame set (e.g. before a rotation) until the new one has a frame, so nothing goes blank.
          if (!swapped) { swapped = true; imgs = fresh; }
          drawn = -2;
          kick();
          next();
        };
        im.onerror = next;
        im.src = frameUrl(set, i);
      };
      next(); // the frame under the visitor straight away
      const rest = () => { if (my === token) for (let c = 0; c < 3; c++) next(); };
      // The rest wait until the page has loaded and the browser is idle.
      const start = () => {
        const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
        if (ric) idleId = ric(rest, { timeout: 1500 }); else window.setTimeout(rest, 200);
      };
      if (pendingStart) window.removeEventListener("load", pendingStart);
      if (document.readyState === "complete") start(); else { pendingStart = start; window.addEventListener("load", start, { once: true }); }
    };

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; drawn = -2; }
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
      if (!im) return false;
      const W = cv.width, H = cv.height;
      const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
      return true;
    };

    function tick() {
      raf = 0;
      const target = progress();
      shown += (target - shown) * (reduced ? 1 : 0.12);
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const n = imgs.length || count();
      const i = Math.round(shown * (n - 1));
      if (i !== drawn && draw(i)) drawn = i;
      if (bar.current) bar.current.style.transform = `scaleY(${shown})`;
      const ch = CHAPTERS.findIndex((c) => shown >= c.from && shown < c.to);
      if (ch !== -1 && ch !== lastCh) { lastCh = ch; setChapter(ch); }
      const r = el!.getBoundingClientRect();
      claimDarkNav("build", r.top <= 40 && r.bottom >= 80);
      // Keep animating only while easing towards the scroll position or waiting for a frame.
      if (visible && (shown !== target || drawn !== i)) raf = requestAnimationFrame(tick);
    }

    size();
    load();
    const onResize = () => {
      size();
      const s2 = pickSet();
      if (s2 !== set) { set = s2; load(); }
      kick();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", kick, { passive: true });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick(); else claimDarkNav("build", false);
    });
    io.observe(el);

    return () => {
      token++;
      io.disconnect();
      cancelAnimationFrame(raf);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idleId && cic) cic(idleId);
      if (pendingStart) window.removeEventListener("load", pendingStart);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", kick);
      claimDarkNav("build", false);
    };
  }, [reduced]);

  const h1 = <h1 className="sr-only">WDG Videography, Cheltenham: business systems, video, photography, social media and websites</h1>;

  if (reduced) {
    return (
      <section ref={section} id="home" className="relative h-[100svh] bg-ink text-white overflow-hidden" aria-label="Introduction">
        {h1}
        <canvas ref={canvas} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" aria-hidden="true" />
        <div ref={bar} hidden />
        <div className="absolute inset-x-0 bottom-0 px-5 sm:px-10 lg:px-14 pb-[9vh]">
          <p className="mono-tag text-gold mb-3">WDG VIDEOGRAPHY · CHELTENHAM</p>
          <Headline lines={CHAPTERS[0].lines} label={CHAPTERS[0].lines.join(" ")} />
          <p className="text-white/85 text-[16px] sm:text-[19px] mt-4 max-w-[44ch]">{CHAPTERS[0].body} {CHAPTERS[3].body}</p>
          <Closing />
        </div>
        <p className="absolute left-5 right-5 sm:left-auto sm:right-10 bottom-3 font-mono text-[9px] tracking-[.02em] sm:text-[10px] sm:tracking-[.12em] text-white/55">{FILM.credit}</p>
      </section>
    );
  }

  return (
    <section ref={section} id="home" className="relative bg-ink" style={{ height: "480vh" }} aria-label="Introduction">
      {h1}
      <div className="sticky top-0 h-[100svh] overflow-hidden text-white">
        <canvas ref={canvas} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none film-grain" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45) 0%, transparent 24%, transparent 42%, rgba(0,0,0,.78) 100%)" }} aria-hidden="true" />

        <div className="absolute top-[78px] sm:top-[92px] left-5 sm:left-10 lg:left-14 right-5 sm:right-10 lg:right-14 flex [@media(max-height:480px)]:hidden justify-between font-mono text-[11px] tracking-[.18em] text-white/80 pointer-events-none" aria-hidden="true">
          <span>WDG VIDEOGRAPHY · CHELTENHAM</span>
          <span className="hidden sm:inline">SYSTEMS · FILM · WEBSITES</span>
        </div>

        <div className="absolute right-3 sm:right-6 top-1/4 bottom-1/4 w-px bg-white/25" aria-hidden="true">
          <div ref={bar} className="absolute inset-0 bg-gold origin-top" style={{ transform: "scaleY(0)" }} />
        </div>

        {CHAPTERS.map((c, i) => (
          <div key={c.n} className={`bf-ch ${chapter === i ? "on" : ""} absolute left-5 right-8 sm:left-10 lg:left-14 bottom-[11vh] sm:bottom-[9vh]`} aria-hidden={chapter !== i}>
            <p className="font-mono text-[12px] tracking-[.2em] text-gold mb-3 [@media(max-height:480px)]:hidden">{c.n} / 04</p>
            <Headline lines={c.lines} label={c.lines.join(" ")} />
            {c.body && <p className="bf-body text-white/85 text-[16px] sm:text-[19px] mt-4 max-w-[44ch]">{c.body}</p>}
            {c.cta && <div className={`bf-body ${chapter === i ? "pointer-events-auto" : "pointer-events-none"}`} inert={chapter !== i}><Closing /></div>}
          </div>
        ))}

        <div className={`absolute left-1/2 -translate-x-1/2 bottom-3 font-mono text-[10px] tracking-[.3em] text-white/60 [@media(max-height:480px)]:hidden transition-opacity duration-500 ${chapter === 0 ? "opacity-100" : "opacity-0"}`} aria-hidden="true">SCROLL TO PLAY</div>

        <p className={`${chapter === 0 ? "bottom-9" : "bottom-3"} sm:bottom-3 absolute left-5 right-5 sm:left-auto sm:right-10 font-mono text-[9px] tracking-[.02em] sm:text-[10px] sm:tracking-[.12em] text-white/55 pointer-events-none`}>{FILM.credit}</p>

      </div>
    </section>
  );
}
