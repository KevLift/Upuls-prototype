import { Invitation, PageHero } from "@/components/editorial";
import { EditorialImage } from "@/components/media";
import { craftSteps, media } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("The Craft", "An editorial introduction to the thought, precision and individual attention behind personal tailoring.", "/craft");
export default function CraftPage() {
  return <><PageHero label="THE CRAFT" title="Made with" italic="care." description="A closer look at personal tailoring." film={media.hero} />
    <section className="craft-introduction section-space"><div className="shell narrow" data-reveal><p className="eyebrow">OUR APPROACH</p><h2>It starts with <em>you.</em></h2><p>Your occasion, your preferences and the way you like to dress guide the conversation.</p></div></section>
    <div className="shell craft-process">{craftSteps.map((step, index) => <section key={step.title} className={`process-row ${index % 2 ? "process-row--reverse" : ""}`}>
      <figure data-reveal><EditorialImage src={index < 2 ? media.pattern : index < 4 ? media.craft.poster : media.finishing} alt={index < 2 ? "Reference photograph of a tailor marking fabric with chalk" : index < 4 ? media.craft.alt : "Reference photograph of careful sewing machine work"} className="process-image" /><figcaption>Reference photography · {index < 2 ? "Ron Lach" : index < 4 ? "Tima Miroshnichenko" : "Sina Bahar"} / Pexels</figcaption></figure>
      <div className="process-copy" data-reveal><p className="eyebrow">{index < 2 ? "UNDERSTANDING" : index < 4 ? "SHAPING" : "REFINING"}</p><h2>{step.title}</h2><p>{step.text}</p><span className="section-rule" /></div>
    </section>)}</div><section className="finished-note section-space"><div className="shell narrow" data-reveal><p className="eyebrow">THE RESULT</p><h2>Made to feel <em>your own.</em></h2><p>Comfort, balance and character in every detail.</p></div></section><Invitation /></>;
}
