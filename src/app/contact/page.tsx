import { ContactForm } from "@/components/contact-form";
import { brand } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { serviceOptions, todayInSriLanka } from "@/lib/enquiry";

export const metadata = pageMetadata("A Personal Appointment", "Begin a conversation with Upul’s International. Explore a personal consultation and share your tailoring enquiry.", "/contact");
export const dynamic = "force-dynamic";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const initialService = serviceOptions.some(option => option.value && option.value === service) ? service! : "";
  return <><section className="contact-opening"><div className="shell hero-copy"><p className="eyebrow">CONTACT</p><h1>Let’s <em>talk tailoring.</em></h1><p>Share your idea or occasion with us.</p></div></section>
    <div className="shell contact-grid"><aside className="contact-details"><p className="eyebrow">VISIT US</p><h2>Begin a <em>conversation.</em></h2><p>Tell us what you have in mind. We’ll take it from there.</p>
      <div className="contact-detail"><h3>Location</h3><p>{brand.address ?? "Sri Lanka"}</p>{brand.mapUrl && <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer">View directions</a>}</div>
      {(brand.phone || brand.email) && <div className="contact-detail"><h3>Direct contact</h3>{brand.phone && <a href={`tel:${brand.phone}`}>{brand.phone}</a>}{brand.email && <a href={`mailto:${brand.email}`}>{brand.email}</a>}</div>}
      {brand.openingHours && <div className="contact-detail"><h3>Visiting hours</h3><p>{brand.openingHours}</p></div>}
    </aside><ContactForm configured={Boolean(process.env.CONSULTATION_WEBHOOK_URL)} minimumDate={todayInSriLanka()} initialService={initialService} /></div></>;
}
