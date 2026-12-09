import { clothingProducts } from './clothing-products';
import products from './products';
import {
  BUSINESS_CARD_DELIVERY_OPTIONS,
  BUSINESS_CARD_GSM,
  BUSINESS_CARD_QUANTITY_OPTIONS,
  BUSINESS_CARD_SIZE,
  getBusinessCardTier,
  parseBusinessCardQty,
} from './business-cards-options';
import {
  GARMENT_PRICING,
  MIN_QTY,
  PRINT_COMBOS,
  colourRangesForGarment,
  pricePerPiece,
} from './clothing-pricing';
import { LUXURY_TISSUE_HREF, LUXURY_TISSUE_ID, repriceTissueLine } from './luxury-tissue-paper';
import { COASTER_BOARD, COASTER_SIDES, COASTER_SIZES, PRINTED_COASTER_MIN } from './coasters-options';
import { COCKTAIL_NAPKIN_PRODUCT } from './cocktail-napkins';
import { PRINTED_NAPKIN_MIN, PRINTED_NAPKIN_PRINT, PRINTED_NAPKIN_SIZES, SHOW_PRINTED_NAPKIN_PRICES, getNapkinLineTotal, getNapkinUnitPrice } from './printed-napkins';
import { UK_DELIVERY_EMAIL_BLOCK, isUkDeliveryQuote } from './napkin-uk';
import { POCKET_NAPKIN_MIN, getPocketNapkinLineTotal, pocketQuantity } from './pocket-napkins';
import { buildPopupWallQuoteLine } from './popup-walls';
import { ZIPPER_FAMILIES, buildZipperWallQuoteLine, zipperFromPrice } from './zipper-walls';
import { buildLedFrameQuoteLine, ledFrameFromPrice } from './led-frames';
import { buildInhakerQuoteLine, inhakerFromPrice } from './inhaker-stands';
import { beachFlagFromPrice, buildBeachFlagQuoteLine } from './beach-flags';
import { buildVinylLetterQuoteLine, vinylLetterFromPrice } from './vinyl-cut-letters';
import { buildBrownFlatHandleQuoteLine, brownFlatHandleFromPrice } from './brown-flat-handle-bags';
import {
  PRINTED_BAGASSE_BOXES,
  PRINTED_BAGASSE_GALLERY,
  buildPrintedBagasseQuoteLine,
  printedBagassePath,
  printedBagasseUnitPrice,
} from './printed-bagasse-boxes';
import { ROPE_BAG_ID, ROPE_BAG_PATH, buildRopeBagQuoteLine, ropeBagFromPrice } from './luxury-rope-handle-bags';
import { RIBBON_ID, RIBBON_PATH, buildRibbonQuoteLine, repriceRibbonOrders, ribbonFromPrice } from './ribbons';
import { WEDDING_PRODUCTS, weddingBoardSizeError, weddingModuleFields } from './wedding-products';
import {
  SHOP_SIGN_FIXINGS,
  SHOP_SIGN_ID,
  SHOP_SIGN_IMAGE,
  SHOP_SIGN_MATERIALS,
  SHOP_SIGN_PATH,
  SHOP_SIGN_SIDES,
  SHOP_SIGN_TYPES,
} from './shop-signs';
import { BALLOON_FIELDS, BALLOON_ID, BALLOON_PATH, buildBalloonQuoteLine } from './printed-balloons';
import { BEER_MAT_FIELDS, BEER_MAT_ID, BEER_MAT_PATH, buildBeerMatQuoteLine } from './beer-mats';

function productMedia(id, href, fallbackImage) {
  const match = products.find((item) => item.id === id || item.url === href);
  const images = [];
  if (Array.isArray(match?.images)) images.push(...match.images.filter(Boolean));
  if (match?.imageSrc && !images.includes(match.imageSrc)) images.unshift(match.imageSrc);
  if (fallbackImage && !images.includes(fallbackImage)) images.unshift(fallbackImage);
  const unique = [...new Set(images)];
  return { image: unique[0] || null, images: unique };
}

function withMedia(entry) {
  return { ...entry, ...productMedia(entry.id, entry.href, entry.image) };
}

