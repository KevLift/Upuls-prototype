import Link from "next/link";
import { Invitation, TextLink } from "@/components/editorial";
import { EditorialImage } from "@/components/media";
import { collections } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Collections", "Ceremonial, Classic and Signature: an editorial study of timeless personal style, presented as provisional collection directions.", "/collections");
export default function CollectionsPage() {
  return <><section className="collection-opening"><div className="shell" data-reveal><p className="eyebrow">COLLECTIONS</p><h1>Style, <em>your way.</em></h1><div className="collection-opening-bottom"><p>Explore three directions in personal tailoring.</p><nav aria-label="Collection chapters">{collections.map(c => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}</nav></div></div></section>
    <div className="shell collection-stories">{collections.map((c, index) => <section key={c.id} id={c.id} className={`collection-story ${index % 2 ? "collection-story--reverse" : ""}`}><figure data-reveal><EditorialImage src={c.image} alt={c.alt} className="collection-story-image" priority={index === 0} /><figcaption>Reference photograph · {c.credit} · not an Upul’s International garment</figcaption></figure><div className="collection-story-copy" data-reveal><p className="eyebrow">{c.mood}</p><h2>{c.title}<em>{c.subtitle}</em></h2><p>{c.description}</p><TextLink href={`/contact?service=${c.id}`}>DISCUSS A PERSONAL COMMISSION</TextLink></div></section>)}</div>
    <div className="collection-draft shell"><p>Collection imagery is illustrative; ask us about current options.</p><Link href="/craft">Explore the craft</Link></div><Invitation /></>;
}
