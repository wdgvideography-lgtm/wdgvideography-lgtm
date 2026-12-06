/**
 * The sections that follow the BuildFilm hero, in the same poster style:
 * PickAJob (cream, the four jobs, dearest first), ProofBand (ink, true numbers counting up),
 * EmptyOpen (before/after of the hero film, drag to build), FirstLook (the free first look offer).
 */
import { useEffect, useRef, useState } from "react";
import { clamp, prefersReducedMotion, useReveal } from "@/hooks/useReveal";
import { FILMS, useFilm } from "./buildFilm";

const JOBS = [
  { n: "01", title: "System", price: "priced on your brief", text: "Bookings, staff, stock and records in one app built around how you work.", href: "/app-development" },
  { n: "02", title: "Website", price: "from £800", text: "Fast, search-ready, filled with our own photos and film.", href: "/website-design" },
  { n: "03", title: "Film", price: "from £450", text: "Brand films and reels, shot and graded properly.", href: "/video-production" },
  { n: "04", title: "Photos", price: "from £15 an image", text: "Product and social photos, studio-lit and edited.", href: "/product-photography" },
];

export function PickAJob() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="services" data-drone="Pick a job" className="bg-paper text-ink px-5 sm:px-10 lg:px-14 pt-[14vh] pb-[12vh]">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <h2 className="cond rv text-[clamp(64px,12vw,200px)] leading-[.9] uppercase">Pick a job.</h2>
        <p className="rv max-w-[34ch] text-[17px] text-muted-foreground">Or pick all four. One studio does the lot, so your film, photos, website and system all look like they belong together.</p>
      </div>
      <ol className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4 border border-ink/15">
        {JOBS.map((j, i) => (
          <li key={j.n} className="rv bg-paper" style={{ transitionDelay: `${i * 70}ms` }}>
            <a href={j.href} className="pick group flex h-full flex-col justify-between gap-10 p-6 sm:p-7 min-h-[200px] sm:min-h-[260px]">
              <span className="flex justify-between font-mono text-[12px] tracking-[.18em] text-muted-foreground"><span>{j.n}</span><span aria-hidden="true">→</span></span>
              <span>
                <span className="cond block text-[clamp(52px,5.4vw,84px)] leading-[.9] uppercase">{j.title}</span>
                <span className="block font-mono text-[13px] tracking-[.06em] mt-2">{j.price}</span>
                <span className="block text-[15px] text-muted-foreground mt-3 max-w-[30ch]">{j.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Numbers here must stay true: prices from the price list, and the three live client sites named on the Websites section. */
const STATS = [
  { to: 800, pre: "£", label: "Websites from" },
  { to: 450, pre: "£", label: "Brand films from" },
  { to: 3, pre: "", label: "Client sites live: The Longhorn, AMC Transport, VC Estate Planning" },
  { to: 1, pre: "", label: "Studio, and one invoice, for the lot" },
];

function Count({ to, pre }: { to: number; pre: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const fmt = new Intl.NumberFormat("en-GB");
  useEffect(() => {
    const s = el.current;
    if (!s) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) { s.textContent = pre + fmt.format(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = clamp((t - t0) / 1200);
        s.textContent = pre + fmt.format(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(s);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, pre]);
  return <><span ref={el} aria-hidden="true">{pre}0</span><span className="sr-only">{pre + fmt.format(to)}</span></>;
}

export function ProofBand() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="about" data-drone="Why one studio" className="bg-ink text-white px-5 sm:px-10 lg:px-14 py-[14vh] grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
      <h2 className="cond rv text-[clamp(48px,7.4vw,124px)] leading-[.9] uppercase">
        You watched it go up.<br /><span className="text-gold">Your customers only see the finish.</span>
      </h2>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
        {STATS.map((s) => (
          <div key={s.label} className="rv border-t border-white/20 pt-4 flex flex-col">
            <dt className="order-2 text-[14px] text-white/70 mt-2 max-w-[24ch]">{s.label}</dt>
            <dd className="order-1 cond text-[clamp(56px,6vw,96px)] leading-none"><Count to={s.to} pre={s.pre} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EmptyOpen() {
  const ref = useReveal<HTMLElement>();
  const film = useFilm();
  const [pos, setPos] = useState(50);
  const base = FILMS[film].path;
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    setPos(Math.round(clamp((e.clientX - b.left) / b.width) * 100));
  };
  return (
    <section ref={ref} data-drone="Empty / open" className="bg-paper text-ink px-5 sm:px-10 lg:px-14 pt-[14vh] pb-[6vh]">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <h2 className="cond rv text-[clamp(64px,12vw,200px)] leading-[.9] uppercase">Empty <span className="text-gold">/</span> open.</h2>
        <p className="rv max-w-[32ch] text-[17px] text-muted-foreground">Drag to build it. That's the job: you bring the place and the idea, we make it look like this.</p>
      </div>
      <div className="rv relative overflow-hidden rounded-[6px] aspect-[4/5] sm:aspect-[16/8] bg-ink select-none touch-pan-y" onPointerDown={drag} onPointerMove={(e) => { if (e.buttons) drag(e); }}>
        <img src={`${base}open.webp`} alt="The finished, lit film set" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1600} height={900} />
        <img src={`${base}empty.webp`} alt="The same space, empty" className="absolute inset-0 w-full h-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} loading="lazy" width={1600} height={900} />
        <span className="absolute left-4 top-4 font-mono text-[11px] tracking-[.18em] text-white/90 bg-black/40 px-2 py-1 rounded" aria-hidden="true">EMPTY</span>
        <span className="absolute right-4 top-4 font-mono text-[11px] tracking-[.18em] text-ink bg-gold px-2 py-1 rounded" aria-hidden="true">OPEN</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Drag to compare the empty space with the finished set" className="peer absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
        <div className="absolute top-0 bottom-0 w-[2px] bg-gold pointer-events-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-12 h-12 rounded-full bg-gold text-ink grid place-items-center font-mono text-[12px]">⇆</span>
        </div>
      </div>
      <p className="mt-3 text-[12px] text-muted-foreground">{film === "ai" ? "Illustration made with AI for this site, not a client job." : "Stock footage edited by WDG, not a client job."}</p>
    </section>
  );
}

export function FirstLook() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="contact" data-drone="First look" className="bg-paper text-ink px-5 sm:px-10 lg:px-14 pt-[8vh] pb-[14vh]">
      <div className="border-t border-ink/15 pt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 className="cond rv text-[clamp(64px,11vw,184px)] leading-[.9] uppercase">Get your first look.</h2>
        <div className="rv">
          <p className="text-[17px] text-muted-foreground max-w-[38ch]">Tell us what your business does. You get a guide price straight away, with no obligation, and Will gets back to you himself.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="/get-a-quote" className="pill gold">Get my guide price</a>
            <a href="tel:+447584065559" className="pill ghost">Call 07584 065559</a>
          </div>
        </div>
      </div>
    </section>
  );
}
