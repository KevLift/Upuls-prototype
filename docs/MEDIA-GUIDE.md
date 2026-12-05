# Media and replacement guide

All runtime media is local, so the site has no dependency on a stock image CDN. Reference photography and generated studies are temporary art-direction assets and must be replaced before representing the real business.

## Replacement locations

| Local file | Current asset | Intended replacement |
| --- | --- | --- |
| `public/media/images/hero/hero-poster.webp` | Built-in imagegen: fictional, face-free handwork study | Actual master’s hands at work, wide cinematic poster |
| `public/media/images/heritage/master-tailor-portrait.webp` | Built-in imagegen: fictional portrait, explicitly not the owner | Owner-approved environmental portrait |
| `public/media/images/atelier/workshop.webp` | Built-in imagegen: fictional interior, explicitly not the actual atelier | Actual workshop interior |
| `public/media/images/craft/cutting.webp` | Tima Miroshnichenko / Pexels reference | Actual cutting process |
| `public/media/images/craft/pattern.webp` | Ron Lach / Pexels reference | Actual fabric selection, measuring or pattern preparation |
| `public/media/images/craft/finishing.webp` | Sina Bahar / Pexels reference | Actual finishing and fitting photography |
| `public/media/images/collections/ceremonial.webp` | Jonathan Lusilva / Pexels reference | Owner-approved ceremonial garment photography |
| `public/media/images/collections/classic.webp` | Roberto Montoya / Pexels reference | Owner-approved classic garment photography |
| `public/media/images/collections/signature.webp` | Zayona Fashion / Pexels reference | Owner-approved signature garment photography |
| `public/media/images/heritage/` | Undated archive space, no fictional archival photographs | Real historical images, with verified captions and dates |

Each path is referenced from `src/content/site.ts`. Replace files in place or update the references; components do not need rewriting. Update alt text, provenance notes and image captions at the same time. Per-page references to temporary photography in `src/app/craft/page.tsx` and draft notices in the heritage, atelier, collections and footer should be revised only when the content has been verified. The portrait study is not an authentic historical photograph.

## Film slots

Place the commissioned files here, then set the matching `src` in `src/content/site.ts`:

| Film file | Media key |
| --- | --- |
| `public/media/videos/hero-film.mp4` | `media.hero.src` |
| `public/media/videos/heritage-film.mp4` | `media.heritage.src` |
| `public/media/videos/craft-film.mp4` | `media.craft.src` |
| `public/media/videos/atelier-film.mp4` | `media.atelier.src` |

Example: `src: "/media/videos/hero-film.mp4"`. Leave absent footage as `null`; do not point to a missing file. The custom film control only appears when a film is configured. The homepage craft section and dedicated page hero can use the appropriate film by passing that media slot to `CinematicMedia`.

Use H.264 MP4 with `yuv420p`, no audio track, fast-start metadata and a short, seamless 10–25 second edit. Aim for roughly 2–6 MB per background film; avoid uploading full production masters. Export a matching still poster. Posters remain the initial rendered media and the reduced-motion fallback. No more than one cinematic video plays at a time.

## Photography guidance

- Hero and workshop: roughly 1800–2400 pixels wide, a cinematic crop and safe dark space for text. Current hero is 1672 × 941.
- Portrait: at least 1000–1400 pixels on the long edge, with hands and face within the central crop.
- Collection: portrait images with room around garment edges. Current editorial crops use ratios around 3:4.
- Archive: preserve original files privately; use optimized copies on the website and verify captions with the owner.
- Export WebP or AVIF with appropriate quality. Next.js serves responsive optimized variants. Do not place sensitive original metadata in public assets.

## Reference photo sources

Downloaded November 26, 2026. These source pages identify the images as free stock photography. The [Pexels license](https://www.pexels.com/license/) governs use. Credits are retained in the project and visible captions; subjects and garments are never represented as Upuls staff, premises or products.

| Asset | Photographer | Source |
| --- | --- | --- |
| Cutting | Tima Miroshnichenko | [A tailor man cutting fabric, 6765056](https://www.pexels.com/photo/a-tailor-man-cutting-fabric-6765056/) |
| Pattern | Ron Lach | [Person putting a mark on fabric, 7775459](https://www.pexels.com/photo/person-putting-a-mark-on-a-fabric-7775459/) |
| Finishing | Sina Bahar | [Hands of an elderly tailor sewing, 13295278](https://www.pexels.com/photo/close-up-of-hands-of-an-elderly-tailor-sewing-on-a-sewing-machine-13295278/) |
| Ceremonial | Jonathan Lusilva | [Suit on mannequin in darkness, 16299076](https://www.pexels.com/photo/suit-on-mannequin-in-darkness-16299076/) |
| Classic | Roberto Montoya | [Blue pinstripe suit, 29882823](https://www.pexels.com/photo/elegant-blue-pinstripe-men-s-suit-on-tailor-s-mannequin-29882823/) |
| Signature | Zayona Fashion | [Suit jacket on mannequin, 19807755](https://www.pexels.com/photo/suit-jacket-on-mannequin-19807755/) |

The three generated studies were created using the built-in imagegen tool. They are concept assets, not historical records or photographs of the actual business. Exact prompts are recorded in [IMAGE-PROMPTS.md](IMAGE-PROMPTS.md).

## Fonts

[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [Jost](https://fonts.google.com/specimen/Jost) are self-hosted from Google Fonts. Their OFL license files are included in `public/fonts/`. `next/font/local` integrates them without a runtime Google Fonts request. Source assets can be prepared again with `node scripts/prepare-assets.mjs`; normal setup and builds do not need this script or any image download.
