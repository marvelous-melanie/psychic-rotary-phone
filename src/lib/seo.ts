import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const DEFAULT_OG_IMAGE = 'https://elmcityphotography.com/og-default.jpg';

interface SeoOptions {
  title: string;
  description: string;
  image?: string;
  canonicalUrl: string;
}

export type BuiltSeoMeta = {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: 'summary_large_image';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
};

export function buildSeoMeta({ title, description, image, canonicalUrl }: SeoOptions): BuiltSeoMeta {
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    canonicalUrl,
    ogTitle: title,
    ogDescription: description,
    ogImage,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
  };
}

/** Absolute URL of a 1200×630 social sharing crop of a photo, for a page's `image` prop. */
export async function ogImageUrl(src: ImageMetadata, site: URL | undefined) {
  if (!site) throw new Error('Astro.site is not set — check astro.config.mjs');
  const img = await getImage({ src, width: 1200, height: 630, fit: 'cover', position: 'attention', format: 'jpg', quality: 80 });
  return new URL(img.src, site).toString();
}
