import { ContactForm } from "@/components/contact-form";
import { brand } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { serviceOptions, todayInSriLanka } from "@/lib/enquiry";

export const metadata = pageMetadata("A Personal Appointment", "Begin a conversation with Upul’s International. Explore a personal consultation and share your tailoring enquiry.", "/contact");
export const dynamic = "force-dynamic";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const initialService = serviceOptions.some(option => option.value && option.value === service) ? service! : "";
  return <><section className="contact-opening"><div className="shell hero-copy"><p className="eyebrow">AN INVITATION, PERSONALLY YOURS</p><h1>Every Story Begins<br /><em>with a Conversation.</em></h1><p>Tell us a little about yourself, your occasion, and what you have in mind. Let the rest begin with a personal conversation.</p></div></section>
    <div className="shell contact-grid"><aside className="contact-details"><p className="eyebrow">VISIT THE HOUSE</p><h2>We look forward<br />to <em>meeting you.</em></h2><p>Personal tailoring begins with time to understand you. Share your preferences and your questions with the master.</p>
      <div className="contact-detail"><h3>The atelier</h3><p>{brand.address ?? "Sri Lanka · street address awaiting confirmation."}</p>{brand.mapUrl && <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer">View directions</a>}</div>
      <div className="contact-detail"><h3>A direct conversation</h3>{brand.phone ? <a href={`tel:${brand.phone}`}>{brand.phone}</a> : <p>Telephone number to be confirmed.</p>}{brand.email ? <a href={`mailto:${brand.email}`}>{brand.email}</a> : <p>Email address to be confirmed.</p>}</div>
      <div className="contact-detail"><h3>Visiting hours</h3><p>{brand.openingHours ?? "Opening hours and appointment availability will be added after confirmation."}</p></div>
      <p className="contact-privacy">Enquiry details are used only to respond to your request. This preview has no analytics, advertising cookies or mailing list.</p>
    </aside><ContactForm configured={Boolean(process.env.CONSULTATION_WEBHOOK_URL)} minimumDate={todayInSriLanka()} initialService={initialService} /></div></>;
}
