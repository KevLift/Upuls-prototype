import { Invitation, MasterSection, PageHero } from "@/components/editorial";
import { media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our Heritage", "The man behind Upul’s International. A Sri Lankan story of approximately three decades of dedication, learning and craftsmanship.", "/heritage");
export default function HeritagePage() {
  return <><PageHero label="OUR HERITAGE" title="A life in" italic="tailoring." description="Three decades of craft, rooted in Sri Lanka." film={media.heritage} className="heritage-hero" /><MasterSection expanded />
    <section className="philosophy-section section-space"><div className="shell philosophy-grid"><div data-reveal><p className="eyebrow">OUR APPROACH</p><h2>Time, patience,<br />and <em>care.</em></h2></div><div data-reveal><p className="large-serif">Good tailoring begins with listening.</p><p>We take time to understand the occasion, the cloth and the person who will wear the finished garment.</p></div></div></section><Invitation /></>;
}
