// The weddings on /weddings/, in display order. Each one's photos live in src/assets/galleries/<folder>/,
// numbered in story order, with alt text in src/data/alt.ts. Show first names only: no surnames, venue,
// town or date.
export type Wedding = {
  /** First names, shown as the card label and page title. */
  names: string;
  /** URL segment: /weddings/<slug>/. */
  slug: string;
  folder: string;
  /** Filename of the photo shown on the /weddings/ card and used for social sharing. */
  cover: string;
};

export const weddings: Wedding[] = [
  {
    names: 'Christina & Raiem',
    slug: 'christina-raiem',
    folder: 'wedding-garden-arch',
    cover: '0008-bride-laughing-during-the-first-dance.jpg',
  },
  {
    names: 'Ben & Jenny',
    slug: 'ben-jenny',
    folder: 'wedding-rainy-tent',
    cover: '0014-couple-touching-foreheads-on-a-wet-garden-path.jpg',
  },
];