/** Every catalog item that already has a quote builder on its page. */
export const QUOTE_CATALOG = [
  ...clothingProducts.map((product) =>
    withMedia({
      id: product.id,
      name: product.name,
      href: product.url || `/clothing/${product.id}`,
      image: product.imageSrc,
      images: product.images,
      price: product.price,
      moduleId: 'clothing',
      configurable: true,
      group: 'Clothing',
    })
  ),
  withMedia({
    id: LUXURY_TISSUE_ID,
    name: 'Luxury Tissue Paper',
    href: LUXURY_TISSUE_HREF,
    image: '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-blue.jpg',
    moduleId: 'luxury-tissue',
    configurable: true,
    group: 'Branded Items',
    price: '€29.99 + VAT / 480 sheets',
  }),
  withMedia({
    id: RIBBON_ID,
    name: 'Custom Printed Ribbon',
    href: RIBBON_PATH,
    moduleId: 'ribbons',
    configurable: true,
    group: 'Retail Packaging',
    price: `From €${ribbonFromPrice().toFixed(2)} ex VAT`,
  }),
  withMedia({ id: 'printed-flat-handle-bags-ireland', name: 'Brown Flat Handle Printed Bags', href: '/printed-flat-handle-bags-ireland', moduleId: 'brown-flat-handle', configurable: true, group: 'Packaging', price: `From €${brownFlatHandleFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: ROPE_BAG_ID, name: 'Luxury Rope Handle Bags', href: ROPE_BAG_PATH, moduleId: 'luxury-rope-bags', configurable: true, group: 'Packaging', price: `From €${ropeBagFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: 'custom-pizza-boxes-ireland', name: 'Custom Pizza Boxes', href: '/custom-pizza-boxes-ireland', moduleId: 'pizza-boxes', configurable: false, group: 'Packaging', price: 'From 500 units' }),
  ...PRINTED_BAGASSE_BOXES.map((box) => withMedia({
    id: box.catalogId,
    name: box.name,
    href: printedBagassePath(box),
    image: box.image,
    images: PRINTED_BAGASSE_GALLERY.map((item) => item.src),
    moduleId: 'printed-bagasse',
    sizeId: box.id,
    configurable: true,
    group: 'Packaging',
    price: `€${printedBagasseUnitPrice(box, 100).toFixed(2)} ex VAT at 100`,
  })),
  withMedia({ id: 'greaseproof-sheets-ireland', name: 'Greaseproof Sheets', href: '/greaseproof-sheets-ireland', moduleId: 'greaseproof', configurable: false, group: 'Packaging' }),
  withMedia({ id: 'labels-on-a-roll', name: 'Labels on a Roll', href: '/labels-on-a-roll', moduleId: 'labels', configurable: false, group: 'Stickers & Labels' }),
  withMedia({ id: 'vinyl-stickers', name: 'Vinyl Stickers', href: '/vinyl-stickers', moduleId: 'vinyl-stickers', configurable: false, group: 'Stickers & Labels' }),
  withMedia({ id: 'vinyl-cut-letters-ireland', name: 'Vinyl Cut Letters', href: '/vinyl-cut-letters-ireland', moduleId: 'vinyl-cut-letters', configurable: true, group: 'Stickers & Labels', price: `From €${vinylLetterFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: 'roll-up-banners-ireland', name: 'Roll-Up Banners', href: '/roll-up-banners-ireland', moduleId: 'roll-up-banners', configurable: false, group: 'Banners, Stands and Frames' }),
  withMedia({ id: 'extra-wide-roll-up-banners-ireland', name: 'Extra-Wide Roll-Ups', href: '/extra-wide-roll-up-banners-ireland', moduleId: 'extra-wide-roll-ups', configurable: false, group: 'Banners, Stands and Frames' }),
  withMedia({ id: 'fabric-banner-stands-ireland', name: 'Fabric Banner Stands', href: '/fabric-banner-stands-ireland', moduleId: 'fabric-banner-stands', configurable: true, group: 'Banners, Stands and Frames', price: 'Contact for quote' }),
  withMedia({ id: 'curved-banner-stands-ireland', name: 'Curved Banner Stands', href: '/curved-banner-stands-ireland', moduleId: 'curved-banner-stands', configurable: true, group: 'Banners, Stands and Frames', price: 'Contact for quote' }),
  withMedia({ id: 'pop-up-walls-ireland', name: 'Pop-up Display Stands', href: '/pop-up-walls-ireland', moduleId: 'popup-walls', configurable: true, group: 'Banners, Stands and Frames', price: 'From €511.65 ex VAT' }),
  ...ZIPPER_FAMILIES.map((family) => withMedia({
    id: family.id,
    name: family.name,
    href: family.path,
    moduleId: 'zipper-walls',
    configurable: true,
    group: 'Banners, Stands and Frames',
    price: `From €${zipperFromPrice(family.id).toFixed(2)} ex VAT`,
  })),
  withMedia({ id: 'freestanding-led-frames-ireland', name: 'Freestanding LED Frames', href: '/freestanding-led-frames-ireland', moduleId: 'led-frames', configurable: true, group: 'Banners, Stands and Frames', price: `From €${ledFrameFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: 'inhaker-stands-ireland', name: 'Exhibition Walls', href: '/inhaker-stands-ireland', moduleId: 'inhaker-stands', configurable: true, group: 'Banners, Stands and Frames', price: `From €${inhakerFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: 'stage-backdrop-banners-ireland', name: 'Stage Backdrop Banners', href: '/stage-backdrop-banners-ireland', moduleId: 'stage-backdrops', configurable: false, group: 'Banners, Stands and Frames' }),
  withMedia({ id: 'vinyl-banners', name: 'Vinyl Banners', href: '/vinyl-banners', moduleId: 'vinyl-banners', configurable: false, group: 'Banners, Stands and Frames' }),
  withMedia({ id: 'custom-table-covers', name: 'Custom Table Covers', href: '/custom-table-covers-ireland', moduleId: 'table-covers', configurable: true, group: 'Banners, Stands and Frames', price: 'Contact for quote', image: '/images/table-covers/custom-table-cover-ireland.jpg' }),
  withMedia({ id: 'beach-flags-ireland', name: 'Beach Flags', href: '/beach-flags-ireland', moduleId: 'beach-flags', configurable: true, group: 'Flags', price: `From €${beachFlagFromPrice().toFixed(2)} ex VAT` }),
  withMedia({ id: 'custom-printed-flags-ireland', name: 'Custom Printed Flags', href: '/custom-printed-flags-ireland', moduleId: 'flags', configurable: false, group: 'Flags' }),
  withMedia({ id: 'posters', name: 'Posters', href: '/posters', moduleId: 'posters', configurable: false, group: 'Wide Format' }),
  withMedia({
    id: SHOP_SIGN_ID,
    name: 'Signboards and Shop Signs',
    href: SHOP_SIGN_PATH,
    image: SHOP_SIGN_IMAGE,
    moduleId: 'shop-signs',
    configurable: true,
    group: 'Signboards and Shop Signs',
  }),
  withMedia({ id: 'foamex-boards', name: 'Foamex Boards', href: '/foamex-boards', moduleId: 'foamex', configurable: false, group: 'Boards' }),
  withMedia({ id: 'correx-boards', name: 'Correx Boards', href: '/correx-boards', moduleId: 'correx', configurable: false, group: 'Boards' }),
  withMedia({ id: 'premium-leaflets-ireland', name: 'Premium Leaflets', href: '/premium-leaflets-ireland', moduleId: 'leaflets', configurable: false, group: 'Print' }),
  withMedia({ id: 'business-cards-ireland', name: 'Business Cards', href: '/business-cards-ireland', moduleId: 'business-cards', configurable: false, group: 'Print', price: 'From €35' }),
  withMedia({ id: 'printed-coasters-ireland', name: 'Printed Coasters', href: '/printed-coasters-ireland', moduleId: 'printed-coasters', configurable: false, group: 'Print' }),
  withMedia({ id: BEER_MAT_ID, name: 'Printed Beer Mats', href: BEER_MAT_PATH, moduleId: 'beer-mats', configurable: true, group: 'Print' }),
  withMedia({ id: BALLOON_ID, name: 'Printed Balloons', href: BALLOON_PATH, moduleId: 'printed-balloons', configurable: true, group: 'Print' }),
  ...WEDDING_PRODUCTS.map((product) =>
    withMedia({
      id: product.id,
      name: product.name,
      href: product.path,
      image: product.gallery[0]?.web || null,
      moduleId: product.moduleId,
      configurable: false,
      group: 'Wedding',
    })
  ),
  withMedia({
    id: 'premium-linen-feel-napkins',
    name: 'Custom Printed Napkins',
    href: '/custom-printed-napkins',
    moduleId: 'printed-napkins',
    configurable: false,
    group: 'Napkins',
    price: 'Priced on request',
  }),
  withMedia({
    id: 'pocket-napkins',
    name: 'Pocket Napkins',
    href: '/pocket-napkins-ireland',
    image: '/images/pocket-napkins/pocket-napkin-riverdale-christmas-ireland.jpg',
    moduleId: 'pocket-napkins',
    configurable: false,
    group: 'Napkins',
    price: 'Priced on request',
  }),
  withMedia({
    id: COCKTAIL_NAPKIN_PRODUCT.id,
    name: COCKTAIL_NAPKIN_PRODUCT.name,
    href: COCKTAIL_NAPKIN_PRODUCT.path,
    image: COCKTAIL_NAPKIN_PRODUCT.gallery[0]?.web || null,
    moduleId: COCKTAIL_NAPKIN_PRODUCT.moduleId,
    configurable: false,
    group: 'Napkins',
  }),
  withMedia({
    id: 'cocktail-napkins',
    name: 'Cocktail Napkins',
    href: '/products/cocktail-napkins',
    moduleId: 'cocktail-napkin-print',
    configurable: false,
    group: 'Napkins',
  }),
  withMedia({ id: 'rubber-stamps-ireland', name: 'Rubber Stamps', href: '/rubber-stamps', moduleId: 'rubber-stamps', configurable: false, group: 'Stamps' }),
];

export function resolveQuoteImage(item) {
  if (item?.image) return item.image;
  return getQuoteCatalogItem(item?.productId)?.image || null;
}

export const QUOTE_GROUPS = [...new Set(QUOTE_CATALOG.map((item) => item.group))];

export function getQuoteCategories() {
  const groups = QUOTE_GROUPS.map((name) => {
    const items = QUOTE_CATALOG.filter((item) => item.group === name);
    return {
      id: name,
      name,
      count: items.length,
      image: items[0]?.image || null,
      thumbs: items.map((item) => item.image).filter(Boolean).slice(0, 4),
    };
  });

  return [
    {
      id: 'All',
      name: 'All products',
      count: QUOTE_CATALOG.length,
      image: QUOTE_CATALOG[0]?.image || null,
      thumbs: groups.map((group) => group.image).filter(Boolean).slice(0, 4),
    },
    ...groups,
  ];
}

export function getQuoteCatalogItem(id) {
  return QUOTE_CATALOG.find((item) => item.id === id);
}

const DIMENSIONS_MM = { key: 'size', label: 'Size', type: 'dimensions', unit: 'mm' };
const DIMENSIONS_CM = { key: 'size', label: 'Size', type: 'dimensions', unit: 'cm' };
const DIMENSIONS_MM_IF_CUSTOM = { ...DIMENSIONS_MM, whenCustom: true };
const DIMENSIONS_CM_IF_CUSTOM = { ...DIMENSIONS_CM, whenCustom: true };

export const GENERIC_MODULE_FIELDS = {
  'pizza-boxes': [
    { key: 'sizePreset', label: 'Box size', type: 'chips', options: ['10 inch', '12 inch', '14 inch', 'Custom'] },
    { key: 'print', label: 'Print', type: 'chips', options: ['1 colour', '2 colour', 'Full colour'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 500 },
  ],
  bagasse: [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['Small', 'Regular', 'Large', 'Custom'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 250 },
  ],
  greaseproof: [
    { key: 'sizePreset', label: 'Sheet size', type: 'chips', options: ['A4', '300×300 mm', 'Custom'] },
    { key: 'print', label: 'Print', type: 'chips', options: ['1 colour', 'Full colour'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 500 },
  ],
  labels: [
    { key: 'shape', label: 'Shape', type: 'chips', options: ['Circle', 'Rectangle', 'Oval', 'Custom'] },
    DIMENSIONS_MM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 250 },
  ],
  'vinyl-stickers': [
    { key: 'finish', label: 'Finish', type: 'chips', options: ['Gloss', 'Matt', 'Transparent'] },
    DIMENSIONS_MM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 50 },
  ],
  'vinyl-banners': [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['2×4 ft', '3×6 ft', '4×8 ft', '5×10 ft', 'Custom'] },
    DIMENSIONS_CM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'table-covers': [
    {
      key: 'sizePreset',
      label: 'Size',
      type: 'chips',
      hint: 'Choose a standard size, or Custom to type your own. Use one, not both.',
      options: ['1.2 × 0.6 m', '1.8 × 0.75 m', '2.4 × 0.75 m', '3 × 1.5 m', '6 × 1.5 m', 'Custom'],
    },
    {
      key: 'size',
      label: 'Your size',
      type: 'dimensions',
      unit: 'm',
      whenCustom: true,
      widthMax: 1.5,
      lengthMax: 6,
      hint: 'Width up to 1.5 m. Length up to 6 m.',
    },
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'roll-up-banners': [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['850×2000 mm', '1000×2000 mm', 'Custom'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'extra-wide-roll-ups': [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['1200 mm', '1500 mm', '2000 mm', 'Custom'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'fabric-banner-stands': [
    { key: 'kit', label: 'Kit', type: 'chips', options: ['Complete set (frame + graphic)', 'Graphic only'] },
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['250 × 228 cm', '300 × 230 cm', '400 × 230 cm', '500 × 230 cm', '600 × 230 cm', 'Custom'] },
    { key: 'print', label: 'Print', type: 'chips', options: ['Single-sided', 'Double-sided'] },
    DIMENSIONS_CM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'curved-banner-stands': [
    { key: 'kit', label: 'Kit', type: 'chips', options: ['Complete set (frame + graphic)', 'Print only'] },
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['300 × 230 cm', '400 × 230 cm', '500 × 230 cm', 'Custom'] },
    { key: 'print', label: 'Print', type: 'chips', options: ['Single-sided', 'Double-sided'] },
    DIMENSIONS_CM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'stage-backdrops': [
    DIMENSIONS_CM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  flags: [
    { key: 'sizePreset', label: 'Flag size', type: 'chips', options: ['Small', 'Medium', 'Large', 'Custom'] },
    DIMENSIONS_CM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  posters: [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['A3', 'A2', 'A1', 'A0', 'Custom'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  'shop-signs': [
    {
      key: 'signType',
      label: 'Sign',
      type: 'chips',
      hint: 'Pick the closest type. Choose Not sure if you only know the size.',
      options: SHOP_SIGN_TYPES.map((type) => type.label),
    },
    { key: 'material', label: 'Material', type: 'chips', options: SHOP_SIGN_MATERIALS },
    { key: 'sides', label: 'Print', type: 'chips', options: SHOP_SIGN_SIDES },
    { key: 'fixing', label: 'Fixing', type: 'chips', options: SHOP_SIGN_FIXINGS },
    {
      key: 'size',
      label: 'Size',
      type: 'dimensions',
      unit: 'cm',
      crossLabel: 'Height',
      hint: 'Width and height of the whole sign, in centimetres. For letters, measure the whole word.',
    },
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
    {
      key: 'wording',
      label: 'Wording',
      type: 'textarea',
      hint: 'Shop name, or anything else we should know. Optional.',
    },
  ],
  foamex: [
    { key: 'thickness', label: 'Thickness', type: 'chips', options: ['3 mm', '5 mm', '10 mm'] },
    DIMENSIONS_MM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  correx: [
    { key: 'thickness', label: 'Thickness', type: 'chips', options: ['3 mm', '4 mm', '5 mm'] },
    DIMENSIONS_MM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  leaflets: [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: ['A6', 'A5', 'A4', 'Custom'] },
    DIMENSIONS_MM_IF_CUSTOM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 250 },
  ],
  'printed-napkins': [
    { key: 'sizePreset', label: 'Size', type: 'chips', options: PRINTED_NAPKIN_SIZES.map((size) => size.chip) },
    { key: 'print', label: 'Print', type: 'chips', options: PRINTED_NAPKIN_PRINT },
    { key: 'qty', label: 'Quantity', type: 'qty', min: PRINTED_NAPKIN_MIN },
  ],
  'pocket-napkins': [
    { key: 'print', label: 'Print', type: 'chips', options: PRINTED_NAPKIN_PRINT },
    { key: 'qty', label: 'Quantity', type: 'qty', min: POCKET_NAPKIN_MIN },
  ],
  'cocktail-napkin-print': [
    { key: 'sizePreset', label: 'Napkin', type: 'chips', options: ['10 × 10 cm closed'] },
    { key: 'open', label: 'Open size', type: 'chips', options: ['20 × 40 cm'] },
    { key: 'paper', label: 'Paper', type: 'chips', options: ['White'] },
    { key: 'print', label: 'Print', type: 'chips', options: ['Custom print'] },
    { key: 'qty', label: 'Quantity', type: 'qty', min: 50 },
  ],
  'printed-coasters': [
    { key: 'sizePreset', label: 'Coaster', type: 'chips', options: COASTER_SIZES.map((size) => size.chip) },
    { key: 'sides', label: 'Print', type: 'chips', options: COASTER_SIDES },
    { key: 'board', label: 'Board', type: 'chips', options: [COASTER_BOARD] },
    { key: 'colour', label: 'Colour', type: 'chips', options: ['Full colour'] },
    { key: 'qty', label: 'Quantity', type: 'qty', min: PRINTED_COASTER_MIN },
  ],
  'beer-mats': BEER_MAT_FIELDS,
  'printed-balloons': BALLOON_FIELDS,
  'business-cards': [
    { key: 'spec', label: 'Size & stock', type: 'note', text: `${BUSINESS_CARD_SIZE} · ${BUSINESS_CARD_GSM}` },
    { key: 'quantity', label: 'Quantity', type: 'chips', options: BUSINESS_CARD_QUANTITY_OPTIONS },
    { key: 'delivery', label: 'Delivery', type: 'chips', options: BUSINESS_CARD_DELIVERY_OPTIONS },
  ],
  'rubber-stamps': [
    { key: 'type', label: 'Stamp type', type: 'chips', options: ['Self-inking', 'Traditional', 'Date stamp'] },
    DIMENSIONS_MM,
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ],
  ...Object.fromEntries(WEDDING_PRODUCTS.map((product) => [product.moduleId, weddingModuleFields(product)])),
  [COCKTAIL_NAPKIN_PRODUCT.moduleId]: weddingModuleFields(COCKTAIL_NAPKIN_PRODUCT),
};

export function getModuleFields(moduleId) {
  return GENERIC_MODULE_FIELDS[moduleId] || [
    { key: 'size', label: 'Size', type: 'dimensions', unit: 'mm' },
    { key: 'qty', label: 'Quantity', type: 'qty', min: 1 },
  ];
}

export function showsCustomDimensions(field, values = {}) {
  if (!field?.whenCustom) return true;
  const preset = `${values.sizePreset || ''} ${values.size || ''} ${values.shape || ''}`;
  return /custom/i.test(preset);
}

export function fieldOptions(field, values = {}) {
  const raw = typeof field.options === 'function' ? field.options(values) : (field.options || []);
  return raw.map((option) => (
    typeof option === 'string'
      ? { value: option, label: option, group: '' }
      : { value: option.value || option.label, label: option.label, group: option.group || '' }
  ));
}

export function quoteFieldMin(field, values = {}) {
  const min = typeof field.min === 'function' ? field.min(values) : field.min;
  return min || 1;
}

export function normalizeQuoteValues(fields, values) {
  const next = { ...values };
  fields.forEach((field) => {
    if (field.type === 'chips' || field.type === 'select') {
      const options = fieldOptions(field, next);
      if (!options.length) return;
      const match = options.find((option) => option.value === next[field.key] || String(option.value) === String(next[field.key]));
      next[field.key] = match ? match.value : options[0].value;
    }
    if (field.type === 'qty') {
      const min = quoteFieldMin(field, next);
      const current = Number(next.qty);
      if (!Number.isFinite(current) || current < min) next.qty = min;
    }
  });
  return next;
}

export function quoteOptionError(fields, values) {
  for (const field of fields) {
    if (field.type !== 'dimensions') continue;
    if (!showsCustomDimensions(field, values)) continue;
    const width = Number(values.width);
    const length = Number(values.length);
    const unit = field.unit || 'mm';
    const cross = (field.crossLabel || 'length').toLowerCase();
    if (!(width > 0) || !(length > 0)) return `Enter both width and ${cross}.`;
    if (field.widthMin != null && width < field.widthMin) {
      return `Width needs to be at least ${field.widthMin} ${unit}.`;
    }
    if (field.lengthMin != null && length < field.lengthMin) {
      return `${field.crossLabel || 'Length'} needs to be at least ${field.lengthMin} ${unit}.`;
    }
    if (field.widthMax != null && width > field.widthMax) {
      return `Width can be up to ${field.widthMax} ${unit}.`;
    }
    if (field.lengthMax != null && length > field.lengthMax) {
      return `${field.crossLabel || 'Length'} can be up to ${field.lengthMax} ${unit}.`;
    }
    if (field.sheet) {
      const sheetError = weddingBoardSizeError(width, length);
      if (sheetError) return sheetError;
    }
  }
  return '';
}

function fieldSummary(field, options) {
  if (field.type === 'qty' || field.summary === false) return null;
  if (field.type === 'dimensions') {
    if (!showsCustomDimensions(field, options)) return null;
    const width = String(options.width || '').trim();
    const length = String(options.length || '').trim();
    if (!width && !length) return null;
    const unit = field.unit || 'mm';
    if (width && length) return `${width} × ${length} ${unit}`;
    return `${width || length} ${unit}`;
  }
  return options[field.key] || null;
}

/** Napkin rates stay in the data files. While prices are hidden, quotes are priced by the team. */
export function stripPrintedNapkinPrice(line) {
  if (SHOW_PRINTED_NAPKIN_PRICES || !line) return line;
  const withheld = line.moduleId === 'printed-napkins'
    || line.moduleId === 'pocket-napkins'
    || line.options?.napkinPrice === 'cocktail'
    || line.options?.napkinPrice === 'standard';
  if (!withheld) return line;
  return { ...line, unitPrice: null, lineTotal: null };
}

function applyQuoteMarket(line, options = {}) {
  if (options.market !== 'uk') return stripPrintedNapkinPrice(line);
  const next = {
    ...line,
    currency: 'GBP',
    delivery: 'UK Delivery',
    market: 'uk',
    href: options.href || line.href,
    options: { ...(line.options || {}), market: 'uk', delivery: 'UK Delivery' },
  };
  if (SHOW_PRINTED_NAPKIN_PRICES && next.unitPrice == null && (options.napkinPrice === 'cocktail' || options.napkinPrice === 'standard')) {
    const sizeId = options.napkinPrice === 'cocktail' ? '10x10' : '10x20';
    next.unitPrice = getNapkinUnitPrice(sizeId, next.qty);
    next.lineTotal = getNapkinLineTotal(sizeId, next.qty);
  }
  return stripPrintedNapkinPrice(next);
}

export function buildCatalogQuoteLine(catalogItem, options = {}) {
  if (catalogItem.moduleId === 'popup-walls') {
    return buildPopupWallQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'ribbons') {
    return buildRibbonQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'zipper-walls') {
    return buildZipperWallQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'led-frames') {
    return buildLedFrameQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'inhaker-stands') {
    return buildInhakerQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'beach-flags') {
    return buildBeachFlagQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'vinyl-cut-letters') {
    return buildVinylLetterQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'brown-flat-handle') {
    return buildBrownFlatHandleQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'printed-bagasse') {
    return buildPrintedBagasseQuoteLine(catalogItem, {
      ...options,
      sizeId: options.sizeId || catalogItem.sizeId,
    });
  }
  if (catalogItem.moduleId === 'luxury-rope-bags') {
    return buildRopeBagQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'pocket-napkins') {
    const qty = pocketQuantity(options.qty);
    const lineTotal = SHOW_PRINTED_NAPKIN_PRICES ? getPocketNapkinLineTotal(qty) : null;
    return applyQuoteMarket({
      moduleId: catalogItem.moduleId,
      productId: catalogItem.id,
      name: catalogItem.name,
      href: catalogItem.href,
      qty,
      unitPrice: lineTotal == null ? null : lineTotal / qty,
      lineTotal,
      image: options.image || catalogItem.image || null,
      images: options.image ? [options.image] : (catalogItem.images || (catalogItem.image ? [catalogItem.image] : [])),
      summary: ['Pocket napkin', options.print || PRINTED_NAPKIN_PRINT[0], options.design].filter(Boolean).join(' · '),
      options: { ...options, qty },
      fingerprint: `${catalogItem.moduleId}|${catalogItem.id}`,
    }, options);
  }
  if (catalogItem.moduleId === 'printed-napkins') {
    const entered = Number(options.qty);
    const qty = Math.max(PRINTED_NAPKIN_MIN, Number.isFinite(entered) && entered > 0 ? Math.round(entered) : PRINTED_NAPKIN_MIN);
    const size = PRINTED_NAPKIN_SIZES.find((item) => item.chip === options.sizePreset) || PRINTED_NAPKIN_SIZES[0];
    const unit = SHOW_PRINTED_NAPKIN_PRICES ? getNapkinUnitPrice(size.id, qty) : null;
    return applyQuoteMarket({
      moduleId: catalogItem.moduleId,
      productId: catalogItem.id,
      name: catalogItem.name,
      href: catalogItem.href,
      qty,
      unitPrice: unit,
      lineTotal: SHOW_PRINTED_NAPKIN_PRICES ? getNapkinLineTotal(size.id, qty) : null,
      image: options.image || catalogItem.image || null,
      images: options.image ? [options.image] : (catalogItem.images || (catalogItem.image ? [catalogItem.image] : [])),
      summary: [size.chip, options.print || PRINTED_NAPKIN_PRINT[0], options.design].filter(Boolean).join(' · '),
      options: { ...options, qty },
      fingerprint: `${catalogItem.moduleId}|${catalogItem.id}`,
    }, options);
  }
  if (catalogItem.moduleId === 'business-cards') {
    const selectedQuantity = BUSINESS_CARD_QUANTITY_OPTIONS.find((option) => option === options.quantity)
      || BUSINESS_CARD_QUANTITY_OPTIONS.find((option) => parseBusinessCardQty(option) === parseBusinessCardQty(options.quantity))
      || BUSINESS_CARD_QUANTITY_OPTIONS[0];
    const qty = parseBusinessCardQty(selectedQuantity) || 100;
    const tier = getBusinessCardTier(qty);
    const delivery = options.delivery || BUSINESS_CARD_DELIVERY_OPTIONS[0];
    return {
      moduleId: catalogItem.moduleId,
      productId: catalogItem.id,
      name: catalogItem.name,
      href: catalogItem.href,
      image: catalogItem.image || null,
      images: catalogItem.images || (catalogItem.image ? [catalogItem.image] : []),
      qty,
      unitPrice: tier ? Math.round((tier.price / qty) * 100) / 100 : null,
      lineTotal: tier ? tier.price : null,
      summary: `${BUSINESS_CARD_SIZE} · ${BUSINESS_CARD_GSM} · ${delivery}`,
      options: {
        ...options,
        quantity: selectedQuantity,
        size: BUSINESS_CARD_SIZE,
        stock: BUSINESS_CARD_GSM,
        delivery,
      },
      fingerprint: `${catalogItem.moduleId}|${catalogItem.id}|${qty}|${delivery}`,
    };
  }

  if (catalogItem.moduleId === 'printed-balloons') {
    return buildBalloonQuoteLine(catalogItem, options);
  }
  if (catalogItem.moduleId === 'beer-mats') {
    return buildBeerMatQuoteLine(catalogItem, options);
  }

  const fields = getModuleFields(catalogItem.moduleId);
  const qtyField = fields.find((field) => field.type === 'qty');
  const minimum = qtyField?.min || 1;
  const entered = Number(options.qty);
  const qty = Math.max(minimum, Number.isFinite(entered) && entered > 0 ? Math.round(entered) : minimum);
  const summary = fields
    .map((field) => fieldSummary(field, options))
    .filter(Boolean)
    .join(' · ');

  const line = {
    moduleId: catalogItem.moduleId,
    productId: catalogItem.id,
    name: catalogItem.name,
    href: catalogItem.href,
    image: catalogItem.image || null,
    images: catalogItem.images || (catalogItem.image ? [catalogItem.image] : []),
    qty,
    unitPrice: null,
    lineTotal: null,
    summary,
    options,
    fingerprint: `${catalogItem.moduleId}|${catalogItem.id}`,
  };

  if (catalogItem.moduleId === 'shop-signs') {
    const type = options.signType || 'Shop sign';
    const spec = [
      type,
      options.material,
      options.sides,
      options.fixing,
      options.width,
      options.length,
      String(options.wording || '').trim().slice(0, 80),
    ].join('|');
    line.name = `Shop sign — ${type}`;
    line.productId = `shop-signs|${spec}`;
    line.fingerprint = `shop-signs|${spec}`;
  }

  return applyQuoteMarket(line, options);
}

export function clothingDefaults(product) {
  const colour = colourRangesForGarment(product.pricingKey)[0]?.colours[0] || null;
  return {
    colour,
    size: 'M',
    qty: MIN_QTY,
    combo: PRINT_COMBOS[0],
  };
}

export function buildClothingQuoteLine(product, overrides = {}) {
  const defaults = clothingDefaults(product);
  const colour = overrides.colour || defaults.colour;
  const size = overrides.size || defaults.size;
  const qty = Number(overrides.qty) || defaults.qty;
  const combo = overrides.combo || defaults.combo;
  const pricing = GARMENT_PRICING[product.pricingKey];
  const unit = pricing ? pricePerPiece(pricing.base, combo.areas, qty) : null;

  return {
    moduleId: 'clothing',
    productId: product.id,
    name: product.name,
    href: product.url || `/clothing/${product.id}`,
    image: product.imageSrc || product.image || null,
    images: product.images || (product.imageSrc ? [product.imageSrc] : []),
    qty,
    unitPrice: unit,
    lineTotal: unit != null ? Math.round(unit * qty * 100) / 100 : null,
    summary: [colour?.name, size, combo.label].filter(Boolean).join(' · '),
    options: {
      colour: colour?.name || null,
      colourId: colour?.id || null,
      size,
      print: combo.label,
      printId: combo.id,
      areas: combo.areas,
    },
    fingerprint: `clothing|${product.id}|${colour?.id || 'none'}|${size}|${combo.id}`,
  };
}

export function repriceClothingLine(line, qty) {
  const product = clothingProducts.find((item) => item.id === line.productId);
  if (!product) return { ...line, qty };
  const combo = PRINT_COMBOS.find((item) => item.id === line.options?.printId) || PRINT_COMBOS[0];
  return buildClothingQuoteLine(product, {
    colour: line.options?.colourId
      ? { id: line.options.colourId, name: line.options.colour }
      : undefined,
    size: line.options?.size,
    qty,
    combo,
  });
}

export function repriceQuoteLine(line, qty) {
  if (line.moduleId === 'printed-balloons') {
    return {
      ...buildBalloonQuoteLine(
        { href: line.href, image: line.image, images: line.images },
        { ...(line.options || {}), qty }
      ),
      id: line.id,
    };
  }
  if (line.moduleId === 'beer-mats') {
    return {
      ...buildBeerMatQuoteLine(
        { href: line.href, image: line.image, images: line.images },
        { ...(line.options || {}), qty }
      ),
      id: line.id,
    };
  }
  if (line.moduleId === 'clothing') {
    return { ...repriceClothingLine(line, qty), id: line.id };
  }
  if (line.moduleId === 'luxury-tissue') {
    return { ...repriceTissueLine(line, qty), id: line.id };
  }
  if (line.moduleId === 'ribbons') {
    return repriceRibbonOrders(line, qty);
  }
  if (line.moduleId === 'beach-flags') {
    const next = buildBeachFlagQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'vinyl-cut-letters') {
    const next = buildVinylLetterQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'inhaker-stands') {
    const next = buildInhakerQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'led-frames') {
    const next = buildLedFrameQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'brown-flat-handle') {
    const next = buildBrownFlatHandleQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'printed-bagasse') {
    const next = buildPrintedBagasseQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images, sizeId: line.options?.sizeId },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'luxury-rope-bags') {
    const next = buildRopeBagQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'popup-walls') {
    const next = buildPopupWallQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'zipper-walls') {
    const next = buildZipperWallQuoteLine(
      { id: line.productId, name: line.name, href: line.href, image: line.image, images: line.images },
      { ...(line.options || {}), qty }
    );
    return next ? { ...next, id: line.id } : { ...line, qty };
  }
  if (line.moduleId === 'printed-napkins') {
    const nextQty = Math.max(PRINTED_NAPKIN_MIN, Number(qty) || PRINTED_NAPKIN_MIN);
    const size = PRINTED_NAPKIN_SIZES.find((item) => item.chip === line.options?.sizePreset) || PRINTED_NAPKIN_SIZES[0];
    return stripPrintedNapkinPrice({
      ...line,
      qty: nextQty,
      unitPrice: SHOW_PRINTED_NAPKIN_PRICES ? getNapkinUnitPrice(size.id, nextQty) : null,
      lineTotal: SHOW_PRINTED_NAPKIN_PRICES ? getNapkinLineTotal(size.id, nextQty) : null,
    });
  }
  if (line.options?.napkinPrice === 'standard' || line.options?.napkinPrice === 'cocktail') {
    const sizeId = line.options.napkinPrice === 'cocktail' ? '10x10' : '10x20';
    const nextQty = Math.max(1, Number(qty) || 1);
    return stripPrintedNapkinPrice({
      ...line,
      qty: nextQty,
      unitPrice: SHOW_PRINTED_NAPKIN_PRICES ? getNapkinUnitPrice(sizeId, nextQty) : null,
      lineTotal: SHOW_PRINTED_NAPKIN_PRICES ? getNapkinLineTotal(sizeId, nextQty) : null,
    });
  }
  if (line.moduleId === 'pocket-napkins') {
    const nextQty = pocketQuantity(qty);
    const lineTotal = SHOW_PRINTED_NAPKIN_PRICES ? getPocketNapkinLineTotal(nextQty) : null;
    return stripPrintedNapkinPrice({
      ...line,
      id: line.id,
      qty: nextQty,
      unitPrice: lineTotal == null ? null : lineTotal / nextQty,
      lineTotal,
    });
  }
  if (line.moduleId === 'business-cards') {
    const safeQty = Math.max(1, Number(qty) || 1);
    const tier = getBusinessCardTier(safeQty);
    return {
      ...line,
      id: line.id,
      qty: safeQty,
      unitPrice: tier ? Math.round((tier.price / safeQty) * 100) / 100 : null,
      lineTotal: tier ? tier.price : null,
    };
  }
  const safeQty = Math.max(1, Number(qty) || 1);
  const unit = line.unitPrice;
  return {
    ...line,
    qty: safeQty,
    lineTotal: unit != null ? Math.round(unit * safeQty * 100) / 100 : line.lineTotal,
  };
}

function quoteMoney(amount, currency) {
  const symbol = currency === 'GBP' ? '£' : '€';
  return `${symbol}${Number(amount).toFixed(2)}`;
}

export function formatQuoteMessage(items, notes) {
  items = items.map(stripPrintedNapkinPrice);
  const uk = isUkDeliveryQuote(items);
  const lines = items.map((item, index) => {
    const currency = item.currency === 'GBP' ? 'GBP' : 'EUR';
    const detail = item.lineTotal != null
      ? `Qty: ${item.qty} · Unit: ${item.unitPrice != null ? quoteMoney(item.unitPrice, currency) : '—'} · Line: ${quoteMoney(item.lineTotal, currency)}${currency === 'GBP' ? ' · UK Delivery' : ''}`
      : `Qty: ${item.qty} · Price on reply${item.delivery === 'UK Delivery' ? ' · UK Delivery' : ''}`;
    return `${index + 1}. ${item.name}
   ${item.summary || ''}
   ${detail}`;
  });

  const pricedItems = items.filter((item) => item.lineTotal != null);
  const gbpItems = pricedItems.filter((item) => item.currency === 'GBP');
  const eurItems = pricedItems.filter((item) => item.currency !== 'GBP');
  const sum = (rows) => rows.reduce((total, item) => total + (Number(item.lineTotal) || 0), 0);
  let totalLine;
  if (pricedItems.length === 0) {
    totalLine = uk
      ? 'No napkin price on this quote. Reply with a GBP price. UK Delivery still applies.'
      : 'No prices on this quote. Reply with a price.';
  } else if (gbpItems.length && eurItems.length) {
    totalLine = `Indicative GBP subtotal (ex VAT): ${quoteMoney(sum(gbpItems), 'GBP')}\nIndicative EUR subtotal (ex VAT): ${quoteMoney(sum(eurItems), 'EUR')}\nUK Delivery applies to the GBP lines. Delivery is not included in these totals.`;
  } else if (gbpItems.length === items.length) {
    totalLine = `Indicative subtotal (GBP, ex VAT): ${quoteMoney(sum(gbpItems), 'GBP')}\nUK Delivery is not included in this total.`;
  } else if (gbpItems.length) {
    totalLine = `Indicative subtotal for GBP lines (ex VAT): ${quoteMoney(sum(gbpItems), 'GBP')}\nOther lines: price on reply.\nUK Delivery is not included in this total.`;
  } else if (pricedItems.length === items.length) {
    totalLine = `Indicative subtotal (ex VAT): ${quoteMoney(sum(eurItems), 'EUR')}`;
  } else {
    totalLine = `Indicative subtotal for priced lines (ex VAT): ${quoteMoney(sum(eurItems), 'EUR')}\nOther lines: price on reply.`;
  }

  const basket = `Quote basket (${items.length} line${items.length === 1 ? '' : 's'}):

${lines.join('\n\n')}

${totalLine}

Notes:
${notes || 'None'}`;

  return uk ? `${UK_DELIVERY_EMAIL_BLOCK}\n\n${basket}` : basket;
}
