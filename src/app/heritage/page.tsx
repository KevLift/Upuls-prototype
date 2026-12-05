import { Invitation, MasterSection, PageHero, Timeline } from "@/components/editorial";
import { StitchMark } from "@/components/brand-mark";
import { media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our Heritage", "The man behind Upul’s International. A Sri Lankan story of approximately three decades of dedication, learning and craftsmanship.", "/heritage");
export default function HeritagePage() {
  return <><PageHero label="THE STORY OF A LIFETIME" title="More Than a Craft." italic="A Calling." description="The man, the journey, and the devotion behind the name." film={media.heritage} className="heritage-hero" /><MasterSection expanded /><Timeline full />
    <section className="philosophy-section section-space"><div className="shell philosophy-grid"><div data-reveal><p className="eyebrow">THE PHILOSOPHY</p><h2>Time, patience,<br />and <em>purpose.</em></h2></div><div data-reveal><StitchMark /><p className="large-serif">There is a particular dignity in a life dedicated to doing one thing well.</p><p>At the heart of this house is an enduring commitment to tailoring. Not an invented archive or a borrowed legacy, but a personal history that deserves to be recorded with care.</p><p>The master’s own reflections on learning, perseverance, and the meaning of his work will be added after a personal interview.</p><p className="draft-note">Editorial introduction · personal philosophy and quotations await owner approval.</p></div></div></section>
    <section className="archive-section"><div className="shell archive-layout"><span className="eyebrow">THE UNFOLDING ARCHIVE</span><h2>Every legacy<br />begins with <em>a memory.</em></h2><p>Early photographs. Familiar tools. A first workshop. This space is reserved for the authentic objects and memories of the Upul’s International story.</p><div className="archive-placeholder"><span className="archive-monogram">U.</span><p>THE PERSONAL ARCHIVE</p><small>Original photographs and recollections to come.</small></div></div></section><Invitation /></>;
}
