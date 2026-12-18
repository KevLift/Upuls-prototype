import Link from "next/link";
import { CinematicMedia } from "@/components/media";
import { AtelierSection, CollectionShowcase, CraftSection, Invitation, MasterSection } from "@/components/editorial";
import { media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Personal Tailoring in Sri Lanka", "Discover personal tailoring shaped by three decades of craft at Upul’s International.", "/");

export default function Home() {
  return <>
    <section className="home-hero" aria-labelledby="home-heading">
      <CinematicMedia film={media.hero} priority /><div className="hero-shade" />
      <div className="shell hero-copy"><h1 id="home-heading">Dress Like<br /><em>Royalty.</em></h1><p className="hero-description"></p><Link href="/heritage" className="button button--hero">OUR STORY</Link></div>
      <div className="hero-bottom shell"><a href="#the-master" className="scroll-cue"><span className="scroll-line" />DISCOVER MORE</a><span className="hero-media-note">{media.hero.note}</span></div>
    </section>
    <div id="the-master"><MasterSection /></div><CraftSection /><CollectionShowcase /><AtelierSection /><Invitation />
  </>;
}
