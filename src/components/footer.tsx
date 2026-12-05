import Link from "next/link";
import { brand, navigation } from "@/content/site";
import { BrandMark } from "./brand-mark";

export function Footer() {
  return <footer className="site-footer"><div className="shell"><div className="footer-grid">
    <div className="footer-brand"><BrandMark footer /><p>A lifetime of craft.<br />A tradition of personal tailoring.<br />Proudly rooted in Sri Lanka.</p></div>
    <div><h2 className="eyebrow">THE HOUSE</h2><nav aria-label="Footer navigation">{navigation.slice(1).map(item => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav></div>
    <div className="footer-visit"><h2 className="eyebrow">A PERSONAL VISIT</h2><p>{brand.address ?? "Sri Lanka"}</p>{brand.phone && <a href={`tel:${brand.phone}`}>{brand.phone}</a>}{brand.email && <a href={`mailto:${brand.email}`}>{brand.email}</a>}<p className="footer-note">{brand.openingHours ?? "Visiting details and opening hours will be added once confirmed."}</p><Link href="/contact" className="footer-consultation">Arrange a consultation</Link></div>
    {brand.socialLinks.length > 0 && <div><h2 className="eyebrow">FOLLOW THE STORY</h2>{brand.socialLinks.map(social => <a href={social.url} key={social.url} target="_blank" rel="noopener noreferrer">{social.label}</a>)}</div>}
  </div><div className="footer-bottom"><p>© {new Date().getFullYear()} Upul’s International. All rights reserved.</p><p>DESIGNED TO ENDURE.</p></div><p className="prototype-note">Design preview · illustrative imagery and draft editorial content. Reference photographs do not depict Upul’s International garments or premises.</p></div></footer>;
}
