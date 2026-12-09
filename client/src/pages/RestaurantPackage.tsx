/**
 * Restaurant Package — one monthly fee for a restaurant's system (Mise Team),
 * its website and its monthly content. Prices here must match server/routers.ts
 * labels and scripts/prerender-meta.mjs.
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ErrorBoundary from "@/components/ErrorBoundary";
import { PageHero, Statement, PriceMenu, Pillars, FAQ, words } from "@/components/editorial";
import CTA from "@/components/home/CTA";
import { useReveal } from "@/hooks/useReveal";

const BASE = "https://www.wdgvideography.com";

// Real list prices of the parts when bought on their own.
const SEPARATE = [
  { name: "Mise Team Full plan", price: "£279", unit: "a month", note: "Standard price from February 2027: bookings, rota, checks, stock" },
  { name: "Business Growth shoot", price: "£650", unit: "a month", note: "Our Business Growth shoot, booked once a month" },
  { name: "Website build", price: "£800", unit: "one-off", note: "Our starting price for a website" },
];

function Bundle() {
  const ref = useReveal<HTMLElement>(0.05);
  return (
    <section ref={ref} id="what-you-get" className="px-5 sm:px-8 lg:px-14 py-[10vh]" style={{ scrollMarginTop: 80 }}>
      <div className="rv grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-[6vw] items-end mb-12">
        <span className="eyebrow">02 — Three jobs, one bill</span>
        <h2 className="display text-[clamp(38px,5vw,84px)]">Bought separately, it adds <i>up</i>.</h2>
      </div>
      <div className="hairline" />
      {SEPARATE.map((s, i) => (
        <div key={s.name} className="rv grid gap-2 grid-cols-[1fr_auto] md:grid-cols-[56px_1.2fr_1.4fr_auto] md:gap-8 items-baseline py-6 border-b border-border" style={{ transitionDelay: `${i * 60}ms` }}>
          <span className="mono-tag text-muted-foreground hidden md:block">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-.02em]">{s.name}</h3>
          <p className="text-muted-foreground text-[15px] leading-relaxed col-span-2 md:col-span-1 order-3 md:order-none">{s.note}</p>
          <span className="font-display text-[26px] md:text-[34px] leading-none whitespace-nowrap">{s.price} <span className="text-[15px] text-muted-foreground font-sans">{s.unit}</span></span>
        </div>
      ))}
      <div className="rv flex flex-wrap items-baseline justify-between gap-4 pt-8">
        <p className="text-muted-foreground text-[15px]">At standard prices: <span className="line-through">£929 a month plus £800 upfront</span></p>
        <p className="font-display text-[clamp(30px,3.4vw,52px)] leading-none">Restaurant Package: <span className="text-gold">£795 a month</span></p>
      </div>
    </section>
  );
}

export default function RestaurantPackage() {
  const url = `${BASE}/restaurant-package`;
  return (
    <>
      <SEO
        title="Restaurant Package — System, Website & Monthly Content from £495"
        description="One monthly fee for independent restaurants and pubs in Cheltenham and Gloucestershire: Mise Team to run the restaurant, a website, and a monthly shoot with Reels and drone footage. From £495 a month."
        keywords="restaurant marketing Cheltenham, pub social media content Gloucestershire, restaurant website and video package, restaurant reels Cotswolds, restaurant management software UK"
        canonicalUrl={url}
        ogImage={`${BASE}/media/dining.jpg`}
      />
      <div className="relative min-h-screen bg-background" style={{ overflowX: "clip" }}>
        <ErrorBoundary silent><Navbar /></ErrorBoundary>
        <main>
          <PageHero
            eyebrow="The Restaurant Package"
            title={<>Run it, show it, <i>fill it</i>.</>}
            lead="The system to run your restaurant, a website that takes bookings, and a fresh month of Reels and drone footage, for one monthly fee. Built by someone who runs a bar and grill every week."
            video="/media/longhorn-grill.mp4" poster="/media/longhorn-grill.jpg" imageAlt="Steaks on the grill at a Cheltenham bar and grill"
            from="£495/month"
            primary={{ label: "See the packages", href: "#prices" }}
            secondary={{ label: "What's included", href: "#what-you-get" }}
          />
          <ErrorBoundary silent>
            <Statement eyebrow="01 — Why one package" words={words("Most restaurants pay a booking system, a web designer and a content person, and none of them talk to each other. This is {one setup that does all three}, done for you by someone who runs a restaurant.")} />
          </ErrorBoundary>
          <ErrorBoundary silent><Bundle /></ErrorBoundary>
          <ErrorBoundary silent>
            <PriceMenu id="prices" title={<>Pick your <i>package</i>.</>}
              intro="Prices are what you pay. No VAT is added."
              cta="Enquire"
              rows={[
                { name: "Content", price: "£495/mo", href: "/contact?service=restaurant-content", features: ["Monthly shoot day", "10 Reels a month", "Drone stills and clips", "Edited for Instagram, TikTok and Facebook"] },
                { name: "Restaurant Package", price: "£795/mo", href: "/contact?service=restaurant-package", note: "RECOMMENDED", features: ["Mise Team Full plan", "Website, with the £800 build free on a 12-month term", "Monthly shoot day", "12 Reels a month", "Drone stills and clips"] },
                { name: "Group", price: "Quoted", href: "/contact?service=restaurant-group", features: ["The Restaurant Package at every site", "Mise multi-site discounts: 10% from 3 sites, 15% from 6", "One shoot plan across the group"] },
              ]} />
          </ErrorBoundary>
          <ErrorBoundary silent>
            <Pillars eyebrow="03 — Why it works" title={<>Made by someone who <i>runs one</i>.</>} items={[
              { title: "Made by a working GM", text: "Designed by someone who runs a bar and grill every week, so it fits how a restaurant actually works." },
              { title: "Content that's actually yours", text: "Your food, your room, your building from the air. No stock footage." },
              { title: "One number to call", text: "Bookings, the website and next month's Reels all sorted through the same number." },
            ]} />
          </ErrorBoundary>
          <ErrorBoundary silent>
            <FAQ items={[
              { q: "Is there a contract?", a: "Choose a 12-month term and the £800 website build is included. Or go month to month and pay for the website upfront." },
              { q: "What is Mise Team?", a: "Restaurant management software made by Will, who runs WDG: bookings, rotas, daily checks, stock and more. It's included in the Restaurant Package; see miseteam.com for everything it does." },
              { q: "Which areas do you cover?", a: "Cheltenham, Gloucester, Tewkesbury, Winchcombe and the Cotswolds. Further afield, just ask." },
              { q: "Do you charge VAT?", a: "No. The price shown is the price you pay." },
              { q: "Can I keep my current website or booking system?", a: "Yes. Take the Content package, or tell us what you use and we'll work around it." },
            ]} />
          </ErrorBoundary>
          <ErrorBoundary silent><CTA /></ErrorBoundary>
        </main>
        <ErrorBoundary silent><Footer /></ErrorBoundary>
      </div>
    </>
  );
}
