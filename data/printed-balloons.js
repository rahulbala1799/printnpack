/**
 * Printed latex balloons. Options follow the Print.com balloons product.
 * No public prices. A quote is sent after the options are chosen.
 * Photos are added in BALLOON_IMAGES when they are ready.
 */

export const BALLOON_ID = 'printed-balloons-ireland';
export const BALLOON_PATH = '/printed-balloons-ireland';
export const BALLOON_SKU = 'balloons';

/** Drop files in public/images/products/printed-balloons/ and list them here. */
export const BALLOON_IMAGES = [];

export const BALLOON_SIZES = [
  { id: 'balloon', label: '33 cm round', print: '18 × 18 cm print', min: 25 },
  { id: 'heart_balloon', label: 'Heart, 44 cm', print: '18 × 18 cm print', min: 5, heart: true },
  { id: 'big_balloon_60', label: '60 cm round', print: '28 × 38 cm print', min: 5 },
  { id: 'big_balloon_90', label: '90 cm round', print: '29 × 42 cm print', min: 5 },
];

export const BALLOON_PRINT = [
  { id: '10', label: 'One side' },
  { id: '11', label: 'Both sides, same colour' },
  { id: '11_color_change', label: 'Both sides, different colours' },
];

export const BALLOON_EXTRAS = [
  { id: 'geen', label: 'Balloon only' },
  { id: 'ribon_balloon', label: 'Ribbons, 110 cm' },
  { id: 'stick_balloons', label: 'Sticks, 29 cm' },
  { id: 'ribon_and_stick_balloon', label: 'Ribbons and sticks' },
];

export const BALLOON_PUMP_COUNTS = ['None', '1', '2', '3', '4', '5'];
export const BALLOON_TREES = ['None', '1', '2', '3'];

export const BALLOON_COLOURS = [
  { id: 'pastel_red_balloon', label: 'Red', group: 'Pastel', heart: true },
  { id: 'pastel_white_balloon', label: 'White', group: 'Pastel', heart: true },
  { id: 'pastel_baby_pink_balloon', label: 'Baby pink', group: 'Pastel', heart: true },
  { id: 'pastel_sky_blue_balloon', label: 'Sky blue', group: 'Pastel' },
  { id: 'pastel_pink_balloon', label: 'Pink', group: 'Pastel' },
  { id: 'pastel_yellow_balloon', label: 'Yellow', group: 'Pastel' },
  { id: 'pastel_orange_balloon', label: 'Orange', group: 'Pastel' },
  { id: 'pastel_apple_green_balloon', label: 'Apple green', group: 'Pastel' },
  { id: 'pastel_lavender_balloon', label: 'Lavender', group: 'Pastel' },
  { id: 'pastel_leaf_green_balloon', label: 'Leaf green', group: 'Pastel' },
  { id: 'pastel_mid_blue_balloon', label: 'Mid blue', group: 'Pastel' },
  { id: 'pastel_turquoise_balloon', label: 'Turquoise', group: 'Pastel' },
  { id: 'pastel_lime_green_balloon', label: 'Lime green', group: 'Pastel' },
  { id: 'pastel_cornflower_blue_balloon', label: 'Cornflower blue', group: 'Pastel' },
  { id: 'pastel_night_blue_balloon', label: 'Night blue', group: 'Pastel' },
  { id: 'pastel_bright_yellow_balloon', label: 'Bright yellow', group: 'Pastel' },
  { id: 'pastel_light_green_balloon', label: 'Light green', group: 'Pastel' },
  { id: 'pastel_bright_green_balloon', label: 'Bright green', group: 'Pastel' },
  { id: 'pastel_royal_blue_balloon', label: 'Royal blue', group: 'Pastel' },
  { id: 'pastel_black_balloon', label: 'Black', group: 'Pastel' },
  { id: 'pastel_wild_pigeon_balloon', label: 'Wild pigeon', group: 'Pastel' },
  { id: 'pastel_royal_lilac_balloon', label: 'Royal lilac', group: 'Pastel' },
  { id: 'pastel_cocoa_brown_balloon', label: 'Cocoa brown', group: 'Pastel' },
  { id: 'pastel_aquamarine_balloon', label: 'Aquamarine', group: 'Pastel' },
  { id: 'pastel_baby_blue_balloon', label: 'Baby blue', group: 'Pastel' },
  { id: 'pastel_blue_balloon', label: 'Blue', group: 'Pastel' },
  { id: 'pastel_caramel_balloon', label: 'Caramel', group: 'Pastel' },
  { id: 'pastel_green_balloon', label: 'Green', group: 'Pastel' },
  { id: 'pastel_carribean_blue_balloon', label: 'Caribbean blue', group: 'Pastel' },
  { id: 'pastel_navy_blue_balloon', label: 'Navy blue', group: 'Pastel' },
  { id: 'pastel_peach_blue_balloon', label: 'Peach blush', group: 'Pastel' },
  { id: 'pastel_rosewood_balloon', label: 'Rosewood', group: 'Pastel' },
  { id: 'pastel_violet_balloon', label: 'Violet', group: 'Pastel' },
  { id: 'matte_crystal_clear_balloon', label: 'Matte crystal clear', group: 'Clear' },
  { id: 'gold_metallic_balloon', label: 'Gold', group: 'Metallic' },
  { id: 'silver_metallic_balloon', label: 'Silver', group: 'Metallic' },
  { id: 'black_metallic_balloon', label: 'Black metallic', group: 'Metallic' },
  { id: 'pearl_metallic_balloon', label: 'Pearl', group: 'Metallic' },
  { id: 'cherry_red_metallic_balloon', label: 'Cherry red', group: 'Metallic' },
  { id: 'purple_metallic_balloon', label: 'Purple', group: 'Metallic' },
  { id: 'green_metallic_balloon', label: 'Green metallic', group: 'Metallic' },
  { id: 'fuchsia_metallic_balloon', label: 'Fuchsia', group: 'Metallic' },
  { id: 'blue_metallic_balloon', label: 'Blue metallic', group: 'Metallic' },
  { id: 'pink_metallic_balloon', label: 'Pink metallic', group: 'Metallic' },
  { id: 'light_blue_metallic_balloon', label: 'Light blue metallic', group: 'Metallic' },
  { id: 'light_green_metallic_balloon', label: 'Light green metallic', group: 'Metallic' },
  { id: 'lavendel_metallic_balloon', label: 'Lavender metallic', group: 'Metallic' },
  { id: 'royal_blue_metallic_balloon', label: 'Royal blue metallic', group: 'Metallic' },
  { id: 'bright_orange_metallic_balloon', label: 'Bright orange', group: 'Metallic' },
  { id: 'lime_green_metallic_balloon', label: 'Lime green metallic', group: 'Metallic' },
  { id: 'rose_gold_metallic_balloon', label: 'Rose gold', group: 'Metallic' },
  { id: 'turquoise_metallic_balloon', label: 'Turquoise metallic', group: 'Metallic' },
  { id: 'graphite_metallic_balloon', label: 'Graphite', group: 'Metallic' },
  { id: 'colormix_balloon', label: 'Colour mix', group: 'Mixed' },
  { id: 'colormix_metallic_balloon', label: 'Colour mix metallic', group: 'Mixed' },
];

