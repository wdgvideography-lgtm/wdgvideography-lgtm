/**
 * "Ring me back": the quickest way to get in touch. A name, a number and a good time, no email needed.
 * <RingMe /> sits once in App.tsx and holds the pop-up; <RingMeButton /> opens it from anywhere.
 */
import { useEffect, useRef, useState } from "react";
import { sendCallBack, CALL_TIMES, type CallTime } from "@/lib/enquiry";

const OPEN = "wdg:ring-me";
const openRingMe = () => window.dispatchEvent(new Event(OPEN));

export function RingMeButton({ className = "pill gold", children = "Ring me back" }: { className?: string; children?: React.ReactNode }) {
  return <button type="button" onClick={openRingMe} className={className} aria-haspopup="dialog">{children}</button>;
}

function RingMeForm({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [time, setTime] = useState<CallTime>("any");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);

  // Once they put a mistake right, the message goes.
  useEffect(() => { setError(""); }, [name, phone]);
  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (!name.trim()) return setError("Please add your name.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Please check your phone number.");
    setError("");
    setState("sending");
    const r = await sendCallBack({ name: name.trim(), phone: phone.trim(), business: business.trim(), callTime: time, honeypot });
    if (!r.success) { setState("idle"); setError(r.error || "That didn't send. Please call 07584 065559."); return; }
    setState("sent");
  };

  if (state === "sent") {
    return (
      <div className="pr-10">
        <h2 id="ring-me-title" ref={thanks} tabIndex={-1} className="display text-[clamp(32px,4.4vw,52px)] outline-none">Got it, {name.trim().split(/\s+/)[0]}.</h2>
        <p className="text-muted-foreground mt-4 max-w-sm">Will rings you himself on {phone.trim()}{time === "any" ? "" : `, in the ${CALL_TIMES[time].toLowerCase()}`}. The call comes from 07584 065559, so you'll know it's him.</p>
        <button type="button" onClick={onDone} className="pill mt-7">Back to the site</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <h2 id="ring-me-title" className="display text-[clamp(32px,4.4vw,52px)] pr-12">Rather just <i>talk</i>?</h2>
        <p className="text-muted-foreground mt-3 max-w-[42ch]">Leave your number and Will rings you himself. Tell him what's not working and he'll tell you straight what he'd do and what it costs.</p>
      </div>
      <input type="text" name="company_website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block"><span className="mono-tag text-muted-foreground">YOUR NAME</span>
          <input className="field" name="name" autoComplete="name" autoFocus value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label className="block"><span className="mono-tag text-muted-foreground">YOUR NUMBER</span>
          <input className="field" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
      </div>
      <label className="block"><span className="mono-tag text-muted-foreground">YOUR BUSINESS (OPTIONAL)</span>
        <input className="field" name="business" autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} /></label>
      <fieldset>
        <legend className="mono-tag text-muted-foreground mb-3">BEST TIME</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CALL_TIMES) as CallTime[]).map((k) => (
            <label key={k} className="cursor-pointer">
              <input type="radio" name="callTime" value={k} checked={time === k} onChange={() => setTime(k)} className="peer sr-only" />
              <span className="inline-flex items-center min-h-11 px-4 rounded-full border border-border text-[15px] transition-colors peer-checked:bg-foreground peer-checked:text-background peer-checked:border-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">{CALL_TIMES[k]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
      <div>
        <button type="submit" disabled={state === "sending"} className="pill gold justify-center w-full sm:w-auto !py-4 !px-7 disabled:opacity-60 disabled:cursor-wait">{state === "sending" ? "Sending…" : "Ring me back"}</button>
        <p className="text-[13px] text-muted-foreground mt-3">Free, and no obligation. Your number is only used to ring you about this. <a href="/privacy" className="underline">Privacy policy</a></p>
      </div>
    </form>
  );
}

export default function RingMe() {
  const ref = useRef<HTMLDialogElement>(null);
  const [round, setRound] = useState(0); // a fresh form each time it opens
  useEffect(() => {
    const open = () => { const d = ref.current; if (!d || d.open) return; if (!d.showModal) { window.location.href = "tel:+447584065559"; return; } setRound((n) => n + 1); d.showModal(); };
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, []);
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} aria-labelledby="ring-me-title" className="ring-me">
      <div className="relative p-6 sm:p-9">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 w-11 h-11 grid place-items-center rounded-full text-2xl leading-none hover:bg-border/60 transition-colors">×</button>
        <RingMeForm key={round} onDone={close} />
      </div>
    </dialog>
  );
}
