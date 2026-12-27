// Post-build: write route-specific static HTML so crawlers, AI assistants and link previews
// get the right <title>, description, canonical and OG tags — and the page's actual words —
// without running JavaScript. The words written into #root are the same content the page shows;
// React replaces them as soon as the app starts, so visitors never see two versions.
// Run with tsx (see package.json) so the shared service data can be imported directly.
import fs from "node:fs";
import path from "node:path";
import { servicePages } from "../client/src/data/servicePages.ts";
import { industryPages } from "../client/src/data/industryPages.ts";

const out = path.resolve("dist/public");
const base = fs.readFileSync(path.join(out, "index.html"), "utf8");
const SITE = "https://www.wdgvideography.com";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const CONTACT = `<section><h2>Contact WDG Videography</h2><p>Based in Cheltenham, Gloucestershire, working with businesses across England. Run by Will Davey.</p>
<ul><li>Phone: <a href="tel:+447584065559">+44 7584 065559</a></li><li>Email: <a href="mailto:will@wdgvideography.com">will@wdgvideography.com</a></li><li><a href="${SITE}/contact">Book a free consultation</a></li></ul></section>`;

const from = (v) => (/^£/.test(v) ? ` — from ${esc(v)}` : "");
const NAV = `<nav aria-label="Services"><ul>${servicePages.map((p) => `<li><a href="${SITE}/${p.slug}">${esc(p.eyebrow)}${from(p.priceFrom)}</a></li>`).join("")}<li><a href="${SITE}/app-development">Custom app development — from £1,500</a></li>${industryPages.map((p) => `<li><a href="${SITE}/${p.slug}">Websites for ${esc(p.eyebrow)}</a></li>`).join("")}<li><a href="${SITE}/portfolio">Portfolio</a></li></ul></nav>`;

const RELATED = `<section><h2>Also from WDG</h2><ul>
<li><a href="https://wdg-agriculture.co.uk">WDG Agriculture</a> — drone surveys for farms, construction and inspection in Gloucestershire</li>
<li><a href="https://www.miseteam.com">Mise Team</a> — restaurant management software built by WDG</li>
<li><a href="https://wdg-farm-dash.com">WDG Farm Dash</a> — farm management app from WDG Agriculture</li></ul></section>`;

const SUMMARY = `<h1>Business systems, video, photography and websites in Cheltenham</h1>
<p>People look you up before they ring. If all they find is an old website and a few photos off your phone, they ring someone else and you never hear about it. We film your place, take the photos and build the website, so what they find is as good as the job you do.</p>
<p>Everything your business needs: custom systems to run it, video and photography for your social media and website, and the website itself. No juggling a developer, a photographer, a videographer and a web designer. WDG Videography works with businesses in Cheltenham, Gloucestershire and across England.</p>
<h2>What WDG does</h2>${servicePages.map((p) => `<h3><a href="${SITE}/${p.slug}">${esc(p.eyebrow)}${from(p.priceFrom)}</a></h3><p>${esc(p.intro)}</p>`).join("")}${NAV}`;

const wrap = (inner) => `<div id="root"><main>${inner}${CONTACT}${RELATED}</main></div>`;

function servicePage(p) {
  const pk = p.packages.map((k) => `<li><strong>${esc(k.name)} — ${esc(k.price)}</strong><ul>${k.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></li>`).join("");
  const bn = p.benefits.map((b) => `<li><strong>${esc(b.title)}</strong>: ${esc(b.text)}</li>`).join("");
  const fq = p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return wrap(`<h1>${esc(p.h1)}</h1><p>${esc(p.intro)}</p><h2>Packages${from(p.priceFrom).replace(' — ', ' (').replace(/$/, from(p.priceFrom) ? ')' : '')}</h2><ul>${pk}</ul><h2>Why WDG</h2><ul>${bn}</ul><h2>Questions</h2>${fq}${NAV}`);
}

