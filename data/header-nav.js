/**
 * Desktop header categories.
 * Each item is a real product page. Hovering a category lists these links.
 */

import { PRINTED_BAGASSE_BOXES, PRINTED_BAGASSE_PATH, printedBagassePath } from './printed-bagasse-boxes';

const printedBurgerLinks = PRINTED_BAGASSE_BOXES.map((box) => ({
  name: box.short,
  href: printedBagassePath(box),
}));

export const HEADER_CATEGORIES = [
  {
    id: 'plain',
    name: 'Plain Packaging',
    href: '/plain-packaging',
    summary: 'Wholesale food packaging, cups, gloves and catering supplies',
    match: ['/plain-packaging', '/plain-', '/hot-cups-ireland', '/gloves-ireland', '/nitrile-gloves', '/vinyl-gloves', '/refuse-sacks', '/biobox-containers'],
    products: [
      { name: 'All plain packaging', href: '/plain-packaging' },
      { name: 'Bagasse meal boxes', href: '/plain-packaging?category=Bagasse+Meal+Box' },
      { name: 'Hot cups and lids', href: '/hot-cups-ireland' },
      { name: 'Plain hot cups', href: '/plain-hot-cups-ireland' },
      { name: 'Plain pizza boxes', href: '/plain-pizza-boxes-ireland' },
      { name: 'Plain burger boxes', href: '/plain-burger-boxes-ireland' },
      { name: 'Biobox containers', href: '/biobox-containers-ireland' },
      { name: 'Napkins and tableware', href: '/plain-napkins-tableware-ireland' },
      { name: 'Gloves', href: '/gloves-ireland' },
      { name: 'Refuse sacks', href: '/refuse-sacks-ireland' },
    ],
  },
  {
    id: 'printed-burgers',
    name: 'Printed Burger Boxes',
    href: PRINTED_BAGASSE_PATH,
    summary: 'Printed bagasse burger and meal boxes with a CMYK logo',
    match: ['/custom-burger-boxes'],
    products: printedBurgerLinks,
  },
  {
    id: 'wedding',
    name: 'Wedding',
    href: '/wedding-printing-ireland',
    summary: 'Invitations, menus, napkins, boards and coasters',
    match: ['/wedding-'],
    products: [
      { name: 'Wedding envelopes', href: '/wedding-envelopes-ireland' },
      { name: 'Menus and place cards', href: '/wedding-menus-place-cards-ireland' },
      { name: 'Order of the day and thank-you cards', href: '/wedding-order-thank-you-cards-ireland' },
      { name: 'Wedding napkins', href: '/wedding-napkins-ireland' },
      { name: 'Kraft wedding napkins', href: '/wedding-kraft-napkins-ireland' },
      { name: 'Wedding boards', href: '/wedding-boards-ireland' },
      { name: 'Wedding coasters', href: '/wedding-coasters-ireland' },
    ],
  },
  {
    id: 'bags',
    name: 'Bags',
    href: '/paper-bags-ireland',
    summary: 'Printed carrier bags and grab bags',
    match: ['/paper-bags', '/printed-flat-handle', '/luxury-paper-bags', '/luxury-rope-handle', '/twisted-handle-paper-bags', '/products/sos-grab-bags'],
    products: [
      { name: 'Flat handle paper bags', href: '/printed-flat-handle-bags-ireland' },
      { name: 'Twisted handle paper bags', href: '/twisted-handle-paper-bags-ireland' },
      { name: 'Luxury rope handle bags', href: '/luxury-rope-handle-bags-ireland' },
      { name: 'Luxury die-cut paper bags', href: '/luxury-paper-bags-ireland' },
      { name: 'SOS grab bags', href: '/products/sos-grab-bags' },
    ],
  },
  {
    id: 'boxes',
    name: 'Boxes',
    href: '/pizza-boxes-ireland',
    summary: 'Printed pizza, cake and luxury boxes',
    match: ['/pizza-boxes', '/custom-pizza', '/custom-cake-boxes', '/burger-boxes', '/luxury-magnetic'],
    products: [
      { name: 'Custom pizza boxes', href: '/custom-pizza-boxes-ireland' },
      { name: 'Custom cake boxes', href: '/custom-cake-boxes-ireland' },
      { name: 'Burger boxes', href: '/burger-boxes-ireland' },
      { name: 'Luxury magnetic closure boxes', href: '/luxury-magnetic-closure-boxes-ireland' },
    ],
  },
  {
    id: 'cups',
    name: 'Cups',
    href: '/custom-printed-coffee-cups-ireland',
    summary: 'Printed takeaway coffee cups',
    match: ['/custom-printed-coffee-cups'],
    products: [
      { name: 'Custom printed coffee cups', href: '/custom-printed-coffee-cups-ireland' },
    ],
  },
  {
    id: 'napkins',
    name: 'Napkins',
    href: '/napkins-ireland',
    summary: 'Printed napkins for restaurants and cafés',
    match: ['/napkins-ireland', '/napkins-uk', '/custom-printed-napkins', '/pocket-napkins', '/products/cocktail-napkins', '/products/premium-linen'],
    products: [
      { name: 'Custom Printed Napkins', href: '/custom-printed-napkins' },
      { name: 'Napkins UK (GBP)', href: '/custom-printed-napkins-uk' },
      { name: 'Pocket napkins', href: '/pocket-napkins-ireland' },
      { name: 'Cocktail napkins', href: '/products/cocktail-napkins' },
    ],
  },
  {
    id: 'stickers',
    name: 'Stickers',
    href: '/vinyl-stickers',
    summary: 'Vinyl stickers and decals',
    match: ['/vinyl-sticker', '/vinyl-cut-letters'],
    products: [
      { name: 'Vinyl stickers', href: '/vinyl-stickers' },
      { name: 'Vinyl cut letters', href: '/vinyl-cut-letters-ireland' },
    ],
  },
  {
    id: 'labels',
    name: 'Labels',
    href: '/labels-on-a-roll',
    summary: 'Product labels on a roll',
    match: ['/labels-on-a-roll'],
    products: [
      { name: 'Labels on a roll', href: '/labels-on-a-roll' },
    ],
  },
  {
    id: 'banners',
    name: 'Banners',
    href: '/banners-ireland',
    summary: 'PVC banners, roll-ups and stage backdrops',
    match: ['/banners-ireland', '/banner-', '/vinyl-banners', '/roll-up-banners', '/stage-backdrop'],
    products: [
      { name: 'Vinyl banners', href: '/vinyl-banners' },
      { name: 'Roll-up banners', href: '/roll-up-banners-ireland' },
      { name: 'Extra wide roll-ups', href: '/extra-wide-roll-up-banners-ireland' },
      { name: 'Stage backdrop banners', href: '/stage-backdrop-banners-ireland' },
    ],
  },
  {
    id: 'signage',
    name: 'Signboards and Shop Signs',
    href: '/signboards-shop-signs-ireland',
    summary: 'Fascia boards, projecting signs, lightboxes and shop letters. Size quote, no price on the page.',
    search: 'signboard sign board shop sign shopfront fascia projecting hanging bracket lightbox illuminated 3d letters built-up dibond acm a-board pavement sandwich board tray sign retail signage business sign',
    match: ['/signboards-shop-signs', '/shop-signs'],
    products: [
      { name: 'All shop signs', href: '/signboards-shop-signs-ireland' },
      { name: 'Fascia boards', href: '/signboards-shop-signs-ireland#fascia' },
      { name: 'Projecting signs', href: '/signboards-shop-signs-ireland#projecting' },
      { name: 'Lightbox signs', href: '/signboards-shop-signs-ireland#lightbox' },
      { name: '3D letters', href: '/signboards-shop-signs-ireland#letters' },
      { name: 'Dibond panels', href: '/signboards-shop-signs-ireland#dibond' },
      { name: 'Acrylic panels', href: '/signboards-shop-signs-ireland#acrylic' },
      { name: 'A-boards', href: '/signboards-shop-signs-ireland#a-board' },
    ],
  },
  {
    id: 'exhibition',
    name: 'Exhibition',
    href: '/exhibition-stands-ireland',
    summary: 'Stands, walls and illuminated frames',
    match: ['/exhibition-stands', '/pop-up-walls', '/freestanding-led', '/inhaker-stands', '/fabric-banner', '/curved-banner', '/custom-table-covers', '/extra-wide-roll', '/zipper-walls', '/arch-zipper', '/exhibition-pillars', '/u-walls', '/wave-walls', '/curved-vertical-zipper', '/curved-horizontal-zipper'],
    products: [
      { name: 'Pop-up display stands', href: '/pop-up-walls-ireland' },
      { name: 'Zipper walls', href: '/zipper-walls-ireland' },
      { name: 'Arch zipper walls', href: '/arch-zipper-walls-ireland' },
      { name: 'Exhibition pillars', href: '/exhibition-pillars-ireland' },
      { name: 'U-shaped zipper walls', href: '/u-walls-ireland' },
      { name: 'Wave zipper walls', href: '/wave-walls-ireland' },
      { name: 'Curved vertical zipper walls', href: '/curved-vertical-zipper-walls-ireland' },
      { name: 'Curved horizontal zipper walls', href: '/curved-horizontal-zipper-walls-ireland' },
      { name: 'Exhibition walls', href: '/inhaker-stands-ireland' },
      { name: 'Freestanding LED frames', href: '/freestanding-led-frames-ireland' },
      { name: 'Fabric banner stands', href: '/fabric-banner-stands-ireland' },
      { name: 'Curved banner stands', href: '/curved-banner-stands-ireland' },
      { name: 'Custom table covers', href: '/custom-table-covers-ireland' },
    ],
  },
  {
    id: 'flags',
    name: 'Flags',
    href: '/flags-ireland',
    summary: 'Beach flags, feather flags and custom flags',
    match: ['/flags-ireland', '/beach-flags', '/custom-printed-flags'],
    products: [
      { name: 'Beach flags', href: '/beach-flags-ireland' },
      { name: 'Custom printed flags', href: '/custom-printed-flags-ireland' },
    ],
  },
  {
    id: 'leaflets',
    name: 'Leaflets',
    href: '/premium-leaflets-ireland',
    summary: 'Leaflets, flyers and NCR books',
    match: ['/premium-leaflets', '/products/leaflets-', '/ncr-pads'],
    products: [
      { name: 'Premium leaflets', href: '/premium-leaflets-ireland' },
      { name: 'A6 leaflets', href: '/products/leaflets-a6' },
      { name: 'A5 leaflets', href: '/products/leaflets-a5' },
      { name: 'A4 leaflets', href: '/products/leaflets-a4' },
      { name: 'A3 leaflets', href: '/products/leaflets-a3' },
      { name: 'NCR pads', href: '/ncr-pads-ireland' },
    ],
  },
  {
    id: 'cards',
    name: 'Cards',
    href: '/business-cards-ireland',
    summary: 'Business cards',
    match: ['/business-cards'],
    products: [
      { name: 'Business cards', href: '/business-cards-ireland' },
    ],
  },
  {
    id: 'stamps',
    name: 'Stamps',
    href: '/rubber-stamps-ireland',
    summary: 'Self-inking, logo and company stamps',
    match: ['/rubber-stamp', '/self-inking-stamps', '/company-logo-stamps', '/company-seal', '/clothing-name-stamps', '/rocker-stamps', '/loyalty-card-stamps'],
    products: [
      { name: 'Rubber stamps', href: '/rubber-stamps' },
      { name: 'Self-inking stamps', href: '/self-inking-stamps-ireland' },
      { name: 'Company logo stamps', href: '/company-logo-stamps-ireland' },
      { name: 'Company seal stamps', href: '/company-seal-stamps-ireland' },
      { name: 'Clothing name stamps', href: '/clothing-name-stamps-ireland' },
      { name: 'Rocker stamps', href: '/rocker-stamps-ireland' },
      { name: 'Loyalty card stamps', href: '/loyalty-card-stamps-ireland' },
    ],
  },
  {
    id: 'clothing',
    name: 'Clothing',
    href: '/clothing',
    summary: 'Printed and embroidered workwear',
    match: ['/clothing'],
    products: [
      { name: 'T-shirts', href: '/clothing/custom-printed-tshirts-ireland' },
      { name: 'Polo shirts', href: '/clothing/custom-polo-shirts-ireland' },
      { name: 'Hoodies', href: '/clothing/custom-hoodies-ireland' },
      { name: 'Sweatshirts', href: '/clothing/custom-sweatshirts-ireland' },
      { name: 'Sportswear', href: '/clothing/custom-sportswear-ireland' },
      { name: 'Hi-viz workwear', href: '/clothing/custom-hiviz-workwear-ireland' },
    ],
  },
  {
    id: 'posters',
    name: 'Posters',
    href: '/posters',
    summary: 'Posters, foamex and correx boards',
    match: ['/posters', '/foamex', '/correx'],
    products: [
      { name: 'Custom posters', href: '/posters' },
      { name: 'Foamex boards', href: '/foamex-boards' },
      { name: 'Correx boards', href: '/correx-boards' },
    ],
  },
  {
    id: 'balloons',
    name: 'Balloons',
    href: '/printed-balloons-ireland',
    summary: 'Printed latex balloons. One colour logo, no price on the page.',
    match: ['/printed-balloons'],
    products: [
      { name: 'Printed balloons', href: '/printed-balloons-ireland' },
    ],
  },
  {
    id: 'coasters',
    name: 'Coasters',
    href: '/printed-coasters-ireland',
    summary: 'Printed drink coasters and 1.4 mm beer mats',
    match: ['/printed-coasters', '/wedding-coasters', '/beer-mats'],
    products: [
      { name: 'Printed coasters', href: '/printed-coasters-ireland' },
      { name: 'Printed beer mats', href: '/beer-mats-ireland' },
      { name: 'Wedding coasters', href: '/wedding-coasters-ireland' },
    ],
  },
];

export function activeHeaderCategory(asPath) {
  const path = (asPath || '').split('#')[0];
  const pathname = path.split('?')[0];
  let bestId = '';
  let bestLength = 0;
  HEADER_CATEGORIES.forEach((category) => {
    const candidates = [category.href, ...(category.match || [])];
    candidates.forEach((candidate) => {
      const hit = candidate.includes('?')
        ? path.startsWith(candidate)
        : pathname === candidate || pathname.startsWith(candidate);
      if (hit && candidate.length > bestLength) {
        bestId = category.id;
        bestLength = candidate.length;
      }
    });
  });
  return bestId;
}
