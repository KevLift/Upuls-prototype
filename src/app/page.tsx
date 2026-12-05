import Link from "next/link";
import { CinematicMedia } from "@/components/media";
import { AtelierSection, CollectionShowcase, CraftSection, Invitation, MasterSection, Timeline } from "@/components/editorial";
import { StitchMark } from "@/components/brand-mark";
import { media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("A Legacy, Tailored by Hand", "A lifetime devoted to the art of tailoring. Discover the craft, character and Sri Lankan heritage of Upul’s International.", "/");

export default function Home() {
  return <>
    <section className="home-hero" aria-labelledby="home-heading">
      <CinematicMedia film={media.hero} priority /><div className="hero-shade" />
      <div className="shell hero-copy"><p className="eyebrow">THREE DECADES OF CRAFTSMANSHIP</p><h1 id="home-heading">A Legacy,<br /><em>Tailored</em> by Hand.</h1><p className="hero-description">A lifetime devoted to the art of tailoring.</p><Link href="/heritage" className="button button--hero">DISCOVER OUR STORY</Link></div>
      <div className="hero-bottom shell"><a href="#the-master" className="scroll-cue"><span className="scroll-line" />SCROLL TO DISCOVER</a><span className="hero-location">CRAFTED WITH CHARACTER. ROOTED IN SRI LANKA.</span><span className="hero-media-note">{media.hero.note}</span></div>
    </section>
    <div className="brand-introduction"><StitchMark /><p>Some things are made.<br className="mobile-only" /> Others are <em>devoted to.</em></p><span className="eyebrow">THE WORLD OF UPUL’S INTERNATIONAL</span></div>
    <div id="the-master"><MasterSection /></div><Timeline /><CraftSection /><CollectionShowcase /><AtelierSection /><Invitation />
  </>;
}
