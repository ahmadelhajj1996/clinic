/**
 * Hero photos (free stock photos from Pexels).
 * To use the clinic's own photos: put them in /public/images and replace `src`
 * with their path, e.g. "/images/reception.jpg".
 */
const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=800`;

// `id` matches the headline key in the translation files (hero.slides.<id>).
export const HERO_SLIDES = [
  { id: "checkup", src: pexels(6528855) },
  { id: "cosmetic", src: pexels(8669944) },
  { id: "family", src: pexels(7800568) },
  { id: "comfort", src: pexels(3845553) },
];