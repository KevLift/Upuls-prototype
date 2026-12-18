import Link from "next/link";
import { CinematicMedia, EditorialImage } from "./media";
import { collections, media, milestones, type Film } from "@/content/site";

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`text-link ${light ? "text-link--light" : ""}`}>{children}<span className="link-rule" aria-hidden="true" /></Link>;
}

export function Invitation() {
  return <section className="invitation" aria-labelledby="invitation-heading"><div className="shell" data-reveal>
    <p className="eyebrow">PERSONAL TAILORING</p>
    <h2 id="invitation-heading">Made for <em>your story.</em></h2>
    <p className="invitation-copy">Tell us what you have in mind.</p>
    <Link href="/contact" className="button button--outline">GET IN TOUCH</Link>
  </div></section>;
}

export function MasterSection({ expanded = false }: { expanded?: boolean }) {
  return <section className="master-section section-space" aria-labelledby="master-heading"><div className="shell master-grid">
    <figure className="master-figure" data-reveal><video className="master-video" controls autoPlay muted playsInline preload="metadata" poster="/media/images/heritage/master-documentary-poster.png" aria-label="How a Master Tailor Crafts Suits for Hollywood Movies, short documentary"><source src="/media/videos/master-tailor-documentary.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption>Reference documentary · the film does not depict Upul’s International.</figcaption></figure>
    <div className="master-copy" data-reveal><p className="eyebrow">OUR STORY</p><h2 id="master-heading">Three decades<br />of <em>craft.</em></h2>
      <p>Upul’s International is rooted in Sri Lanka and a lifetime of personal tailoring. Every garment begins with attention to the person wearing it.</p>
      <TextLink href={expanded ? "/contact" : "/heritage"}>{expanded ? "GET IN TOUCH" : "DISCOVER OUR STORY"}</TextLink>
    </div>
  </div></section>;
}

export function Timeline({ full = false }: { full?: boolean }) {
  return <section className={`heritage-section section-space ${full ? "heritage-section--full" : ""}`} aria-labelledby="heritage-heading"><div className="shell">
    <div className="heritage-heading" data-reveal><div><p className="eyebrow">A THREAD THROUGH TIME</p><h2 id="heritage-heading">Three Decades.<br /><em>One Devotion.</em></h2></div><div className="heritage-intro"><p>A life’s work is measured in more than years. It lives in the lessons carried forward, the hands that learn, and the care that never changes.</p>{!full && <TextLink href="/heritage" light>EXPLORE OUR HERITAGE</TextLink>}</div></div>
    <div className="timeline">{milestones.map((item) => <article key={item.label} data-reveal><span className="timeline-point" /><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.copy}</p><small>{item.prompt}</small></article>)}</div>
    <p className="draft-note">An unfolding archive · undated editorial prompts await the owner’s verified history.</p>
  </div></section>;
}

export function CraftSection() {
  return <section className="craft-feature" aria-labelledby="craft-heading"><CinematicMedia film={media.craft} /><div className="craft-shade" /><div className="shell craft-feature-copy" data-reveal><p className="eyebrow">THE CRAFT</p><h2 id="craft-heading">The art of<br /><em>tailoring.</em></h2><p>Considered in every detail.</p><TextLink href="/craft" light>EXPLORE THE CRAFT</TextLink></div><small className="media-credit">{media.craft.note}</small></section>;
}

export function CollectionShowcase() {
  return <section className="collections-section section-space" aria-labelledby="collections-heading"><div className="shell">
    <div className="section-topline" data-reveal><div><p className="eyebrow">EXPLORE OUR WORLD</p><h2 id="collections-heading">Made for <em>the moment.</em></h2></div><TextLink href="/collections">VIEW COLLECTIONS</TextLink></div>
    <div className="collection-grid">{collections.map((collection, i) => <Link className={`collection-item collection-item--${i}`} href={`/collections#${collection.id}`} key={collection.id} data-reveal><figure><EditorialImage src={collection.image} alt={collection.alt} className="collection-image" /><figcaption className="collection-caption"><h3>{collection.title}</h3><span>{collection.subtitle}</span></figcaption></figure></Link>)}</div>
  </div></section>;
}

export function AtelierSection() {
  return <section className="atelier-section section-space" aria-labelledby="atelier-heading"><div className="shell atelier-grid"><div className="atelier-copy" data-reveal><p className="eyebrow">THE ATELIER</p><h2 id="atelier-heading">Where ideas<br /><em>take shape.</em></h2><p>A place for cloth, craft and conversation.</p><TextLink href="/atelier">STEP INSIDE</TextLink></div><figure data-reveal><EditorialImage src={media.atelier.poster} alt={media.atelier.alt} className="atelier-image" /><figcaption>{media.atelier.note}</figcaption></figure></div></section>;
}

export function PageHero({ label, title, italic, description, film, className = "" }: { label: string; title: string; italic: string; description: string; film: Film; className?: string }) {
  return <section className={`page-hero ${className}`}><CinematicMedia film={film} priority /><div className="page-hero-shade" /><div className="shell hero-copy"><p className="eyebrow">{label}</p><h1>{title}<br /><em>{italic}</em></h1><p>{description}</p></div><small className="media-credit">{film.note}</small></section>;
}
