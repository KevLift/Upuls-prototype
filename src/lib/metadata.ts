import type { Metadata } from "next";

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(siteOrigin ? { alternates: { canonical: `${siteOrigin}${path}` } } : {}),
    openGraph: {
      title: `${title} | Upul’s International`,
      description,
      type: "website",
      locale: "en_LK",
      ...(siteOrigin ? { url: `${siteOrigin}${path}` } : {}),
      images: [{ url: "/media/images/hero/hero-poster.webp", width: 1672, height: 941, alt: "Upul’s International — an illustrative study of craftsmanship" }],
    },
  };
}
