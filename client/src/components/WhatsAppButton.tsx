import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { whatsappLink } from "@/const";

// Floating "WhatsApp Will" button, on every page. It slides away while the
// footer is on screen so it never covers the contact details there.
export default function WhatsAppButton() {
  const [location] = useLocation();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
    if (typeof IntersectionObserver === "undefined") return;
    let io: IntersectionObserver | null = null;
    // The footer renders with the page, so look for it after this paint.
    const t = window.setTimeout(() => {
      const footer = document.querySelector("footer");
      if (!footer) return;
      io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.05 });
      io.observe(footer);
    }, 0);
    return () => {
      window.clearTimeout(t);
      io?.disconnect();
    };
  }, [location]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Will on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`wa-fab${hidden ? " is-hidden" : ""}`}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
      </svg>
      <span className="wa-label">WhatsApp Will</span>
    </a>
  );
}
