/**
 * Printed beer mats. Options follow the Print.com beer-mats product.
 * 580 gsm absorbent board, 1.4 mm, with 3 mm bleed.
 * No public prices. A quote is sent after the options are chosen.
 * Photos are added in BEER_MAT_IMAGES when they are ready.
 */

export const BEER_MAT_ID = 'beer-mats-ireland';
export const BEER_MAT_PATH = '/beer-mats-ireland';
export const BEER_MAT_SKU = 'beer-mats';
export const BEER_MAT_BOARD = '580 gsm beer mat board, 1.4 mm';

/** Drop files in public/images/products/beer-mats/ and list them here. */
export const BEER_MAT_IMAGES = [];

export const BEER_MAT_QTY = [500, 1000, 1500, 2000, 2500, 5000, 7500, 10000];

export const BEER_MAT_SIZES = [
  { id: '93_x_93_mm', shape: 'square_beer', label: 'Square 93 mm', detail: 'Rounded corners.', foil: true, sealed: true },
  { id: '100_mm_circle', shape: 'circle_beer', label: 'Round 100 mm', detail: 'A round mat.', foil: true, sealed: true },
  { id: '103_mm_circle', shape: 'circle_beer', label: 'Round 103 mm', detail: 'A round mat.', foil: true, sealed: true },
  { id: '107_mm_circle', shape: 'circle_beer', label: 'Round 107 mm', detail: 'A round mat.', foil: true, sealed: true },
  { id: 'oval_beer', shape: 'oval_beer', label: 'Oval 125 × 95 mm', detail: 'Wider than it is tall.', foil: true, sealed: true },
  { id: 'heart_beer_mat', shape: 'heart_beer', label: 'Heart 118 × 117 mm', detail: 'A heart.', foil: true, sealed: true },
  { id: 'double_circle_beer_mat', shape: 'double_circle_beer', label: 'Double circle 160 × 90 mm', detail: 'Two circles joined.', foil: true, sealed: true },
  { id: 'modern_beer_mat', shape: 'modern_beer', label: 'Modern 100 × 100 mm', detail: 'A shaped square.', foil: true, sealed: true },
  { id: 'bottle_cap_beer_mat', shape: 'bottle_cap_contour_beer', label: 'Bottle cap 100 × 100 mm', detail: 'Cut to a bottle-cap outline.', foil: true, sealed: true },
  { id: '85_x_55_mm_rectangle', shape: 'square_beer', label: '85 × 55 mm', detail: 'Square corners. Supplied loose, with no foil.', foil: false, sealed: false },
  { id: '85_x_55_mm_rounded_corners', shape: 'square_beer', label: '85 × 55 mm, rounded corners', detail: 'Supplied loose, with no foil.', foil: false, sealed: false },
  { id: 'custom', shape: 'custom_shape', label: 'Custom shape', detail: '50 to 300 mm each way. Supplied loose, with no foil.', foil: false, sealed: false, custom: true },
];

export const BEER_MAT_PRINT = [
  { id: '40', label: 'One side' },
  { id: '44', label: 'Both sides' },
];

export const BEER_MAT_PACKING = [
  { id: 'wrapped_sealing', label: 'Shrink wrapped, 100 per pack' },
  { id: 'none_sealing', label: 'Loose' },
];

export const BEER_MAT_FOIL = [
  { id: 'none', label: 'No foil' },
  { id: 'hotfoil_gold', label: 'Gold foil' },
  { id: 'hotfoil_silver', label: 'Silver foil' },
];

export const BEER_MAT_ALIASES = [
  'Printed beer mats',
  'Custom beer mats',
  'Bar mats',
  'Pub mats',
  'Drink mats',
  'Logo beer mats',
  'Square beer mats',
  'Round beer mats',
  'Heart beer mats',
  'Bottle cap beer mats',
];

export const BEER_MAT_FAQS = [
  {
    q: 'Is there a price on this page?',
    a: 'No. Choose the shape, the print and the quantity, and we reply with a quote. Nothing on this page is a price.',
  },
  {
    q: 'What are the beer mats made from?',
    a: '580 gsm absorbent beer-mat board, 1.4 mm thick. The print is full colour. Leave 3 mm of bleed on the artwork.',
  },
  {
    q: 'How is this different from the round 9 × 9 cm coaster?',
    a: 'The coaster page is one round size, 9 × 9 cm, on 8 ply board, from 50. These beer mats are the thicker 1.4 mm board, in more shapes, from 500.',
  },
  {
    q: 'Which shapes can take gold or silver foil?',
    a: 'Foil is on the front, and only when the mats are shrink wrapped in packs of 100. That is the square, round, oval, heart, double circle, modern and bottle-cap shapes. The 85 × 55 mm mats and a custom shape are supplied loose, with no foil.',
  },
  {
    q: 'What quantities can I order?',
    a: '500, 1,000, 1,500, 2,000, 2,500, 5,000, 7,500 or 10,000. Up to 50 different designs can go in one order. Say how many in the wording box.',
  },
  {
    q: 'Can you print both sides?',
    a: 'Yes. Full colour on one side, or full colour on both sides.',
  },
];

export function beerMatSize(label) {
  return BEER_MAT_SIZES.find((size) => size.label === label) || BEER_MAT_SIZES[0];
}

