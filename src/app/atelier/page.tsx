import { Invitation, PageHero, TextLink } from "@/components/editorial";
import { EditorialImage } from "@/components/media";
import { media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("The Atelier", "Explore the spirit of personal tailoring, from the cutting table to the conversation between tailor and client.", "/atelier");
export default function AtelierPage() {
  return <><PageHero label="THE ATELIER" title="Where ideas" italic="take shape." description="A space for cloth, craft and conversation." film={media.atelier} />
    <section className="atelier-intro section-space"><div className="shell philosophy-grid"><div data-reveal><p className="eyebrow">THE WORKSHOP</p><h2>Made with <em>attention.</em></h2></div><div data-reveal><p className="large-serif">Every detail begins with a decision.</p><p>From the first conversation to the final fitting, personal tailoring takes time and care.</p></div></div></section>
    <section className="atelier-detail-section"><div className="shell atelier-detail-grid"><figure data-reveal><EditorialImage src={media.hero.poster} alt={media.hero.alt} className="atelier-detail-image" /><figcaption>Illustrative study · the language of handwork</figcaption></figure><div data-reveal><p className="eyebrow">OBJECTS OF THE CRAFT</p><h2>Character,<br /><em>in the details.</em></h2><p>A tool becomes familiar through years of use. Cloth invites a decision. A workbench holds the quiet traces of the work that came before.</p><TextLink href="/craft">LOOK CLOSER AT THE CRAFT</TextLink></div></div></section>
    <section className="section-space"><div className="shell narrow" data-reveal><p className="eyebrow">YOUR VISIT</p><h2>First, <em>a conversation.</em></h2><p>Bring an idea or an occasion. We’ll explore what might be possible together.</p><TextLink href="/contact">GET IN TOUCH</TextLink></div></section><Invitation /></>;
}
