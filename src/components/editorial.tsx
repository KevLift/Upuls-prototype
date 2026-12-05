import Link from "next/link";
import { StitchMark } from "./brand-mark";
import { CinematicMedia, EditorialImage } from "./media";
import { collections, media, milestones, type Film } from "@/content/site";

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`text-link ${light ? "text-link--light" : ""}`}>{children}<span className="link-rule" aria-hidden="true" /></Link>;
}

export function Invitation() {
  return <section className="invitation" aria-labelledby="invitation-heading"><div className="shell" data-reveal>
    <StitchMark /><p className="eyebrow">AN EXPERIENCE BEYOND THE ORDINARY</p>
    <h2 id="invitation-heading">Your Story <em>Begins Here.</em></h2>
    <p className="invitation-copy">Experience the tradition of personal tailoring.</p>
    <Link href="/contact" className="button button--outline">ARRANGE A PRIVATE CONSULTATION</Link>
    <p className="invitation-footnote">A conversation. A connection. Something made personal.</p>
  </div></section>;
}

export function MasterSection({ expanded = false }: { expanded?: boolean }) {
  return <section className="master-section section-space" aria-labelledby="master-heading"><div className="shell master-grid">
    <figure className="master-figure" data-reveal><video className="master-video" controls autoPlay muted playsInline preload="metadata" poster="/media/images/heritage/master-documentary-poster.png" aria-label="How a Master Tailor Crafts Suits for Hollywood Movies, short documentary"><source src="/media/videos/master-tailor-documentary.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption>Reference documentary · How a Master Tailor Crafts Suits for Hollywood Movies. The film does not depict Upul’s International.</figcaption><span className="portrait-side-note" aria-hidden="true">A LIFE DEVOTED TO THE CRAFT</span></figure>
    <div className="master-copy" data-reveal><p className="eyebrow">THE MAN BEHIND THE NAME</p><span className="section-rule" /><h2 id="master-heading">A Lifetime<br />of <em>Dedication.</em></h2>
      <p>Some stories are written.<br />Others are stitched, one day at a time.</p>
      <p>For approximately three decades, the master behind Upul’s International has dedicated his life to his profession. Rooted in Sri Lanka, his is a story of patience, practice, and a deeply personal commitment to the craft.</p>
      {expanded && <p>The full story deserves to be told in his own words. His early influences, the people who taught him, and the moments that shaped his journey will form the next chapter of this publication.</p>}
      <TextLink href={expanded ? "/contact" : "/heritage"}>{expanded ? "AN INVITATION TO MEET" : "MEET THE MASTER"}</TextLink>
      <div className="master-signoff"><span>Upul</span><small>A LIFETIME, TAILORED BY HAND</small></div>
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
  return <section className="craft-feature" aria-labelledby="craft-heading"><CinematicMedia film={media.craft} /><div className="craft-shade" /><div className="shell craft-feature-copy" data-reveal><p className="eyebrow">THE HAND. THE EYE. THE ART.</p><h2 id="craft-heading">The Art of<br /><em>Tailoring.</em></h2><p>Precision in every detail.<br />Character in every garment.</p><TextLink href="/craft" light>DISCOVER THE CRAFT</TextLink></div><small className="media-credit">{media.craft.note}</small></section>;
}

export function CollectionShowcase() {
  return <section className="collections-section section-space" aria-labelledby="collections-heading"><div className="shell">
    <div className="section-topline" data-reveal><div><p className="eyebrow">THE LANGUAGE OF PERSONAL STYLE</p><h2 id="collections-heading">Timeless <em>Elegance.</em></h2></div><TextLink href="/collections">EXPLORE THE COLLECTIONS</TextLink></div>
    <div className="collection-grid">{collections.map((collection, i) => <Link className={`collection-item collection-item--${i}`} href={`/collections#${collection.id}`} key={collection.id} data-reveal><figure><EditorialImage src={collection.image} alt={collection.alt} className="collection-image" /><figcaption className="collection-caption"><h3>{collection.title}</h3><span>{collection.subtitle}</span></figcaption></figure></Link>)}</div>
    <p className="draft-note">An editorial direction · provisional collection names and reference photography.</p>
  </div></section>;
}

export function AtelierSection() {
  return <section className="atelier-section section-space" aria-labelledby="atelier-heading"><div className="shell atelier-grid"><div className="atelier-copy" data-reveal><p className="eyebrow">INSIDE THE ATELIER</p><h2 id="atelier-heading">Where Craft<br />Meets <em>Character.</em></h2><p>Beyond the finished garment is a quieter world. The texture of cloth. The weight of familiar tools. The unhurried conversation between tailor and client.</p><p>Discover the spirit of a place dedicated to personal tailoring.</p><TextLink href="/atelier">STEP INSIDE</TextLink></div><figure data-reveal><EditorialImage src={media.atelier.poster} alt={media.atelier.alt} className="atelier-image" /><figcaption>{media.atelier.note}</figcaption></figure></div></section>;
}

export function PageHero({ label, title, italic, description, film, className = "" }: { label: string; title: string; italic: string; description: string; film: Film; className?: string }) {
  return <section className={`page-hero ${className}`}><CinematicMedia film={film} priority /><div className="page-hero-shade" /><div className="shell hero-copy"><p className="eyebrow">{label}</p><h1>{title}<br /><em>{italic}</em></h1><p>{description}</p></div><small className="media-credit">{film.note}</small></section>;
}
