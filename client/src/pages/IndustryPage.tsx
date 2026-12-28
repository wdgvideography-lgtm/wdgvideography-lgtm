/**
 * Website page for one kind of business (restaurants and pubs, transport and trades, holiday lets).
 * Opens with the owner's problem in their words, shows the fix, then the real site we built as proof.
 * Words live in data/industryPages.ts; prices come from the website-design service so they can't drift.
 */
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ErrorBoundary from "@/components/ErrorBoundary";
import NotFound from "@/pages/NotFound";
import { industryPages, type IndustryPageData } from "@/data/industryPages";
import { servicePages } from "@/data/servicePages";
import { PageHero, Statement, PriceMenu, FAQ, words } from "@/components/editorial";
import { OneSite, siteByKey } from "@/components/home/Websites";
import CTA from "@/components/home/CTA";
import { useReveal } from "@/hooks/useReveal";
import { whatsappLink } from "@/const";
import { pageSchema, BASE_URL } from "@/lib/pageSchema";

const website = servicePages.find((s) => s.slug === "website-design")!;

/** "plain {italic} plain" as a heading. */
const headline = (s: string) => s.split(/(\{[^}]+\})/).map((part, i) => (part.startsWith("{") ? <i key={i}>{part.slice(1, -1)}</i> : part));

function Problems({ title, items }: { title: string; items: IndustryPageData["problems"] }) {
  const ref = useReveal<HTMLElement>(0.05);
  return (
    <section ref={ref} className="bg-paper text-ink px-5 sm:px-8 lg:px-14 pt-[14vh] pb-[12vh]">
      <h2 className="cond rv text-[clamp(56px,9vw,150px)] leading-[.9] uppercase mb-10">{title}</h2>
      <ol className="grid gap-px bg-ink/15 sm:grid-cols-2 border border-ink/15">
        {items.map((p, i) => (
          <li key={p.problem} className="rv bg-paper flex flex-col justify-between gap-8 p-6 sm:p-9 lg:min-h-[280px]" style={{ transitionDelay: `${i * 70}ms` }}>
            <h3 className="cond text-[clamp(34px,3.4vw,58px)] leading-[1.02] uppercase max-w-[16ch]">{p.problem}</h3>
            <p className="text-[17px] leading-relaxed text-ink/80 max-w-[46ch] pt-5 border-t border-ink/20">{p.fix}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function IndustryPage({ slug }: { slug: string }) {
  const page = industryPages.find((p) => p.slug === slug);
  if (!page) return <NotFound />;
  const site = siteByKey(page.site);
  const chat = whatsappLink(page.whatsapp);

  const jsonLd = pageSchema({
    slug: page.slug, name: page.h1, serviceType: "Website design", description: page.seoDescription, image: page.image,
    areaServed: ["Cheltenham", "Tewkesbury", "Gloucester", "Cirencester", "Gloucestershire", "Cotswolds"],
    packages: website.packages, faqs: page.faqs, parent: { name: website.eyebrow, slug: website.slug },
  });

  return (
    <div className="relative min-h-screen bg-background" style={{ overflowX: "clip" }}>
      <SEO title={page.seoTitle} description={page.seoDescription} keywords={page.keywords} canonicalUrl={`${BASE_URL}/${page.slug}`} ogImage={`${BASE_URL}${page.image}`} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <ErrorBoundary silent><Navbar /></ErrorBoundary>

      <main>
        <PageHero
          eyebrow={page.eyebrow}
          crumbs={[{ label: "Home", href: "/" }, { label: website.eyebrow, href: `/${website.slug}` }, { label: page.eyebrow }]}
          title={headline(page.headline)}
          lead={page.intro}
          video={page.video} poster={page.poster} image={page.video ? undefined : page.image} imageAlt={page.imageAlt}
          from={website.priceFrom}
          primary={{ label: "Get my guide price", href: "/get-a-quote#website" }}
          ringMe
          secondary={{ label: "WhatsApp Will", href: chat }}
        />
        <p className="sr-only">{page.h1}</p>

        <ErrorBoundary silent><Problems title={page.problemsTitle} items={page.problems} /></ErrorBoundary>
        <ErrorBoundary silent><Statement eyebrow={site ? `A real one: ${site.name}` : "A real one"} words={words(page.statement)} /></ErrorBoundary>
        <ErrorBoundary silent><OneSite siteKey={page.site} title={<>Have a look at it <i>live</i>.</>} /></ErrorBoundary>

        <ErrorBoundary silent>
          <PriceMenu id="prices" title={<>What it <i>costs</i>.</>} intro="Fixed in writing before we start, so you know what you're paying."
            rows={website.packages.map((p) => ({ ...p, href: `/contact?service=${website.serviceId}` }))} />
        </ErrorBoundary>

        <ErrorBoundary silent><FAQ items={page.faqs} /></ErrorBoundary>

        <section className="px-5 sm:px-8 lg:px-14 pb-[10vh]">
          <div className="hairline pt-8 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <span className="eyebrow">Not quite you?</span>
            {industryPages.filter((p) => p.slug !== page.slug).map((p) => (
              <a key={p.slug} href={`/${p.slug}`} className="font-display text-[clamp(22px,2vw,30px)] hover:text-gold transition-colors">{p.eyebrow}</a>
            ))}
            <a href={`/${website.slug}`} className="font-display text-[clamp(22px,2vw,30px)] hover:text-gold transition-colors">All websites</a>
          </div>
        </section>

        <ErrorBoundary silent><CTA /></ErrorBoundary>
      </main>
      <ErrorBoundary silent><Footer /></ErrorBoundary>
    </div>
  );
}