export const BALLOON_ALIASES = [
  'Printed balloons',
  'Custom balloons',
  'Logo balloons',
  'Latex balloons',
  'Branded balloons',
  'Promotional balloons',
  'Party balloons',
  'Heart balloons',
  'Biodegradable balloons',
];

export const BALLOON_FAQS = [
  {
    q: 'Is there a price on this page?',
    a: 'No. Choose the size, colour, print and quantity, and we reply with a quote. Nothing on this page is a price.',
  },
  {
    q: 'What are the balloons made from?',
    a: '1 mm latex that is biodegradable. The logo is screen printed in one colour. It is not a full-colour photo print.',
  },
  {
    q: 'What sizes can I order?',
    a: 'A 33 cm round balloon, a 44 cm heart, a 60 cm round balloon, and a 90 cm round balloon. The 33 cm and the heart take an 18 × 18 cm print. The 60 cm takes 28 × 38 cm. The 90 cm takes 29 × 42 cm.',
  },
  {
    q: 'Which colours does the heart balloon come in?',
    a: 'Red, white and baby pink. The round balloons are available in the full colour list, including metallic and clear.',
  },
  {
    q: 'Can you print both sides?',
    a: 'Yes. One side, both sides in the same colour, or a different colour on each side. Each side is still one printed colour.',
  },
  {
    q: 'What is the smallest order?',
    a: 'The 33 cm round balloon starts at 25. The heart, the 60 cm and the 90 cm start at 5. One design per order.',
  },
  {
    q: 'Can I add ribbons, sticks or a pump?',
    a: 'Yes. Ribbons are 110 cm. Sticks are 29 cm. You can add up to five electric pumps, up to five hand pumps, and up to three balloon trees.',
  },
];

function byLabel(list, label) {
  return list.find((item) => item.label === label) || list[0];
}

export function balloonSize(label) {
  return byLabel(BALLOON_SIZES, label);
}

