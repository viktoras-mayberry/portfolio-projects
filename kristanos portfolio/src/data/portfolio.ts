/**
 * ============================================
 * KRISTAN STUDIOS — PORTFOLIO DATA
 * ============================================
 *
 * This is the single place to manage every video on the site.
 * You never need to touch the components to add, edit, reorder
 * or remove work — just edit this file.
 *
 * HOW TO ADD A NEW PROJECT
 * ------------------------
 * 1. Copy one of the project objects below.
 * 2. Give it a unique `id` (lowercase, no spaces).
 * 3. Fill in title, brand, category, description and your
 *    Cloudinary `publicId` (the video's name in Cloudinary).
 * 4. Set `order` to control where it appears (lower = earlier).
 * 5. Save — the new card appears under Selected Work automatically.
 *
 * HOW TO REPLACE A VIDEO
 * ----------------------
 * Change the `publicId` value. The full Cloudinary video URL is
 * built automatically — never paste a stock or placeholder ID.
 *
 * HOW TO REORDER PROJECTS
 * -----------------------
 * Change each project's `order` number. 1 appears first.
 *
 * HOW TO UPDATE THE SHOWREEL
 * --------------------------
 * Edit the `showreel` object below. It is completely independent
 * from the project list, so replacing it never affects your cards.
 *
 * HOW TO ADD A THUMBNAIL
 * ----------------------
 * Add `poster: 'https://res.cloudinary.com/o0fi0aau/image/upload/...'`.
 * Without one, a frame is pulled automatically from the video itself.
 *
 * HOW TO MARK A FICTIONAL BRAND
 * -----------------------------
 * Set `disclosure: 'Fictional brand concept'` (or similar). The
 * badge is rendered on the card and in the player modal.
 */

const CLOUD_NAME = 'o0fi0aau';

// Automatic poster frame pulled from the video's own footage.
export const cloudinaryPosterUrl = (publicId: string) =>
  `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_2,w_1200,c_fill,ar_16:9,q_auto,f_jpg/${publicId}.jpg`;

// Direct media delivery URL — served as a normal video file, so it works
// everywhere the embeddable player page is blocked.
export const cloudinaryVideoSrc = (publicId: string) =>
  `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/q_auto/${publicId}.mp4`;

export interface ShowreelConfig {
  title: string;
  publicId: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  brand: string;
  category: string;
  description: string;
  publicId: string;
  poster?: string;
  aspect?: 'wide' | 'tall';
  disclosure?: string;
  featured: boolean;
  order: number;
  details?: string;
}

// The hero showreel — first and primary video on the site.
// Replace publicId here to swap the showreel without touching projects.
export const showreel: ShowreelConfig = {
  title: 'Kristan Studios — Ad Compilation',
  publicId: 'lv_0_20261007185147',
  description: 'A compilation of AI-powered commercials and brand content.',
};

// Individual portfolio projects, shown under "Selected Work".
// Add, edit, remove or reorder freely — the grid follows this list.
export const projects: PortfolioProject[] = [
  {
    id: 'therafit-wellness',
    title: 'Therafit Wellness',
    brand: 'Therafit',
    category: 'Wellness / Healthcare',
    description:
      'An AI-powered advertising concept for Therafit Wellness, a physiotherapy organization. Created to communicate its physiotherapy services through engaging visual storytelling.',
    publicId: 'Therafit',
    aspect: 'wide',
    disclosure: 'Advertising concept',
    featured: true,
    order: 1,
  },
  {
    id: 'nutribite',
    title: 'NutriBite',
    brand: 'NutriBite',
    category: 'FMCG / Food & Beverage',
    description:
      'An AI-generated advertising concept for NutriBite, an imaginary natural snacks brand. Developed to explore product storytelling, appetising visuals, and creative positioning for a natural-snacking concept.',
    publicId: 'NutriBite',
    aspect: 'wide',
    disclosure: 'Fictional brand concept',
    featured: true,
    order: 2,
  },
];

// Sorted once here; components should always consume this list.
export const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
