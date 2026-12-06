/** The full price list shown on the homepage. */
import { PriceMenu, type PriceRow } from "@/components/editorial";

export const TIERS: PriceRow[] = [
  { name: "Basic Service", price: "£450", href: "/video-production", features: ["2 hour single location shoot", "10 miles of free travel", "1× 60 second video with 1 revision", "4× 15 second reels"] },
  { name: "Business Growth", price: "£650", popular: true, href: "/video-production", features: ["4 hour shoot in up to 2 locations", "1× 2 min brand video", "Up to 2 revisions on brand video", "5× 15–30 second reels", "Up to 1 revision per reel"] },
  { name: "Bespoke Project", price: "£1,200", href: "/video-production", features: ["8 hour shoot in up to 3 locations", "Pre-production storyboarding meeting", "1× 3–5 min cinematic video", "Up to 4 revisions on main video", "8× 15–30 sec reels with 1 revision each"] },
  { name: "Website Design", price: "£800 – £7,000", href: "/website-design", features: ["Custom-designed for your brand", "Mobile-responsive and fast-loading", "SEO-optimised from the ground up", "Conversion-focused layouts", "Price depends on each project"] },
  { name: "Product Photography", price: "From £15/image", href: "/product-photography", features: ["Studio-lit, professionally edited", "5 images from £60", "10 images from £110", "20 images from £200", "Photography + video bundles available"] },
  { name: "Product Videography", price: "From £50", href: "/product-videography", features: ["Quick-cut reel from £50", "15-sec social reel from £100", "60-sec hero video from £350", "Hero video + social cutdowns from £500", "360° turntable option available"] },
];

export function Prices() {
  return (
    <PriceMenu id="prices" title={<>Packages and <i>prices</i>.</>} intro="Fixed prices, no hidden extras. Every video package includes vertical reels for your socials." rows={TIERS} cta="Full details" />
  );
}
