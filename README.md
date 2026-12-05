# Upuls Tailoring

A complete six-page, locally runnable Next.js website for a Sri Lankan tailoring house with approximately three decades of experience. The visual direction pairs royal green, ivory, antique gold, Cormorant Garamond and Jost with a cinematic, editorial presentation.

## Run locally

Requirements: Node.js 20.9+ (Node 24 used for verification) and npm.

```powershell
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. For an optimized production preview:

```powershell
npm run build
npm run start
```

Stop the development server before starting a production preview on the same port. This project has not been deployed, registered with a hosting provider, or connected to a paid service.

## Pages

| Route | Composition |
| --- | --- |
| `/` | Cinematic entrance and seven editorial chapters, with a short brand interlude |
| `/heritage` | Portrait-led documentary, an undated timeline, philosophy and reserved personal archive |
| `/craft` | A general introduction to the tailoring process in alternating editorial spreads |
| `/collections` | Three provisional collection directions with deep links to the consultation form |
| `/atelier` | An illustrated introduction to the workshop atmosphere and consultation experience |
| `/contact` | Contact placeholders and an accessible consultation enquiry form |

## Content and components

- `src/content/site.ts`: verified brand data, navigation, media slots, configurable collection names and descriptions, timeline prompts and craft-stage copy.
- `src/app/globals.css`: palette, spacing, responsive typography and the individual page compositions, with Tailwind CSS 4 available for extension.
- `src/components/`: shared navigation, footer, editorial sections, media, contact form and GSAP motion.
- `src/lib/enquiry.ts`: shared browser/server validation and Sri Lanka date handling.
- `src/app/api/consultation/route.ts`: optional server-side webhook delivery adapter.
- `public/media/`: local optimized temporary WebP images and reserved film directory.
- `public/fonts/`: self-hosted Latin variable fonts and their SIL Open Font License files. No runtime font CDN is needed.

All images have responsive Next.js optimization, reserved dimensions and descriptive alternatives. The opening media is prioritized; below-the-fold media is lazy loaded. A designed fallback appears if an image fails. Native scrolling is preserved. GSAP reveals are scoped and cleaned up on navigation, and skipped for reduced motion. Essential content is visible without animation or JavaScript.

The mobile navigation uses a native modal dialog with focus containment, Escape dismissal, scroll locking and focus return. The desktop header transitions from transparent to opaque green on scroll.

## Authentic content still needed

The only historical claim used is the supplied approximate three decades of tailoring experience in Sri Lanka. Do not publish draft material as verified history. The owner should provide or approve:

1. Full name, preferred title, personal biography and portrait permission.
2. The beginning of his journey, teachers or influences, verified dates, challenges and turning points.
3. Original archival photographs, first-workshop details and any supporting documents.
4. His personal philosophy, in his own recorded and approved words. No quotation has been attributed to him in this prototype.
5. Actual tailoring methods, handwork, construction details, fitting stages, fabric offerings and lead times.
6. Final collection names, available services and photographs of actual Upuls garments.
7. Actual atelier photography and any verified team information. No team has been invented.
8. Street address, map link, phone, email, visiting hours and appointment availability.
9. Verified social profiles, production domain and any legal business information.
10. An approved enquiry delivery service, recipient, privacy wording and retention policy before activating live enquiries.

Temporary media is visibly identified in captions and the preview footer. Generated portraits do not depict the owner. Collection reference photos do not show Upuls garments. The timeline uses clearly marked, undated prompts. No awards, royal connections, founding dates or client claims have been invented.

## Films and photography

See [the media replacement guide](docs/MEDIA-GUIDE.md) for exact paths, attribution, licensing sources and film integration. [Image prompts](docs/IMAGE-PROMPTS.md) records the three built-in imagegen concept studies.

No authentic films were supplied, so this preview deliberately uses the prepared poster imagery. The film slots are `null` until real footage is available; the interface does not pretend to play a film. Set a media slot’s `src` to its local MP4 path to activate muted, looping, inline playback. Only an in-view film plays; another film starting pauses the previous one. Films pause when the tab is hidden, have a pause/play control and fall back to posters for reduced motion or loading errors.

## Connect real enquiries

The form is explicitly in demonstration mode by default. It validates input and reports that nothing has been sent or stored. Demo submissions make no network request, do not log contact values and do not use local storage.

1. Copy `.env.example` to `.env.local`.
2. Implement a trusted HTTPS enquiry handler that accepts the payload below and confirms successful delivery/acceptance with a 2xx response. The handler owns recipient configuration, persistence, retention and abuse prevention.
3. Set `CONSULTATION_WEBHOOK_URL` and, if needed, `CONSULTATION_WEBHOOK_TOKEN`. Both remain server-side. Never use a `NEXT_PUBLIC_` prefix for credentials.
4. Restart the app, send a real test enquiry and confirm it arrives at the intended destination before publication. A 2xx is treated as accepted by the enquiry service, not as a confirmed appointment.

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "phone": "+94 …",
  "preferredDate": "2027-01-10",
  "service": "classic",
  "message": "Consultation enquiry",
  "consent": true,
  "source": "Upuls Tailoring website",
  "receivedAt": "ISO timestamp"
}
```

The endpoint validates field types, lengths, email, phone, service, consent and real calendar dates on the server; checks the browser origin; rejects its honeypot; caps input size; rejects non-HTTPS webhook destinations; and applies a delivery timeout. It returns 503 when no destination is configured, 422 for field errors and 502 for an unconfirmed delivery. It never returns a fake successful response. Form entries are retained after a failure so the visitor can correct or retry them.

## SEO

Page-specific titles, descriptions, Open Graph images, an icon, sitemap and robots routes are included. Previews are `noindex` and disallowed by robots until `NEXT_PUBLIC_SITE_URL` is set to a verified production origin. With that variable set, canonical URLs, sitemap URLs and indexing instructions use the real domain. No unverified business structured data is emitted.

## Verification

```powershell
npm run lint
npm run typecheck
npm run build
```

With the production server running in another terminal:

```powershell
npm run test:e2e
```

Browser tests use locally installed Microsoft Edge. On a machine without Edge, install a supported Playwright browser and adjust `channel` in `playwright.config.ts`. To test a different local port, set `TEST_BASE_URL`.

Tests exercise all six routes at desktop and mobile widths, image loading, horizontal overflow, internal route destinations, mobile focus containment and navigation, form validation, honest demo behaviour, server input validation, missing delivery configuration, reduced motion and missing-media fallbacks. Axe checks cover all routes at desktop/mobile sizes plus the open mobile menu. Automated checks supplement the actual screenshot review; they do not establish complete accessibility compliance.

See [verification notes](docs/VERIFICATION.md) for final results and limitations.

## Creative reference

[Henry Poole](https://henrypoole.com/) was reviewed as a benchmark for heritage-led storytelling, craftsmanship and editorial hierarchy. All Upuls layouts and copy were created for this project. No reference-site images, films, logos, text or source code were reused.
