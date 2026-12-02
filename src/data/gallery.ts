export type GalleryCategory = 'Haircuts' | 'Fades' | 'Beard Styling' | 'Interior';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  caption: string;
  layoutSpan: string;
  aspectClass: string;
}

const ASSET_BASE = `${import.meta.env.BASE_URL}src/assets/images`;

export const HERO_IMAGE = `${ASSET_BASE}/hero_barbershop_editorial_1796227425117.jpg`;
export const LOUNGE_IMAGE = `${ASSET_BASE}/barbershop_lounge_interior_1796227427540.jpg`;
export const BEARD_IMAGE = `${ASSET_BASE}/beard_sculpting_ritual_1796227427719.jpg`;
export const FADE_IMAGE = `${ASSET_BASE}/skin_fade_precision_1796227425974.jpg`;
export const STYLING_IMAGE = `${ASSET_BASE}/tailored_hair_styling_1796227428844.jpg`;

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Haircuts',
  'Fades',
  'Beard Styling',
  'Interior',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'main-cutting-floor',
    title: 'The Main Cutting Floor',
    category: 'Interior',
    src: HERO_IMAGE,
    alt: 'Minimalist barbershop interior with charcoal plaster walls, bronze-framed mirror, travertine counter, and leather barber chair in natural light',
    caption: 'Calm architectural surfaces designed for unhurried grooming sessions.',
    layoutSpan: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'graduated-skin-fade',
    title: 'Graduated Skin Fade',
    category: 'Fades',
    src: FADE_IMAGE,
    alt: 'Three-quarter profile showing a clean graduated skin fade haircut and crisp temple perimeter',
    caption: 'Seamless zero-to-length blending with balanced crown proportion.',
    layoutSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'straight-razor-beard',
    title: 'Straight-Razor Beard Sculpt',
    category: 'Beard Styling',
    src: BEARD_IMAGE,
    alt: 'Barber shaping a beard jawline with a traditional straight razor and warm towel preparation',
    caption: 'Warm towel preparation paired with crisp cheek and neckline definition.',
    layoutSpan: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tailored-side-part',
    title: 'Tailored Classic Side-Part',
    category: 'Haircuts',
    src: STYLING_IMAGE,
    alt: 'Gentleman with a tailored classic side-part hairstyle and cleanly trimmed beard against natural stone',
    caption: 'Structured scissor cut finished for natural hold and effortless upkeep.',
    layoutSpan: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apothecary-lounge',
    title: 'Apothecary & Lounge',
    category: 'Interior',
    src: LOUNGE_IMAGE,
    alt: 'Minimalist grooming lounge with warm off-white plaster, dark oak shelving, amber bottles, horn combs, and linen towels',
    caption: 'Quiet preparation area curated with conditioning oils and natural textiles.',
    layoutSpan: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
];
