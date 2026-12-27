/**
 * Website pages for one kind of business, each built around a real job we've done.
 * Used by the page itself (pages/IndustryPage.tsx) and by scripts/prerender-meta.mjs,
 * so keep it plain data. Every claim here has to be true of the site named in `site`.
 * Prices come from the website-design entry in servicePages.ts, never from here.
 */
export interface IndustryPageData {
  slug: string;
  /** Key of the live site shown as the example (see SITES in components/home/Websites.tsx). */
  site: "longhorn" | "amc" | "belair";
  eyebrow: string;
  /** Headline on the page; the words in {braces} are set in italics. */
  headline: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  intro: string;
  video?: string;
  poster?: string;
  image: string;
  imageAlt: string;
  problemsTitle: string;
  problems: { problem: string; fix: string }[];
  statement: string;
  whatsapp: string;
  faqs: { q: string; a: string }[];
}

export const industryPages: IndustryPageData[] = [
  {
    slug: "restaurant-pub-websites",
    site: "longhorn",
    eyebrow: "Restaurants & Pubs",
    headline: "The food's great. The website {puts people off}.",
    h1: "Website design for restaurants and pubs in Gloucestershire",
    seoTitle: "Restaurant & Pub Websites, Gloucestershire",
    seoDescription:
      "Menu out of date? Can't book online? Websites for restaurants and pubs in Gloucestershire, with photos and film of your own place. From £800.",
    keywords: "restaurant website design, pub website design, restaurant websites Gloucestershire, restaurant web designer Cheltenham, pub website Tewkesbury",
    intro:
      "Somebody's choosing where to eat tonight. If they can't read your menu on their phone, or can't see how to book, they pick somewhere else. We build restaurant and pub websites that answer both in seconds.",
    video: "/media/dining.mp4",
    poster: "/media/dining.jpg",
    image: "/assets/og-image.jpg",
    imageAlt: "The dining room at The Longhorn Bar & Grill, filmed by WDG Videography",
    problemsTitle: "Any of these you?",
    problems: [
      { problem: "The menu online is two menus old.", fix: "Menus as proper pages people can read on a phone, not a PDF they have to pinch and zoom." },
      { problem: "They ring to book in the middle of service.", fix: "Table booking on your website, day and night, so the phone isn't doing all the work." },
      { problem: "It tastes better than it photographs.", fix: "We come to you and shoot your food, your room and your bar, so the site looks like your place and nobody else's." },
      { problem: "“I didn't know you did private parties.”", fix: "Pages for events, parties and gift cards, so people find them without having to ask." },
    ],
    statement:
      "Will is General Manager at The Longhorn, and he built its website too. He knows {what people ring up to ask} on a busy Saturday, and what the website should have told them already.",
    whatsapp: "Hi Will, I'd like a price for a website for my restaurant or pub. It's called ",
    faqs: [
      { q: "How much is a restaurant website?", a: "Websites start from £800. Photography, film, online booking and gift cards add to that, so tell us what you need and you'll get a fixed price in writing before we start." },
      { q: "Can people book a table on it?", a: "Yes. We can link to the booking system you already use, or build booking into the website for you." },
      { q: "Can you take the photos as well?", a: "Yes. We photograph and film the food, the room and the people, so you don't need to find a separate photographer." },
      { q: "Where do you work?", a: "We're based in Cheltenham and cover Tewkesbury, Winchcombe, Gloucester, Cirencester and the Cotswolds." },
    ],
  },
  {
    slug: "transport-trades-websites",
    site: "amc",
    eyebrow: "Transport & Trades",
    headline: "Good at the job. {Impossible to find}.",
    h1: "Website design for transport firms and trades",
    seoTitle: "Websites for Transport Firms & Trades",
    seoDescription:
      "Work comes from word of mouth until it dries up. Websites for hauliers, drainage firms, builders and trades, written for you. From £800.",
    keywords: "haulage website design, transport company website, trades website design, builder website Gloucestershire, drainage company website, website for tradesmen",
    intro:
      "Word of mouth is great until it goes quiet. When somebody new looks you up, they want to know what you do, where you go and how to get a price. We build websites that tell them straight away.",
    image: "/media/amc-truck.jpg",
    imageAlt: "An AMC Transport Solutions tanker filmed from the air by WDG Videography",
    problemsTitle: "Sound familiar?",
    problems: [
      { problem: "I'm flat out, then there's nothing.", fix: "A page for each service you offer, so people searching for that job can find you, not just people who already know you." },
      { problem: "I can't answer the phone when I'm working.", fix: "A quick quote form and a WhatsApp button, so they leave you the job instead of ringing the next firm." },
      { problem: "They think we're smaller than we are.", fix: "We film your fleet, your kit and your sites, including from the air, so bigger customers can see what you run." },
      { problem: "I haven't got time to write a website.", fix: "You talk, we write it. You check it's right before it goes live." },
    ],
    statement:
      "AMC Transport Solutions runs day and night. We rebuilt its website around {what customers need in a hurry}: which services they do, and the quickest way to get a price. Then we filmed the fleet to go in it.",
    whatsapp: "Hi Will, I'd like a price for a website for my business. We do ",
    faqs: [
      { q: "How much is a website for a small firm?", a: "Websites start from £800. The price depends on how many services you need to show and whether you want photos or film. It's fixed in writing before we start." },
      { q: "I get all my work by word of mouth. Do I need one?", a: "If you're full all year, probably not. If you get quiet spells, or bigger customers want to check you out before they'll use you, it's worth having." },
      { q: "Can you film my vehicles or a job?", a: "Yes, on the ground and from the air. We film safely around your work and check the airspace before any drone flight." },
      { q: "Who looks after it once it's live?", a: "We can. Hosting and changes are available on a monthly care plan, or you can run it yourself." },
    ],
  },
  {
    slug: "holiday-let-websites",
    site: "belair",
    eyebrow: "Holiday Lets & Retreats",
    headline: "People love it {when they get there}.",
    h1: "Website design for holiday lets, retreats and small venues",
    seoTitle: "Holiday Let & Retreat Websites",
    seoDescription:
      "Lost among hundreds of listings? Websites for holiday lets, retreats and small venues, with photos and drone film. From £800.",
    keywords: "holiday let website design, holiday cottage website, retreat website design, B&B website Cotswolds, glamping website design",
    intro:
      "On a listing site you're one small photo next to hundreds of others. Your own website is where people can picture themselves there. We build it around the place, the rooms and the reasons to choose you.",
    image: "/sites/belair-aerial.webp",
    imageAlt: "Château Bel Air and its vineyards from the air",
    problemsTitle: "Which one's costing you?",
    problems: [
      { problem: "We look the same as everyone else.", fix: "A website of your own, with big photos and room to say what makes the place special." },
      { problem: "The photos don't do it justice.", fix: "Photography and drone film of the rooms, the grounds and the view, planned around the best light." },
      { problem: "I answer the same five questions all day.", fix: "Each place to stay gets its own page: who it sleeps, what's there, how to find it and what's nearby." },
      { problem: "Every booking comes through somebody else.", fix: "Your website can send people to your listings, take enquiries direct, or take bookings itself if you want a system built." },
    ],
    statement:
      "Château Bel Air has three apartments, and no two are alike. So we gave {each one its own story}, and let the vines, the pool and the drive up to the château do the selling.",
    whatsapp: "Hi Will, I'd like a price for a website for my holiday let or venue. It's called ",
    faqs: [
      { q: "How much is a holiday let website?", a: "Websites start from £800. Photography, drone film and online booking are priced on top, and you'll have it all in writing before we start." },
      { q: "Can guests book and pay on my website?", a: "They can. A booking system built around your place starts from £1,500. If you'd rather keep your listings, the website can send people straight to them." },
      { q: "Do I have to leave the listing sites?", a: "No. Plenty of guests will still look there first. Your own website gives them somewhere better to look before they decide." },
      { q: "When should we take the photos?", a: "When the place looks its best. We can launch with the photos you have and swap in new ones later in the year." },
    ],
  },
];
