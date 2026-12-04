import type { ImageMetadata } from 'astro';
import { altText } from '../data/alt';

export type GalleryImage = {
  path: string;
  filename: string;
  image: ImageMetadata;
  alt: string;
};

const imageModules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/galleries/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

function filenameFromPath(path: string) {
  return path.split('/').at(-1) ?? path;
}

function altFromFilename(filename: string) {
  return filename
    .replace(/^\d+-?/, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

export function getGalleryImages(slug: string): GalleryImage[] {
  return Object.entries(imageModules)
    .filter(([path]) => path.includes(`/src/assets/galleries/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const filename = filenameFromPath(path);

      return {
        path,
        filename,
        image: mod.default,
        alt: altText[slug]?.[filename] ?? altFromFilename(filename),
      };
    });
}

export function getGalleryImage(slug: string, filename: string): GalleryImage {
  const found = getGalleryImages(slug).find((i) => i.filename === filename);
  if (!found) throw new Error(`Missing photo ${filename} in src/assets/galleries/${slug}/`);
  return found;
}
