import type { Metadata, Viewport } from "next";

const OG_IMAGE = {
  url: "/og/vidslab-share.png?v=2",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "VidsLab: The lowest price on every model. Guaranteed.",
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

/** Title, description and share tags exactly as the live page sets them. */
export function pageMetadata(opts: {
  title: string;
  description?: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  robots?: string;
}): Metadata {
  const ogTitle = opts.ogTitle ?? opts.title;
  const ogDescription = opts.ogDescription ?? opts.description;
  return {
    ...baseMetadata,
    title: opts.title,
    description: opts.description,
    robots: opts.robots,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      siteName: "VidsLab",
      url: opts.path,
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

export const darkViewport = (themeColor: string): Viewport => ({
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor,
  colorScheme: "dark",
});