export function beerMatPackingOptions(sizeLabel) {
  const size = beerMatSize(sizeLabel);
  return size.sealed ? BEER_MAT_PACKING.map((item) => item.label) : ['Loose'];
}

export function beerMatFoilOptions(sizeLabel, packingLabel) {
  const size = beerMatSize(sizeLabel);
  const sealed = size.foil && packingLabel !== 'Loose';
  return sealed ? BEER_MAT_FOIL.map((item) => item.label) : ['No foil'];
}

export function formatBeerQty(value) {
  return Number(value).toLocaleString('en-IE');
}

function parseQty(value) {
  const number = Number(String(value || '').replace(/,/g, ''));
  return Number.isFinite(number) ? number : NaN;
}

function nearestQty(value) {
  const number = parseQty(value);
  if (!Number.isFinite(number)) return BEER_MAT_QTY[0];
  return BEER_MAT_QTY.reduce((best, step) => (
    Math.abs(step - number) < Math.abs(best - number) ? step : best
  ));
}

export const BEER_MAT_FIELDS = [
  {
    key: 'board',
    label: 'Board',
    type: 'note',
    text: '580 gsm absorbent board, 1.4 mm. Full colour. 3 mm bleed.',
  },
  {
    key: 'size',
    label: 'Shape',
    type: 'chips',
    hint: '85 × 55 mm and a custom shape are supplied loose, with no foil.',
    options: BEER_MAT_SIZES.map((size) => size.label),
  },
  {
    key: 'print',
    label: 'Print',
    type: 'chips',
    options: BEER_MAT_PRINT.map((item) => item.label),
  },
  {
    key: 'packing',
    label: 'Packing',
    type: 'chips',
    options: (values) => beerMatPackingOptions(values.size),
  },
  {
    key: 'foil',
    label: 'Foil on the front',
    type: 'chips',
    hideWhenSingle: true,
    hint: 'Gold or silver foil is only available on shrink-wrapped mats.',
    options: (values) => beerMatFoilOptions(values.size, values.packing),
  },
  {
    key: 'customSize',
    label: 'Custom size',
    type: 'dimensions',
    unit: 'mm',
    crossLabel: 'Height',
    whenCustom: true,
    widthMin: 50,
    lengthMin: 50,
    widthMax: 300,
    lengthMax: 300,
    hint: 'Width and height, 50 to 300 mm.',
  },
  {
    key: 'qty',
    label: 'Quantity',
    type: 'chips',
    options: BEER_MAT_QTY.map((qty) => ({ value: String(qty), label: formatBeerQty(qty) })),
  },
  {
    key: 'note',
    label: 'Wording',
    type: 'textarea',
    hint: 'Logo, wording, or how many designs (up to 50). Optional.',
  },
];

export function buildBeerMatQuoteLine(catalogItem, options = {}) {
  const size = beerMatSize(options.size);
  const packingLabel = beerMatPackingOptions(size.label).includes(options.packing)
    ? options.packing
    : beerMatPackingOptions(size.label)[0];
  const packing = BEER_MAT_PACKING.find((item) => item.label === packingLabel) || BEER_MAT_PACKING[1];
  const foilLabel = beerMatFoilOptions(size.label, packing.label).includes(options.foil)
    ? options.foil
    : 'No foil';
  const foil = BEER_MAT_FOIL.find((item) => item.label === foilLabel) || BEER_MAT_FOIL[0];
  const print = BEER_MAT_PRINT.find((item) => item.label === options.print) || BEER_MAT_PRINT[0];
  const qty = nearestQty(options.qty);
  const width = size.custom ? Math.round(Number(options.width) || 0) : 0;
  const height = size.custom ? Math.round(Number(options.length) || 0) : 0;
  const custom = size.custom && width && height ? `${width} × ${height} mm` : '';
  const note = String(options.note || '').replace(/\s+/g, ' ').trim().slice(0, 140);
  const summary = [
    size.label,
    custom,
    print.label,
    packing.label,
    foil.id === 'none' ? '' : foil.label,
    BEER_MAT_BOARD,
    note,
  ].filter(Boolean).join(' · ');
  const spec = [size.id, custom, print.id, packing.id, foil.id, qty, note].join('|');

  return {
    moduleId: 'beer-mats',
    productId: `beer-mats|${spec}`,
    name: `Printed beer mats — ${size.label}`,
    href: catalogItem?.href || BEER_MAT_PATH,
    image: catalogItem?.image || BEER_MAT_IMAGES[0]?.src || null,
    images: catalogItem?.images || BEER_MAT_IMAGES.map((item) => item.src),
    qty,
    unitPrice: null,
    lineTotal: null,
    summary,
    options: {
      sku: BEER_MAT_SKU,
      size: size.label,
      sizeId: size.id,
      shapeId: size.shape,
      print: print.label,
      printId: print.id,
      packing: packing.label,
      packingId: packing.id,
      foil: foil.label,
      foilId: foil.id,
      width: width || '',
      length: height || '',
      qty: formatBeerQty(qty),
      note,
      material: BEER_MAT_BOARD,
    },
    fingerprint: `beer-mats|${spec}`,
  };
}
