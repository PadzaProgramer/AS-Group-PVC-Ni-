/**
 * Responsive slike.
 *
 * Svaka fotografija postoji u tri širine kao WebP. Uvozimo ih kroz Vite, pa
 * Vite sam dodaje hash u ime fajla (keširanje) i prepisuje putanju prema
 * `base` opciji — zato sajt radi i na GitHub Pages podputu i na svom domenu.
 *
 * Nove slike: ubacite tri širine u src/assets/img, uvezite ih ispod i dodajte
 * unos u IMAGES. Širina i visina su obavezne da bi raspored bio stabilan (CLS).
 */

import heroW768 from '../assets/img/hero-pvc-prozori-768.webp';
import heroW1152 from '../assets/img/hero-pvc-prozori-1152.webp';
import heroW1376 from '../assets/img/hero-pvc-prozori-1376.webp';

import tripleW480 from '../assets/img/pvc-trokrilni-prozor-480.webp';
import tripleW768 from '../assets/img/pvc-trokrilni-prozor-768.webp';
import tripleW1200 from '../assets/img/pvc-trokrilni-prozor-1200.webp';

import entryW480 from '../assets/img/pvc-ulazna-vrata-480.webp';
import entryW768 from '../assets/img/pvc-ulazna-vrata-768.webp';
import entryW1200 from '../assets/img/pvc-ulazna-vrata-1200.webp';

import shuttersW480 from '../assets/img/alu-roletne-balkon-480.webp';
import shuttersW768 from '../assets/img/alu-roletne-balkon-768.webp';
import shuttersW1200 from '../assets/img/alu-roletne-balkon-1200.webp';

import pliseW480 from '../assets/img/akpa-plise-komarnik-480.webp';
import pliseW768 from '../assets/img/akpa-plise-komarnik-768.webp';
import pliseW1200 from '../assets/img/akpa-plise-komarnik-1200.webp';

import panelW480 from '../assets/img/pvc-panelna-vrata-480.webp';
import panelW768 from '../assets/img/pvc-panelna-vrata-768.webp';
import panelW1200 from '../assets/img/pvc-panelna-vrata-1200.webp';

export interface ResponsiveImage {
  /** Podrazumevani izvor za pretraživače bez podrške za srcset. */
  src: string;
  /** Lista kandidata sa stvarnim širinama u pikselima. */
  srcSet: string;
  /** Intrinsična širina najvećeg kandidata. */
  width: number;
  /** Intrinsična visina najvećeg kandidata. */
  height: number;
}

const set = (
  entries: ReadonlyArray<readonly [string, number]>,
  height: number,
): ResponsiveImage => {
  const [largestUrl, largestWidth] = entries[entries.length - 1];
  return {
    src: largestUrl,
    srcSet: entries.map(([url, w]) => `${url} ${w}w`).join(', '),
    width: largestWidth,
    height,
  };
};

export const IMAGES = {
  hero: set(
    [
      [heroW768, 768],
      [heroW1152, 1152],
      [heroW1376, 1376],
    ],
    768,
  ),
  tripleWindow: set(
    [
      [tripleW480, 480],
      [tripleW768, 768],
      [tripleW1200, 1200],
    ],
    896,
  ),
  entryDoor: set(
    [
      [entryW480, 480],
      [entryW768, 768],
      [entryW1200, 1200],
    ],
    896,
  ),
  aluShutters: set(
    [
      [shuttersW480, 480],
      [shuttersW768, 768],
      [shuttersW1200, 1200],
    ],
    896,
  ),
  pliseScreen: set(
    [
      [pliseW480, 480],
      [pliseW768, 768],
      [pliseW1200, 1200],
    ],
    896,
  ),
  panelDoor: set(
    [
      [panelW480, 480],
      [panelW768, 768],
      [panelW1200, 1200],
    ],
    896,
  ),
} as const satisfies Record<string, ResponsiveImage>;

/** `sizes` vrednosti po mestu upotrebe — moraju da odgovaraju CSS rasporedu. */
export const SIZES = {
  hero: '100vw',
  card: '(min-width: 1024px) 376px, (min-width: 640px) 50vw, 100vw',
  lightbox: '(min-width: 640px) 90vw, 100vw',
} as const;
