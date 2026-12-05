# Implementation and verification

Verified on November 26, 2026, using Node.js 24.11.0, Next.js 16.4.6, React 19.3.1, TypeScript, Tailwind CSS 4, GSAP/ScrollTrigger, Playwright and Microsoft Edge on Windows.

## Final results

| Check | Result |
| --- | --- |
| `npm run lint` | Passed, no errors or warnings |
| `npm run typecheck` | Passed, including browser-test sources |
| `npm run build` | Passed; all six page routes, enquiry endpoint, icon, robots and sitemap generated |
| `npm run test:e2e` against the optimized production server | 8 tests passed in 29.1 seconds |
| Layout smoke checks | All six pages checked at 1920, 1440, 1024, 768, 390 and 320 pixels |
| Images | All referenced images loaded; missing-image fallback tested separately |
| Horizontal overflow | None detected across the tested routes and viewport sizes |
| Runtime errors | None detected during the layout/navigation smoke checks |
| Accessibility audit | No axe violations for WCAG 2 A/AA, 2.1 AA and 2.2 AA rules on six routes at 1440/390 pixels, or in the open mobile menu |
| Mobile navigation | Focus containment, Escape, focus return, route changes and scroll unlock passed |
| Enquiry form | Required-field errors, first-error focus, service deep links, consent and honest demonstration state passed |
| Enquiry API | Malformed types rejected; invalid calendar dates rejected; cross-origin request rejected; missing delivery service returns 503 |
| Reduced motion | Smooth scrolling disabled, essential content visible, static posters used |
| Visual review | Desktop and mobile screenshots inspected for hierarchy, spacing, image crops and composition |

Local QA screenshots are saved under `.preview/` and intentionally ignored by version control. They include complete homepage desktop/mobile screenshots, a complete mobile contact page, and individual page openings at 1440/390 pixels. The screenshot routine explicitly loads lazy images before capturing full-page imagery.

## Implementation decisions

- An original six-page App Router site, built from an empty workspace. Editorial sections have different compositions rather than a repeated card system.
- The approved five-colour palette, Cormorant Garamond and Jost, fine rules, square image edges and restrained motion establish the design system.
- Fonts and optimized reference images are stored locally. Next.js handles responsive image delivery. The hero poster is preloaded; other media is lazy loaded with reserved layout space.
- GSAP reveals preserve native scrolling and respect reduced motion. Shared components avoid repeated page implementations.
- Native modal navigation provides keyboard focus containment. A skip link, visible focus, semantic headings and labelled form inputs support accessibility.
- Generated studies and reference photographs are disclosed. Supplied approximate experience is retained; unsupported chronology, quotations, names, premises, awards and royal connections are not invented.
- The form stays in a labelled demonstration mode until a server-side HTTPS webhook is configured. Client and server share validation rules.
- Search indexing remains disabled until a real production origin is supplied. Business structured data is deferred until verified details are available.
- No public deployment or paid external service was configured.

## Practical limits

- Actual footage and original photography were not supplied. This version uses clearly labelled poster studies and reference photographs. Video components are ready for real films; playback with commissioned production files remains to be verified after they are added.
- Real enquiry delivery has not been tested because no approved destination exists. The disabled delivery path and validation have been tested. Confirm actual receipt before activating the live form.
- The heritage narrative, archive, collection directions and atelier presentation need owner verification and original source material before publication.
- Automated accessibility checks and keyboard tests do not replace a full manual assistive-technology audit. Rendering was verified in Chromium-based Edge; Safari, Firefox and physical mobile devices were not tested.
- No Lighthouse or field performance score is claimed.

Setup, the missing-information list and delivery integration are documented in [README.md](../README.md). Exact asset paths and source credits are in [MEDIA-GUIDE.md](MEDIA-GUIDE.md). The built-in imagegen prompt set and saved image paths are in [IMAGE-PROMPTS.md](IMAGE-PROMPTS.md).
