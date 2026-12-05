import { Invitation, PageHero } from "@/components/editorial";
import { EditorialImage } from "@/components/media";
import { craftSteps, media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("The Craft", "An editorial introduction to the thought, precision and individual attention behind personal tailoring.", "/craft");
export default function CraftPage() {
  return <><PageHero label="THE HAND. THE EYE. THE ART." title="Considered in Detail." italic="Personal by Nature." description="A closer look at the quiet art of making something your own." film={media.hero} />
    <section className="craft-introduction section-space"><div className="shell narrow" data-reveal><p className="eyebrow">THE VALUE OF TAKING TIME</p><h2>Before the garment,<br /><em>there is understanding.</em></h2><p>Good tailoring is a conversation between a person, a material, and an experienced pair of hands. Its value lives in what is noticed: a proportion, a preference, the way cloth falls.</p><p className="draft-note">An introduction to tailoring in general. Specific Upul’s International construction methods, cloth offerings and fitting stages await confirmation.</p></div></section>
    <div className="shell craft-process">{craftSteps.map((step, index) => <section key={step.title} className={`process-row ${index % 2 ? "process-row--reverse" : ""}`}>
      <figure data-reveal><EditorialImage src={index < 2 ? media.pattern : index < 4 ? media.craft.poster : media.finishing} alt={index < 2 ? "Reference photograph of a tailor marking fabric with chalk" : index < 4 ? media.craft.alt : "Reference photograph of careful sewing machine work"} className="process-image" /><figcaption>Reference photography · {index < 2 ? "Ron Lach" : index < 4 ? "Tima Miroshnichenko" : "Sina Bahar"} / Pexels</figcaption></figure>
      <div className="process-copy" data-reveal><p className="eyebrow">{index < 2 ? "UNDERSTANDING" : index < 4 ? "SHAPING" : "REFINING"}</p><h2>{step.title}</h2><p>{step.text}</p><span className="section-rule" /></div>
    </section>)}</div><section className="finished-note section-space"><div className="shell narrow" data-reveal><p className="eyebrow">THE FINISHED GARMENT</p><h2>A natural extension<br /><em>of the individual.</em></h2><p>The greatest compliment to careful tailoring is ease. A garment that feels comfortable, considered, and entirely your own.</p></div></section><Invitation /></>;
}
