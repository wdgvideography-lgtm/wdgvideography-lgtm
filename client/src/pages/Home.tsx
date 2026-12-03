/**
 * WDG Videography — Home (2026 editorial redesign).
 * Each section is wrapped in a silent ErrorBoundary so one crash never kills the page.
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ErrorBoundary from "@/components/ErrorBoundary";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import WorkShowcase from "@/components/home/WorkShowcase";
import Websites from "@/components/home/Websites";
import PhoneFan from "@/components/home/PhoneFan";
import ColourGrade from "@/components/home/ColourGrade";
import { Prices } from "@/components/home/Services";
import ScrollFilm from "@/components/home/ScrollFilm";
import WhatWeMake from "@/components/home/WhatWeMake";
import DroneFlight from "@/components/home/DroneFlight";
import { Marquee, Apps } from "@/components/home/Closing";
import Journey from "@/components/home/Journey";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <SEO
        title="Video, Websites & Systems in Cheltenham"
        description="One Cheltenham studio for your business: systems to run it, video and photos for your socials, and the website that brings customers in. Websites from £800."
        keywords="videography Cheltenham, app development Cheltenham, video production Gloucestershire, cinematic video production, brand videos, social media content creation, corporate video, promotional video, marketing agency Cheltenham, website design Cheltenham, digital marketing Gloucestershire, WDG Videography"
        canonicalUrl="https://www.wdgvideography.com/"
      />
      <div className="relative min-h-screen bg-background" style={{ overflowX: "clip" }}>
        <ErrorBoundary silent><Navbar /></ErrorBoundary>
        <main>
          <ErrorBoundary silent><Hero /></ErrorBoundary>
          <ErrorBoundary silent><ScrollFilm /></ErrorBoundary>
          <div data-drone="Who we are"><ErrorBoundary silent><Intro /></ErrorBoundary></div>
          <ErrorBoundary silent><WhatWeMake /></ErrorBoundary>
          <div data-drone="The work"><ErrorBoundary silent><WorkShowcase /></ErrorBoundary></div>
          <div data-drone="Websites"><ErrorBoundary silent><Websites /></ErrorBoundary></div>
          <div data-drone="Socials"><ErrorBoundary silent><PhoneFan /><Marquee /></ErrorBoundary></div>
          <div data-drone="The grade"><ErrorBoundary silent><ColourGrade /></ErrorBoundary></div>
          <div data-drone="Prices"><ErrorBoundary silent><Prices /></ErrorBoundary></div>
          <div data-drone="Apps"><ErrorBoundary silent><Apps /></ErrorBoundary></div>
          <div data-drone="How it works"><ErrorBoundary silent><Journey /></ErrorBoundary></div>
          <ErrorBoundary silent><CTA /></ErrorBoundary>
        </main>
        <ErrorBoundary silent><DroneFlight /></ErrorBoundary>
        <ErrorBoundary silent><Footer /></ErrorBoundary>
      </div>
    </>
  );
}