// One kind of business: their problems and the fix, then the same website prices as /website-design.
function industryPage(p) {
  const web = servicePages.find((s) => s.slug === "website-design");
  const pk = web.packages.map((k) => `<li><strong>${esc(k.name)} — ${esc(k.price)}</strong>: ${esc(k.features.join(", "))}</li>`).join("");
  const plain = (s) => esc(s.replace(/[{}]/g, ""));
  return wrap(`<h1>${esc(p.h1)}</h1><p>${plain(p.headline)}</p><p>${esc(p.intro)}</p><h2>${esc(p.problemsTitle)}</h2>${p.problems.map((x) => `<h3>${esc(x.problem)}</h3><p>${esc(x.fix)}</p>`).join("")}
<h2>A real example</h2><p>${plain(p.statement)}</p><h2>What it costs</h2><ul>${pk}</ul><h2>Questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}${NAV}`);
}

const faqLd = (p) => `<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}).replace(/</g, "\\u003c")}</script>`;

const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

// The words below are the ones each page shows (client/src/pages/*.tsx); keep them in step.
const routes = {
  portfolio: {
    title: "Video Portfolio: Films, Reels & Websites | WDG Videography",
    desc: "Watch brand films, social reels and venue videos by WDG Videography, plus the live websites and apps we've built for businesses across Gloucestershire.",
    body: wrap(`<h1>WDG Videography portfolio</h1><p>Films, reels, live websites and apps made by WDG for businesses across Gloucestershire.</p>
<h2>Films and reels</h2><h3>Farm and land</h3>${list(["Harvest at sunset — farm film", "Bringing it in — farm film", "Pasture from above — drone film", "The herd — farm film", "Header, close — harvest reel", "Dairy — farm reel"])}
<h3>Food and drink</h3>${list(["Butchery film for Teddington's", "Charcuterie for Teddington's", "Behind the counter at Teddington's"])}
<h3>Venues</h3>${list(["The Longhorn — restaurant film", "Bar & grill at The Longhorn"])}${NAV}`),
  },
  "app-development": {
    title: "App Development Cheltenham — From £1,500 | WDG Videography",
    desc: "Custom business apps and AI tools, designed and built in Cheltenham: restaurant and farm systems, bookings and client portals. From £1,500.",
    body: wrap(`<h1>Custom app development: software that runs the business</h1><p>If your business runs on spreadsheets, WhatsApp threads and memory, WDG replaces all of it with one app that looks like you. Custom business apps start from £1,500.</p>
<h2>Apps WDG has built</h2><ul>
<li><strong><a href="https://wdg-farm-dash.com">WDG Farm Dash</a></strong>: a farm management platform with field mapping, crop-health data, livestock records and job planning, and separate logins for owners, agronomists, workers and contractors.</li>
<li><strong>Longhorn Operations</strong>: staff rotas, bookings with deposits, stock takes, Z-reports and financial reporting for a working bar and grill.</li>
<li><strong>RE-Quest</strong>: QR-code access approvals for construction and logistics sites, with a full audit trail.</li>
<li><strong><a href="https://www.miseteam.com">Mise Team</a></strong>: restaurant management software for UK restaurants.</li></ul>
<h2>What WDG can build</h2>${list(["Business process apps: rotas, bookings, stock, finance", "Client portals and role-based dashboards", "AI-powered tools and automation", "Full brand match, so it looks and feels like you"])}
<h2>Questions</h2>
<h3>What does an app cost?</h3><p>It depends entirely on what it has to do. After the brief we send a written scope with a fixed price.</p>
<h3>Can it connect to what we already use?</h3><p>Usually, yes. We've connected to booking systems, payment providers, mapping data and accounting tools.</p>
<h3>Who owns it?</h3><p>You do. We build it, host it if you want us to, and hand over the code and accounts if you ever want to take it elsewhere.</p>
<h3>Do you support it afterwards?</h3><p>Yes. We offer monthly support and hosting so the app keeps working as your business changes.</p>${NAV}`),
  },
  contact: {
    title: "Contact Us in Cheltenham | WDG Videography",
    desc: "Talk to WDG Videography in Cheltenham about a video, website, business app or social media. Call 07584 065559 or send a message for a free consultation.",
    body: wrap(`<h1>Contact WDG Videography</h1><p>A few lines about your business and what you need is plenty. We'll reply personally, usually with a couple of questions and a rough price.</p>
<h2>What happens next</h2><ol><li>You send the form, or call if that's quicker.</li><li>We talk it through: a short call to understand the business, the audience and what success looks like.</li><li>You get a plan and a price: fixed, in writing, with what's included and what happens on the day.</li></ol>
<p>We travel across the Cotswolds, Worcestershire and England.</p>${NAV}`),
  },
  "get-a-quote": {
    title: "Get an Instant Price — Video, Websites & Apps | WDG Videography",
    desc: "Answer a few quick questions and see what your video, website, app or social media would cost straight away. Cheltenham, Gloucestershire. No sign-up.",
    body: wrap(`<h1>Get an instant price</h1><p>Answer a few quick questions and you'll see a guide price straight away. We'll then send your exact quote, usually within one working day. No sign-up. Rather talk it through? Call 07584 065559.</p>
<h2>Starting prices</h2>${servicePages.filter((p) => /^£/.test(p.priceFrom)).map((p) => `<h3>${esc(p.eyebrow)}</h3><ul>${p.packages.map((k) => `<li>${esc(k.name)}: ${esc(k.price)}</li>`).join("")}</ul>`).join("")}<h3>Custom apps</h3><p>From £1,500.</p>${NAV}`),
  },
  privacy: {
    title: "Privacy Policy | WDG Videography",
    desc: "How WDG Videography collects, uses and looks after your personal information.",
    body: wrap(`<h1>Privacy policy</h1><p>WDG Videography is run by William Davey, a sole trader based in Gloucestershire, UK, and is registered with the Information Commissioner's Office (ICO). The full policy on this page explains what we collect when you send an enquiry, use the price checker or become a client, who we share it with, how long we keep it and your rights. We never sell your personal information, and we don't use advertising or analytics cookies on this website.</p>${NAV}`),
  },
};
for (const p of servicePages) {
  routes[p.slug] = { title: `${p.seoTitle} | WDG Videography`, desc: p.seoDescription, body: servicePage(p), ld: faqLd(p) };
}