export function balloonColoursFor(sizeLabel) {
  const size = balloonSize(sizeLabel);
  return size.heart ? BALLOON_COLOURS.filter((colour) => colour.heart) : BALLOON_COLOURS;
}

export function balloonMinQty(sizeLabel) {
  return balloonSize(sizeLabel).min;
}

export const BALLOON_FIELDS = [
  {
    key: 'material',
    label: 'Balloon',
    type: 'note',
    text: '1 mm biodegradable latex. The logo is screen printed in one colour.',
  },
  {
    key: 'size',
    label: 'Size',
    type: 'chips',
    hint: '33 cm and the heart: 18 × 18 cm print. 60 cm: 28 × 38 cm. 90 cm: 29 × 42 cm. The heart is red, white or baby pink.',
    options: BALLOON_SIZES.map((size) => size.label),
  },
  {
    key: 'colour',
    label: 'Colour',
    type: 'select',
    options: (values) => balloonColoursFor(values.size).map((colour) => ({
      value: colour.label,
      label: colour.label,
      group: colour.group,
    })),
  },
  {
    key: 'print',
    label: 'Print',
    type: 'chips',
    hint: 'One printed colour. Both sides can use the same colour, or a different colour on each side.',
    options: BALLOON_PRINT.map((item) => item.label),
  },
  {
    key: 'extra',
    label: 'Supplied with',
    type: 'chips',
    options: BALLOON_EXTRAS.map((item) => item.label),
  },
  { key: 'electricPump', label: 'Electric pumps', type: 'chips', options: BALLOON_PUMP_COUNTS },
  { key: 'handPump', label: 'Hand pumps', type: 'chips', options: BALLOON_PUMP_COUNTS },
  { key: 'tree', label: 'Balloon trees', type: 'chips', options: BALLOON_TREES },
  {
    key: 'qty',
    label: 'Quantity',
    type: 'qty',
    min: (values) => balloonMinQty(values.size),
    hint: '33 cm starts at 25. The heart, 60 cm and 90 cm start at 5. One design per order.',
  },
  {
    key: 'note',
    label: 'Wording',
    type: 'textarea',
    hint: 'The words or logo, and anything else we should know. Optional.',
  },
];

function wholeNumber(value, fallback) {
  const number = Math.round(Number(value));
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

export function buildBalloonQuoteLine(catalogItem, options = {}) {
  const size = balloonSize(options.size);
  const colours = balloonColoursFor(size.label);
  const colour = colours.find((item) => item.label === options.colour) || colours[0];
  const print = byLabel(BALLOON_PRINT, options.print);
  const extra = byLabel(BALLOON_EXTRAS, options.extra);
  const qty = Math.max(size.min, wholeNumber(options.qty, size.min));
  const pumps = [];
  if (options.electricPump && options.electricPump !== 'None') pumps.push(`${options.electricPump} electric pump${options.electricPump === '1' ? '' : 's'}`);
  if (options.handPump && options.handPump !== 'None') pumps.push(`${options.handPump} hand pump${options.handPump === '1' ? '' : 's'}`);
  if (options.tree && options.tree !== 'None') pumps.push(`${options.tree} balloon tree${options.tree === '1' ? '' : 's'}`);
  const note = String(options.note || '').replace(/\s+/g, ' ').trim().slice(0, 140);
  const summary = [
    `${size.label}, ${size.print}`,
    colour.label,
    print.label,
    extra.label,
    ...pumps,
    note,
  ].filter(Boolean).join(' · ');
  const spec = [size.id, colour.id, print.id, extra.id, options.electricPump || 'None', options.handPump || 'None', options.tree || 'None', qty, note].join('|');

  return {
    moduleId: 'printed-balloons',
    productId: `printed-balloons|${spec}`,
    name: `Printed balloons — ${size.label}`,
    href: catalogItem?.href || BALLOON_PATH,
    image: catalogItem?.image || BALLOON_IMAGES[0]?.src || null,
    images: catalogItem?.images || BALLOON_IMAGES.map((item) => item.src),
    qty,
    unitPrice: null,
    lineTotal: null,
    summary,
    options: {
      sku: BALLOON_SKU,
      size: size.label,
      sizeId: size.id,
      colour: colour.label,
      colourId: colour.id,
      print: print.label,
      printId: print.id,
      extra: extra.label,
      extraId: extra.id,
      electricPump: options.electricPump || 'None',
      handPump: options.handPump || 'None',
      tree: options.tree || 'None',
      qty,
      note,
      material: '1 mm biodegradable latex',
    },
    fingerprint: `printed-balloons|${spec}`,
  };
}
