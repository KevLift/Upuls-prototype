import Link from "next/link";
import { Invitation, TextLink } from "@/components/editorial";
import { EditorialImage } from "@/components/media";
import { collections } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Collections", "Ceremonial, Classic and Signature: an editorial study of timeless personal style, presented as provisional collection directions.", "/collections");
export default function CollectionsPage() {
  return <><section className="collection-opening"><div className="shell" data-reveal><p className="eyebrow">AN EXPLORATION OF PERSONAL STYLE</p><h1>Elegance, in<br /><em>Your Own Measure.</em></h1><div className="collection-opening-bottom"><p>Three expressions. One personal point of view.<br />A wardrobe begins with the person who wears it.</p><nav aria-label="Collection chapters">{collections.map(c => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}</nav></div></div></section>
    <div className="shell collection-stories">{collections.map((c, index) => <section key={c.id} id={c.id} className={`collection-story ${index % 2 ? "collection-story--reverse" : ""}`}><figure data-reveal><EditorialImage src={c.image} alt={c.alt} className="collection-story-image" priority={index === 0} /><figcaption>Reference photograph · {c.credit} · not an Upul’s International garment</figcaption></figure><div className="collection-story-copy" data-reveal><p className="eyebrow">{c.mood}</p><h2>{c.title}<em>{c.subtitle}</em></h2><p>{c.description}</p><TextLink href={`/contact?service=${c.id}`}>DISCUSS A PERSONAL COMMISSION</TextLink></div></section>)}</div>
    <div className="collection-draft shell"><p>Collection titles and descriptions are proposed editorial directions. Final names, services, garment photography and cloth availability will be confirmed with the owner.</p><Link href="/craft">Explore the art of tailoring</Link></div><Invitation /></>;
}
