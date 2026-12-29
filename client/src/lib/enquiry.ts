// Sends a website enquiry to WDG Business Management (Enquiries) and to the
// existing Base44 handler that emails Will. Succeeds if either one accepts it,
// so the form keeps working if one of them is down.
const BM_ENDPOINT = "https://gprzuzgjesnmkaxsrnio.supabase.co/functions/v1/website-enquiry";
const EMAIL_ENDPOINT = "https://assistant-36b1ac32.base44.app/functions/wdgSiteEnquiry";

export type EnquiryPayload = {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  source: string;
  honeypot: string;
};

async function post(url: string, body: unknown): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true, // carries on if they leave the page
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data?.success === true ? { ok: true } : { ok: false, error: data?.error };
  } catch {
    return { ok: false };
  }
}

/** The page they were on, plus the advert or tagged link that brought them (utm tags only, nothing else from the address). */
function pageAndTags(): string {
  if (typeof window === "undefined") return "";
  const q = new URLSearchParams(window.location.search);
  const tags = ["utm_source", "utm_campaign"].filter((k) => q.get(k)).map((k) => `${k}=${q.get(k)!.slice(0, 60)}`);
  return window.location.pathname + (tags.length ? `?${tags.join("&")}` : "");
}

// The server keeps the same list (website-enquiry in WDG Business Management).
export const CALL_TIMES = { any: "Any time", morning: "Morning", afternoon: "Afternoon", evening: "Evening" } as const;
export type CallTime = keyof typeof CALL_TIMES;

// The email handler won't take a message without an email address, so when someone only leaves
// a number it gets Will's own: the alert still reaches him and the number is in the message.
const OWN_EMAIL = "will@wdgvideography.com";

/** "Ring me back": a name and a number, no email address. */
export async function sendCallBack(p: { name: string; phone: string; business: string; callTime: CallTime; honeypot: string }): Promise<{ success: boolean; error?: string }> {
  const page = pageAndTags();
  const message = [`RING BACK: ${p.name} on ${p.phone}`, `Best time: ${CALL_TIMES[p.callTime]}`, p.business && `Business: ${p.business}`, "They left no email address."].filter(Boolean).join("\n");
  return either(
    post(BM_ENDPOINT, { ...p, source: "call-back", page }),
    post(EMAIL_ENDPOINT, { firstName: p.name, lastName: "", email: OWN_EMAIL, phone: p.phone, service: "consultation", message, source: "call-back", honeypot: p.honeypot }),
  );
}

export async function sendEnquiry(p: EnquiryPayload): Promise<{ success: boolean; error?: string }> {
  const page = pageAndTags();
  const forEmail = p.email ? p : { ...p, email: OWN_EMAIL, message: `${p.message}\n\nThey left no email address. Ring ${p.phone}.` };
  return either(post(BM_ENDPOINT, { ...p, page }), post(EMAIL_ENDPOINT, forEmail));
}

/** Done as soon as one has it; the slower one carries on behind. */
async function either(a: ReturnType<typeof post>, b: ReturnType<typeof post>): Promise<{ success: boolean; error?: string }> {
  const first = await Promise.race([a, b]);
  if (first.ok) return { success: true };
  const [bm, email] = await Promise.all([a, b]);
  if (bm.ok || email.ok) return { success: true };
  return { success: false, error: bm.error || email.error || "Something went wrong. Please try again, or call 07584 065559." };
}