for (const p of industryPages) {
  routes[p.slug] = { title: `${p.seoTitle} | WDG Videography`, desc: p.seoDescription, body: industryPage(p), ld: faqLd(p) };
}

const fill = (h, body, ld = "") => h.replace(/<div id="root"><\/div>/, body).replace("</head>", `${ld}</head>`);

for (const [slug, m] of Object.entries(routes)) {
  const url = `${SITE}/${slug}`;
  let h = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.desc)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta name="twitter:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(m.desc)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(m.desc)}`);
  h = fill(h, m.body, m.ld);
  fs.mkdirSync(path.join(out, slug), { recursive: true });
  fs.writeFileSync(path.join(out, slug, "index.html"), h);
  console.log("prerendered:", slug);
}

// Not found: Vercel serves this with a real 404 status for any address that isn't a page
// (vercel.json has no catch-all rewrite), so search engines don't index empty copies of the
// home page. It's the same app shell, so visitors still see the site's own 404 screen.
{
  const nf = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>Page not found | WDG Videography</title>`)
    .replace(/<meta name="robots" content="[^"]*" ?\/?>/, `<meta name="robots" content="noindex" />`)
    .replace(/<link rel="canonical"[^>]*>/, "");
  fs.writeFileSync(path.join(out, "404.html"), fill(nf, wrap(`<h1>Page not found</h1><p>The page you're looking for doesn't exist or has been moved.</p>${NAV}`)));
  console.log("prerendered: 404");
}

// Home page last, so the routes above were built from the empty shell.
fs.writeFileSync(path.join(out, "index.html"), fill(base, wrap(SUMMARY)));
console.log("prerendered: /");
