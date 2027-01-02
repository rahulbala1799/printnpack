import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const posts = [
  {
    slug: 'a4-a6-a3-leaflets-ireland-sizes-buying-guide',
    title: 'A4 vs A6 vs A3 Leaflets Ireland: Sizes Buying Guide',
    excerpt:
      'How to choose leaflet sizes in Ireland — A6 105×148 mm from €0.05, A4 210×297 mm from €0.12, A3 297×420 mm from €0.20, MOQ 100, folds and 90–350 gsm, printed for Dublin, Cork and Galway from Ashbourne.',
    date: '2027-01-02',
    readTime: '8 min read',
    image: '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg',
    imageAlt:
      'A4 leaflets Ireland — full-size flyer print for Dublin menus and service brochures',
    category: 'Buying Guide',
  },
  {
    slug: 'disposable-glassware-ireland-shot-flute-wine-flexi-buying-guide',
    title:
      'Disposable Glassware Ireland: Shot Glasses vs Champagne Flutes vs Wine vs Flexi Pints Buying Guide',
    excerpt:
      'How to buy plain disposable glassware in Ireland — EU shot glasses from €32.30 ex VAT, 10cl champagne flutes from €31.95, 200ml PS wine glasses from €123.76, flexi half-pint and pint glasses from €62.94, with nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2027-01-01',
    readTime: '8 min read',
    image: '/images/plain-packaging/100349.webp',
    imageAlt:
      'Disposable glassware Ireland — EU shot glasses wholesale for Dublin bars and catering',
    category: 'Wholesale Guide',
  },
  {
    slug: 'a5-leaflets-ireland-folds-gsm-laminate-buying-guide',
    title: 'A5 Leaflets Ireland: Folds vs GSM vs Laminate Buying Guide',
    excerpt:
      'How to buy A5 leaflets in Ireland — 148×210 mm no-fold vs half fold vs tri-fold/Z-fold, 90–350 gsm stocks, matt or gloss laminate, MOQ 100 from €0.08, printed for Dublin, Cork and Galway from Ashbourne.',
    date: '2026-12-31',
    readTime: '8 min read',
    image: '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg',
    imageAlt:
      'A5 leaflets Ireland — flat no-fold flyer print for Dublin cafés and door drops',
    category: 'Buying Guide',
  },
  {
    slug: 'paper-watercones-ireland-compostable-vs-cold-cups-buying-guide',
    title:
      'Paper Watercones Ireland: Compostable 4.5oz vs Cold Cups Buying Guide',
    excerpt:
      'How to buy plain compostable paper watercones in Ireland — 4.5oz (25×200) from €103.98 ex VAT, vs crepe food cones, Chill cold cups, PP plastic cups and flexi glasses, with nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-30',
    readTime: '8 min read',
    image: '/images/plain-packaging/10443.webp',
    imageAlt:
      'Paper watercones Ireland — compostable 4.5oz drinking cones wholesale for Dublin gyms',
    category: 'Wholesale Guide',
  },
  {
    slug: 'vinyl-stickers-ireland-indoor-outdoor-kisscut-buying-guide',
    title:
      'Vinyl Stickers Ireland: Indoor vs Outdoor vs Specialty vs Kiss-Cut Buying Guide',
    excerpt:
      'How to buy custom vinyl stickers in Ireland — indoor 80-micron vs outdoor laminated, specialty finishes, kiss-cut sheets vs die-cut, from €2 with no minimum, printed in Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-29',
    readTime: '8 min read',
    image: '/ifa/product/vinylstk/Window_Sticker_2_01041803202404.png.webp',
    imageAlt:
      'Vinyl stickers Ireland — custom window stickers for Dublin shop fronts',
    category: 'Buying Guide',
  },
  {
    slug: 'bamboo-wooden-skewers-ireland-cocktail-sticks-buying-guide',
    title:
      'Bamboo & Wooden Skewers Ireland: Looped 90mm vs 180mm vs Cocktail Sticks Buying Guide',
    excerpt:
      'How to buy plain bamboo and wooden skewers in Ireland — looped bamboo 90mm from €46.12 ex VAT, 180mm wooden skewers from €87.05, birchwood cocktail sticks from €36.22, with nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-28',
    readTime: '8 min read',
    image: '/images/plain-packaging/105463.webp',
    imageAlt:
      'Bamboo skewers Ireland — looped bamboo cocktail picks wholesale for Dublin catering',
    category: 'Wholesale Guide',
  },
  {
    slug: 'roll-up-banners-ireland-economy-standard-premium-desktop-buying-guide',
    title:
      'Roll-Up Banners Ireland: Economy vs Standard vs Premium vs Desktop Buying Guide',
    excerpt:
      'How to choose roll-up / pull-up banners in Ireland — Economy 80×200 cm, Standard 85×200 cm, Premium 85/100 cm with 5-year warranty, Desktop A4/A3, from €80 with heavy cassette, printed in Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-27',
    readTime: '8 min read',
    image: '/ifa/product/rollup/1.png',
    imageAlt:
      'Roll-up banners Ireland — Economy Standard Premium Desktop pull-up stands for Dublin trade shows',
    category: 'Buying Guide',
  },
  {
    slug: 'cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide',
    title:
      'Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black Wholesale Buying Guide',
    excerpt:
      'How to buy plain cocktail and coffee stirrers in Ireland — Greenspirit bamboo 140mm from €26.77 and 178mm from €35.93 ex VAT, wooden 150mm from €34.55, black 178mm from €27.64, with nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-26',
    readTime: '8 min read',
    image: '/images/plain-packaging/140080.webp',
    imageAlt:
      'Cocktail stirrers Ireland — Greenspirit bamboo coffee stirrers wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'correx-boards-ireland-thickness-sizes-outdoor-buying-guide',
    title:
      'Correx Boards Ireland: 2mm–8mm Thickness, Sizes & Outdoor vs Foamex Buying Guide',
    excerpt:
      'How to buy Correx / corriboard boards in Ireland — 2mm to 8mm thickness, A0–A2 and site sizes up to 2440×1220 mm, from €10 per board, outdoor vs Foamex, with nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-25',
    readTime: '8 min read',
    image: '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets.jpg',
    imageAlt:
      'Correx boards Ireland — outdoor corriboard sheets for Dublin election and site signs',
    category: 'Buying Guide',
  },
  {
    slug: 'banquet-rolls-ireland-100m-vs-25m-tamask-buying-guide',
    title:
      'Banquet Rolls Ireland: 100m White vs 25m Tamask Wholesale Buying Guide',
    excerpt:
      'How to buy plain white banquet rolls in Ireland — 100m single rolls from €34.03 ex VAT, 25m Tamask 9-packs from €85.85, plus 90×90cm Tamask table covers from €58.38 and 9×14″ placemats from €57.00, with nationwide delivery from Ashbourne for Dublin, Cork and Galway catering.',
    date: '2026-12-24',
    readTime: '8 min read',
    image: '/images/plain-packaging/10360.webp',
    imageAlt:
      'Banquet rolls Ireland — 100m white banquet roll wholesale for Dublin catering tables',
    category: 'Wholesale Guide',
  },
  {
    slug: 'exhibition-stands-ireland-popup-zipper-inhaker-buying-guide',
    title:
      'Exhibition Stands Ireland: Pop-up vs Zipper vs Inhaker Buying Guide',
    excerpt:
      'How to choose exhibition stands in Ireland — pop-up walls from €511.65, zipper walls from €491.31, inhaker panels from €97.44, LED frames from €1,098.54 ex VAT, plus fabric stands and table covers, with nationwide delivery from Ashbourne for Dublin, Cork and Galway shows.',
    date: '2026-12-23',
    readTime: '8 min read',
    image:
      '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-exhibition-media-wall.jpg',
    imageAlt:
      'Exhibition stands Ireland — fabric media wall for Dublin trade shows',
    category: 'Buying Guide',
  },
  {
    slug: 'centrefeed-rolls-ireland-blue-white-buying-guide',
    title:
      'Centrefeed Rolls Ireland: Blue vs White Metre & Sheet Wholesale Buying Guide',
    excerpt:
      'How to buy plain Logic8 centrefeed rolls in Ireland — blue 120m and 150m from €16.39 ex VAT, white 150m from €20.21, 400-sheet packs from €12.40, plus the white LT1 dispenser from €26.77, with nationwide delivery from Ashbourne for Dublin, Cork and Galway kitchens.',
    date: '2026-12-22',
    readTime: '8 min read',
    image: '/images/plain-packaging/L8CFB150.webp',
    imageAlt:
      'Centrefeed rolls Ireland — Logic8 blue 150m wholesale for Dublin café kitchens',
    category: 'Wholesale Guide',
  },
  {
    slug: 'vinyl-banners-ireland-indoor-outdoor-mesh-buying-guide',
    title:
      'Vinyl Banners Ireland: Indoor 440gsm vs Outdoor 510gsm vs Mesh Buying Guide',
    excerpt:
      'How to buy vinyl banners in Ireland — indoor 440gsm vs outdoor 510gsm PVC, mesh wind options, double-sided blackout, sizes from 2×4 to 5×10 and custom to 5m, from €25 with no minimum and nationwide delivery from Ashbourne for Dublin, Cork and Galway.',
    date: '2026-12-21',
    readTime: '8 min read',
    image: '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp',
    imageAlt:
      'Vinyl banners Ireland — outdoor PVC banner for Dublin shop fronts and events',
    category: 'Buying Guide',
  },
  {
    slug: 'hand-wash-washing-up-liquid-ireland-buying-guide',
    title:
      'Hand Wash & Washing-Up Liquid Ireland: Bulk Soap vs Disinfectant Gel Buying Guide',
    excerpt:
      'How to buy plain hand wash soap and washing-up liquid in Ireland — DYMAPINK 2×5L from €24.13 ex VAT, Kind Active 2×5L from €25.74, WEPA gel 6×700ml from €53.37, CLEAR VU 900ml dispenser from €31.09, with nationwide delivery from Ashbourne for Dublin, Cork and Galway kitchens.',
    date: '2026-12-20',
    readTime: '8 min read',
    image: '/images/plain-packaging/121533.webp',
    imageAlt:
      'DYMAPINK hand wash soap Ireland — 2×5L wholesale for Dublin café sinks',
    category: 'Wholesale Guide',
  },
  {
    slug: 'company-logo-stamps-ireland-invoice-artwork-buying-guide',
    title:
      'Company Logo Stamps Ireland: Invoice & Letterhead Artwork Buying Guide',
    excerpt:
      'How to buy a company logo stamp in Ireland — PDF, PNG or AI artwork, proof before engraving, self-inking vs wooden mounts from around €20–€45, with nationwide delivery from Ashbourne for Dublin, Cork and Galway invoices and letterheads.',
    date: '2026-12-19',
    readTime: '8 min read',
    image: '/images/rubber-stamps/RubberStamp_10.jpg',
    imageAlt:
      'Company logo stamps Ireland — custom invoice and letterhead rubber stamp for Dublin offices',
    category: 'Buying Guide',
  },
  {
    slug: 'spray-wipe-cleaners-ireland-hard-surface-glass-buying-guide',
    title:
      'Spray & Wipe Cleaners Ireland: Hard Surface vs Glass & Stainless Steel Buying Guide',
    excerpt:
      'How to buy plain Spray & Wipe cleaners in Ireland — hard surface T001 from €17.70 ex VAT, glass & VDU T006 from €18.98, stainless steel polish T008 from €23.32, plus bleach and floor care, with nationwide delivery from Ashbourne for Dublin, Cork and Galway kitchens.',
    date: '2026-12-18',
    readTime: '8 min read',
    image: '/images/plain-packaging/120853.webp',
    imageAlt:
      'Spray & Wipe hard surface cleaner Ireland — T001 6×750ml wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'company-seal-stamps-ireland-solicitor-buying-guide',
    title:
      'Company Seal Stamps Ireland: Solicitor & Accountant Buying Guide',
    excerpt:
      'How to buy company seal and solicitor stamps in Ireland — certified true copy, signature and heavy wooden seals from around €20–€45 or €50–€80, same-day dispatch from Ashbourne for Dublin, Cork and Galway practices.',
    date: '2026-12-17',
    readTime: '8 min read',
    image: '/images/rubber-stamps/RubberStamp_10.jpg',
    imageAlt:
      'Company seal stamps Ireland — solicitor and accountant rubber stamp for Dublin practices',
    category: 'Buying Guide',
  },
  {
    slug: 'dry-wax-pop-up-deli-sheets-ireland-buying-guide',
    title:
      'Dry Wax Pop-Up Deli Sheets Ireland: 6×10.75″ Compostable Wholesale Buying Guide',
    excerpt:
      'How to buy plain dry wax compostable pop-up deli sheets in Ireland — 6×10.75″, 12×500 per case from €73.58 ex VAT, vs greaseproof sheets and burger wraps, with nationwide delivery from Ashbourne for Dublin, Cork and Galway delis.',
    date: '2026-12-16',
    readTime: '8 min read',
    image: '/images/plain-packaging/220032.webp',
    imageAlt:
      'Dry wax pop-up deli sheets Ireland — 6×10.75″ compostable wholesale for Dublin sandwich counters',
    category: 'Wholesale Guide',
  },
  {
    slug: 'clothing-name-stamps-ireland-school-uniform-buying-guide',
    title:
      'Clothing Name Stamps Ireland: School Uniform & Kit Labelling Buying Guide',
    excerpt:
      'How to buy a clothing name stamp in Ireland — school uniform labels, PE kit and lunch bags from around €15–€25, July–August back-to-school rush, vs loyalty and company stamps, with nationwide delivery from Ashbourne for Dublin, Cork and Galway families.',
    date: '2026-12-15',
    readTime: '8 min read',
    image: '/images/rubber-stamps/RubberStamp_14.jpg',
    imageAlt:
      'Clothing name stamps Ireland — school uniform name stamp for Dublin back-to-school labels',
    category: 'Buying Guide',
  },
  {
    slug: 'kraft-paper-cutlery-ireland-vs-wooden-buying-guide',
    title:
      'Kraft Paper Cutlery Ireland: Heavy Duty vs Wooden Wholesale Buying Guide',
    excerpt:
      'How to buy plain heavy duty kraft paper cutlery in Ireland — fork, spoon and knife in 10×100 cases from €45.77 ex VAT, vs Greenspirit wooden cutlery and chip forks, with nationwide delivery from Ashbourne for takeaways and catering kitchens.',
    date: '2026-12-14',
    readTime: '8 min read',
    image: '/images/plain-packaging/140092.webp',
    imageAlt:
      'Kraft paper cutlery Ireland — heavy duty kraft paper fork wholesale for Dublin takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'loyalty-card-stamps-ireland-10-12mm-buying-guide',
    title:
      'Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide',
    excerpt:
      'How to buy a loyalty card stamp in Ireland — 10–12mm self-inking till stamps from around €15 for café and salon reward cards, vs rocker stamps €50–€80 and company self-inking stamps, with nationwide delivery from Ashbourne.',
    date: '2026-12-13',
    readTime: '8 min read',
    image: '/images/rubber-stamps/RubberStamp_13.jpg',
    imageAlt:
      'Loyalty card stamps Ireland — 10–12mm self-inking café till stamp for Dublin reward cards',
    category: 'Buying Guide',
  },
  {
    slug: 'white-crepe-food-cones-ireland-sizes-buying-guide',
    title:
      'White Crepe Food Cones Ireland: 33/146×151 mm Wholesale Buying Guide',
    excerpt:
      'How to buy plain white crepe food cones in Ireland — 33/146 × 151 mm sleeves, 1,000 per case from €187.58 ex VAT, vs kraft food trays, watercones and ice cream cups, with nationwide delivery from Ashbourne for crepe stalls, waffle vans and festivals.',
    date: '2026-12-12',
    readTime: '8 min read',
    image: '/images/plain-packaging/120156.webp',
    imageAlt:
      'White crepe food cones Ireland — plain 33/146 × 151 mm sleeve wholesale for Dublin crepe stalls',
    category: 'Wholesale Guide',
  },
  {
    slug: 'rocker-stamps-ireland-bags-vs-printed-buying-guide',
    title:
      'Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide',
    excerpt:
      'How to buy a custom rocker stamp in Ireland — typically €50–€80 to brand plain kraft bags and boxes, vs printed flat-handle bags from 25 at €0.80/€1.00, vs self-inking loyalty stamps from €15, with nationwide delivery from Ashbourne for cafés and boutiques.',
    date: '2026-12-11',
    readTime: '8 min read',
    image: '/images/rubber-stamps/RubberStamp_10.jpg',
    imageAlt:
      'Rocker stamps Ireland — custom packaging stamp for branding kraft bags in Dublin cafés',
    category: 'Buying Guide',
  },
  {
    slug: 'hot-breakfast-bap-film-ireland-sizes-buying-guide',
    title:
      'Hot Breakfast Bap Bags Ireland: 228×200 Film Window Wholesale Buying Guide',
    excerpt:
      'How to buy plain hot breakfast bap bags with film in Ireland — 228×200 mm kraft film-window packs, 500 per case from €78.59 ex VAT, vs kraft baguette and bloomer film packs, with nationwide delivery from Ashbourne for cafés, delis and breakfast counters.',
    date: '2026-12-10',
    readTime: '8 min read',
    image: '/images/plain-packaging/220037.webp',
    imageAlt:
      'Hot breakfast bap bags Ireland — kraft film-window pack wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'shop-signs-ireland-fascia-lightbox-aboard-buying-guide',
    title:
      'Shop Signs Ireland: Fascia vs Projecting vs Lightbox & A-Board Buying Guide',
    excerpt:
      'How to buy shop signs in Ireland — fascia boards, projecting signs, lightboxes, 3D letters, dibond panels and A-boards, Foamex vs dibond vs acrylic, vs vinyl cut letters, sized to your frontage with a quote from Ashbourne for Dublin, Cork and Galway shopfronts.',
    date: '2026-12-08',
    readTime: '8 min read',
    image: '/ifa/product/foamex/sign-boards-1000x1000.webp',
    imageAlt:
      'Shop signs Ireland — rigid printed fascia signboard for Dublin high streets',
    category: 'Buying Guide',
  },
  {
    slug: 'disposable-aprons-hairnets-ireland-blue-white-buying-guide',
    title:
      'Disposable Aprons & Hairnets Ireland: Blue Roll vs White Spiritpak Buying Guide',
    excerpt:
      'How to buy plain disposable aprons and blue hairnets in Ireland — blue aprons on roll from €44.56 ex VAT, Spiritpak white aprons from €32.65, blue hairnets 9×48 from €66.67, with nationwide delivery from Ashbourne for cafés, restaurants and catering kitchens.',
    date: '2026-12-07',
    readTime: '8 min read',
    image: '/images/plain-packaging/2000642H.webp',
    imageAlt:
      'Disposable aprons Ireland — blue aprons on roll wholesale for Dublin kitchens',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-posters-ireland-sizes-gsm-laminate-buying-guide',
    title:
      'Custom Posters Ireland: A Sizes vs cm, 170gsm vs 200gsm & Laminate Buying Guide',
    excerpt:
      'How to buy custom posters in Ireland — A4–A0 and cm sizes, 170gsm vs 200gsm satin, matt or gloss laminate, vs Foamex boards, from €8 with no minimum and nationwide delivery from Ashbourne for retail, cafés and events.',
    date: '2026-12-06',
    readTime: '8 min read',
    image: '/ifa/product/Poster/single_poster.jpg',
    imageAlt:
      'Custom posters Ireland — A1 poster print for Dublin retail windows',
    category: 'Buying Guide',
  },
  {
    slug: 'salad-octoboxes-clear-bowls-ireland-sizes-buying-guide',
    title:
      'Salad Octoboxes & Clear Bowls Ireland: 375–1000cc Sizes Wholesale Buying Guide',
    excerpt:
      'How to buy plain salad octoboxes and clear rPET salad bowls in Ireland — 375cc, 500cc and 1000cc octoboxes from €27.64 ex VAT, 1000cc clear bowls, vs hinged salad tubs, with nationwide delivery from Ashbourne for delis, cafés and salad bars.',
    date: '2026-12-05',
    readTime: '8 min read',
    image: '/images/plain-packaging/109482.webp',
    imageAlt:
      'Salad octoboxes Ireland — clear 375cc rPET octobox wholesale for Dublin delis',
    category: 'Wholesale Guide',
  },
  {
    slug: 'cocktail-napkins-ireland-10x10-moq-buying-guide',
    title:
      'Cocktail Napkins Ireland: 10×10 White Paper, MOQ 50 & Artwork Buying Guide',
    excerpt:
      'How to buy printed cocktail napkins in Ireland — white paper 10 × 10 cm closed and 20 × 40 cm open, custom logo from 50, vs linen-feel airlaid, with nationwide delivery from Ashbourne for bars, restaurants and weddings.',
    date: '2026-12-04',
    readTime: '8 min read',
    image: '/images/napkins/cocktail-napkin-salty-cod-ireland.jpg',
    imageAlt:
      'Cocktail napkins Ireland — white 10 × 10 cm printed napkin with logo for Dublin bars',
    category: 'Buying Guide',
  },
  {
    slug: 'envirolite-cleaning-cloths-ireland-colours-buying-guide',
    title:
      'Envirolite Cleaning Cloths Ireland: Blue, Red, Yellow & Green Colour Buying Guide',
    excerpt:
      'How to buy plain Envirolite cleaning cloths in Ireland — blue, red, yellow and green colour-coded 10×50 cases from €44.05 ex VAT, Plus and Envirowipe Plus tiers, with nationwide delivery from Ashbourne for cafés, restaurants and kitchens.',
    date: '2026-12-03',
    readTime: '8 min read',
    image: '/images/plain-packaging/12206.webp',
    imageAlt:
      'Envirolite cleaning cloths Ireland — colour-coded blue red yellow green wholesale for Dublin kitchens',
    category: 'Wholesale Guide',
  },
  {
    slug: 'printed-bagasse-burger-boxes-ireland-sizes-moq-buying-guide',
    title:
      'Printed Bagasse Burger Boxes Ireland: Sizes, CMYK Logo & MOQ Buying Guide',
    excerpt:
      'How to buy printed bagasse burger and meal boxes in Ireland — eight compostable sizes, CMYK logo from 100, 6″ ladder from €0.80 to €0.30 ex VAT, vs plain wholesale, with nationwide delivery from Ashbourne for takeaways and burger kitchens.',
    date: '2026-12-02',
    readTime: '8 min read',
    image: '/images/products/bagasse-burger-box/ember-burger.jpg',
    imageAlt:
      'Printed bagasse burger boxes Ireland — Ember Burger logo on compostable 6 inch clamshell for Dublin takeaways',
    category: 'Buying Guide',
  },
  {
    slug: 'toilet-paper-ireland-sheet-jumbo-bulk-buying-guide',
    title:
      'Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Wholesale Buying Guide',
    excerpt:
      'How to buy plain toilet paper in Ireland — Satino Prestige 2-ply 180 and 3-ply 150 sheet rolls from €23.84 ex VAT, WEPA 100 m and Satino 320 m jumbo, WEPA bulk pack 30×300, twin jumbo dispensers, with nationwide delivery from Ashbourne for cafés, restaurants and washrooms.',
    date: '2026-12-01',
    readTime: '8 min read',
    image: '/images/plain-packaging/130013.webp',
    imageAlt:
      'Toilet paper Ireland — Satino Prestige 2-ply 180 sheet rolls wholesale for Dublin café washrooms',
    category: 'Wholesale Guide',
  },
  {
    slug: 'kraft-wedding-napkins-ireland-eco-sizes-buying-guide',
    title:
      'Kraft Wedding Napkins Ireland: Eco Unbleached Sizes & MOQ Buying Guide',
    excerpt:
      'How to buy brown kraft wedding napkins in Ireland — unbleached eco-friendly 20 × 20 cm and 10 × 20 cm, custom names date or monogram from 50, vs white airlaid, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-30',
    readTime: '8 min read',
    image: '/images/wedding/wedding-napkin-20x20-kraft-ar-ireland.jpg',
    imageAlt:
      'Kraft wedding napkins Ireland — brown eco-friendly 20 × 20 cm monogram for Dublin receptions',
    category: 'Wedding Guide',
  },
  {
    slug: 'hand-towels-ireland-zfold-optic-roll-buying-guide',
    title:
      'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
    excerpt:
      'How to buy plain hand towels in Ireland — Selpak Z-fold 21.5×24 cm from €18.83 ex VAT, 25 cm and 19.5 cm optic rolls, 21 cm sensor towels, vs gloves and refuse sacks, with nationwide delivery from Ashbourne for cafés, restaurants and washrooms.',
    date: '2026-11-29',
    readTime: '8 min read',
    image: '/images/plain-packaging/107067.webp',
    imageAlt:
      'Hand towels Ireland — Selpak Z-fold white sheets wholesale for Dublin café washrooms',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-coasters-ireland-9x9-moq-buying-guide',
    title:
      'Wedding Coasters Ireland: Round 9×9 cm, 8 Ply & MOQ Buying Guide',
    excerpt:
      'How to buy personalised wedding coasters in Ireland — round 9 × 9 cm on 8 ply board, full colour one or both sides, MOQ from 50, names date or monogram vs hospitality logo mats, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-28',
    readTime: '8 min read',
    image: '/images/wedding/wedding-coaster-navy-oconnors-ireland.jpg',
    imageAlt:
      'Wedding coasters Ireland — round navy monogram 9 × 9 cm coaster for Dublin drinks receptions',
    category: 'Wedding Guide',
  },
  {
    slug: 'food-freezer-bags-ireland-sizes-buying-guide',
    title:
      'Food & Freezer Bags Ireland: 1L vs 3.8L Hero Double Seal Wholesale Buying Guide',
    excerpt:
      'How to buy plain food and freezer bags in Ireland — 1L and 3.8L Hero Double Seal packs from €21.59 ex VAT, heat-seal bags 150×200mm, vs cling film and foil trays, with nationwide delivery from Ashbourne for cafés, caterers and meal-prep kitchens.',
    date: '2026-11-27',
    readTime: '8 min read',
    image: '/images/plain-packaging/220024.webp',
    imageAlt:
      'Food and freezer bags Ireland — 1L Hero Double Seal wholesale for Dublin kitchens',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-napkins-ireland-sizes-buying-guide',
    title:
      'Wedding Napkins Ireland: 20×20 & 10×20 Airlaid Sizes Buying Guide',
    excerpt:
      'How to buy personalised wedding napkins in Ireland — white airlaid 20 × 20 cm and 10 × 20 cm, full colour from 50, vs kraft and cocktail sizes, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-26',
    readTime: '8 min read',
    image: '/images/wedding/wedding-napkins-20x20-airlaid-bar-ireland.jpg',
    imageAlt:
      'Wedding napkins Ireland — white airlaid 20 × 20 cm wreath monogram for Dublin drinks receptions',
    category: 'Wedding Guide',
  },
  {
    slug: 'compostable-greaseproof-sheets-ireland-sizes-buying-guide',
    title:
      'Compostable Greaseproof Sheets Ireland: 300×450 & 350×450 Sizes Wholesale Buying Guide',
    excerpt:
      'How to buy plain compostable greaseproof sheets in Ireland — 300×450mm and 350×450mm Greenspirit, plain and Food to go lines, 960 per case from €25.74 ex VAT, vs custom printed sheets, with nationwide delivery from Ashbourne for takeaways and chippers.',
    date: '2026-11-25',
    readTime: '8 min read',
    image: '/images/plain-packaging/1081426.webp',
    imageAlt:
      'Compostable greaseproof sheets Ireland — 350×450mm Food to go wholesale for Dublin takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-order-thank-you-cards-ireland-sizes-buying-guide',
    title:
      'Wedding Order of the Day & Thank-you Cards Ireland: A5, A6 & DL Sizes Buying Guide',
    excerpt:
      'How to buy printed wedding order of the day and thank-you cards in Ireland — A5, A6 and DL on 350 gsm, full colour both sides, MOQ from 25, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-24',
    readTime: '8 min read',
    image: '/images/wedding/wedding-order-of-day-sage-table-ireland.jpg',
    imageAlt:
      'Wedding order of the day Ireland — sage programme card for Dublin reception tables',
    category: 'Wedding Guide',
  },
  {
    slug: 'coffee-cup-sleeves-carriers-ireland-buying-guide',
    title:
      'Coffee Cup Sleeves & Carriers Ireland: Greenspirit Hot Cup Extras Buying Guide',
    excerpt:
      'How to buy plain Greenspirit coffee cup sleeves and pulp carrier trays in Ireland — 8/9oz and 12/16/20oz sleeves from €32.47 ex VAT, 2-cup and 4-cup carriers, vs double-wall cups, with nationwide delivery from Ashbourne for cafés and takeaways.',
    date: '2026-11-23',
    readTime: '8 min read',
    image: '/images/plain-packaging/100315.webp',
    imageAlt:
      'Coffee cup carriers Ireland — 2-cup Greenspirit pulp tray wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-boards-ireland-sizes-thickness-buying-guide',
    title:
      'Wedding Boards Ireland: Foamex Sizes, Thickness & Laminate Buying Guide',
    excerpt:
      'How to buy printed foamex wedding boards in Ireland — A2, A1, A0, 60×90 cm, 70×100 cm and 8×4 ft sizes, 3 mm to 10 mm thickness, laminated or unlaminated, MOQ from 1, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-22',
    readTime: '8 min read',
    image: '/images/wedding/wedding-foamex-welcome-board-ireland.jpg',
    imageAlt:
      'Wedding boards Ireland — foamex welcome board for Dublin venue entrances',
    category: 'Wedding Guide',
  },
  {
    slug: 'paper-plates-ireland-sizes-greenspirit-buying-guide',
    title:
      'Paper Plates Ireland: 6″, 7″ & 9″ Greenspirit Sizes Wholesale Buying Guide',
    excerpt:
      'How to buy plain white paper plates in Ireland — Greenspirit 6″, 7″ and 9″ sizes, standard white 7″ and 9″ lines, case packs from €36.62 ex VAT, vs bagasse and foil plates, with nationwide delivery from Ashbourne for cafés, canteens and event caterers.',
    date: '2026-11-21',
    readTime: '8 min read',
    image: '/images/plain-packaging/110026.webp',
    imageAlt:
      'Paper plates Ireland — 7 inch white Greenspirit plates wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-menus-place-cards-ireland-sizes-buying-guide',
    title:
      'Wedding Menus & Place Cards Ireland: A5, Tent, A6 & DL Sizes Buying Guide',
    excerpt:
      'How to buy printed wedding menu cards and place cards in Ireland — A5, A5 tent, A6 and DL menus, tent and flat place cards on 350 gsm, MOQ from 25, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-20',
    readTime: '8 min read',
    image: '/images/wedding/wedding-menu-sage-dinner-ireland.jpg',
    imageAlt:
      'Wedding menus Ireland — sage dinner menu card for Dublin reception tables',
    category: 'Wedding Guide',
  },
  {
    slug: 'condiment-sachets-ireland-sugar-salt-pepper-buying-guide',
    title:
      'Condiment Sachets Ireland: Sugar, Salt, Pepper & Sauce Wholesale Buying Guide',
    excerpt:
      'How to buy plain sugar sachets and sticks, salt, pepper, vinegar and ketchup sachets in Ireland — 2.5g sugar from €10.85 ex VAT per 1,000, 5,000 salt/pepper packs and 200 sauce packs, with nationwide delivery from Ashbourne for cafés, hotels and takeaways.',
    date: '2026-11-19',
    readTime: '8 min read',
    image: '/images/plain-packaging/10500.webp',
    imageAlt:
      'Condiment sachets Ireland — white sugar sachets wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'pocket-napkins-ireland-cutlery-moq-buying-guide',
    title:
      'Pocket Napkins Ireland: Cutlery Pocket Fold, MOQ & Price Buying Guide',
    excerpt:
      'How to buy printed pocket napkins in Ireland — linen-feel cutlery pocket fold, MOQ from 25, send a quote and we will price it, with nationwide delivery from Ashbourne for restaurants, hotels and Christmas tables.',
    date: '2026-11-18',
    readTime: '8 min read',
    image: '/images/pocket-napkins/pocket-napkin-riverdale-christmas-ireland.jpg',
    imageAlt:
      'Pocket napkins Ireland — printed cutlery pocket napkin for Dublin restaurants',
    category: 'Hospitality Guide',
  },
  {
    slug: 'luxury-tissue-paper-ireland-colours-buying-guide',
    title:
      'Luxury Tissue Paper Ireland: Colours, Case Packs & Wholesale Buying Guide',
    excerpt:
      'How to buy plain luxury colour tissue paper in Ireland — 500 × 750 mm sheets, 480 per case, 15 stock colours from €29.99 + VAT, 10% off from 5 cases and 20% off from 10, with nationwide delivery from Ashbourne for boutiques, gift shops and florists.',
    date: '2026-11-17',
    readTime: '8 min read',
    image: '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-blue.jpg',
    imageAlt:
      'Luxury tissue paper Ireland — blue colour tissue sheets wholesale for Dublin boutiques',
    category: 'Wholesale Guide',
  },
  {
    slug: 'zipper-walls-ireland-shapes-sizes-buying-guide',
    title:
      'Zipper Walls Ireland: Arch, U, Wave, Curve & Pillar Shapes Sizes Buying Guide',
    excerpt:
      'How to buy printed zipper walls in Ireland — arch, U-shaped, wave, curved vertical, curved horizontal and exhibition pillars, full set vs fabric only, from €491.31 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-11-16',
    readTime: '8 min read',
    image: '/images/banners/zipper-walls/curved-horizontal-zipper-wall-ireland-technology.jpg',
    imageAlt:
      'Zipper walls Ireland — curved horizontal fabric exhibition wall for Dublin trade shows',
    category: 'Retail Guide',
  },
  {
    slug: 'paper-straws-ireland-sizes-wrapped-buying-guide',
    title:
      'Paper Straws Ireland: Sizes, Wrapped vs Unwrapped Wholesale Buying Guide',
    excerpt:
      'How to buy plain Greenspirit paper straws in Ireland — 5×140mm cocktail, 6×197mm and 8×197mm kraft sizes, wrapped vs unwrapped case packs, with nationwide delivery from Ashbourne for cafés, bars and takeaways.',
    date: '2026-11-15',
    readTime: '8 min read',
    image: '/images/plain-packaging/140044.webp',
    imageAlt:
      'Paper straws Ireland — 8×197mm kraft Greenspirit straws wholesale for Dublin cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'wedding-envelopes-ireland-sizes-buying-guide',
    title: 'Wedding Envelopes Ireland: C6, C5 & DL Sizes Buying Guide',
    excerpt:
      'How to buy printed wedding envelopes in Ireland — C6, C5 and DL sizes, guest addressing and return address, MOQ from 25, with nationwide delivery from Ashbourne for Irish couples and planners.',
    date: '2026-11-14',
    readTime: '8 min read',
    image: '/images/wedding/wedding-envelope-floral-address-ireland.jpg',
    imageAlt:
      'Wedding envelopes Ireland — floral guest-addressed C6 envelope for Dublin invitations',
    category: 'Wedding Guide',
  },
  {
    slug: 'compostable-burger-wraps-ireland-colours-buying-guide',
    title:
      'Compostable Burger Wraps Ireland: Red, Blue & Yellow 25×33cm Wholesale Buying Guide',
    excerpt:
      'How to buy plain compostable burger wraps in Ireland — red, blue and yellow 25×33cm sheets, 1,000 per case, vs greaseproof sheets and burger boxes, with nationwide delivery from Ashbourne for takeaways and burger counters.',
    date: '2026-11-13',
    readTime: '8 min read',
    image: '/images/plain-packaging/120525.webp',
    imageAlt:
      'Compostable burger wraps Ireland — red 25×33cm plain sheets wholesale for Dublin takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-tshirts-ireland-sizes-moq-buying-guide',
    title:
      'Custom Printed T-Shirts Ireland: Super Premium, 13 Colours, Sizes S–3XL & MOQ Buying Guide',
    excerpt:
      'How to buy custom printed t-shirts in Ireland — Fruit of the Loom Super Premium, 13 stock colours, screen or digital print from €15, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for events, staff uniforms, GAA clubs and giveaways.',
    date: '2026-11-12',
    readTime: '8 min read',
    image: '/images/apparel/TSHIRT MOCK UP 1.jpg',
    imageAlt:
      'Custom printed t-shirts Ireland — branded Fruit of the Loom Super Premium for Dublin events',
    category: 'Apparel Guide',
  },
  {
    slug: 'ice-cream-cups-ireland-sizes-buying-guide',
    title:
      'Ice Cream Cups Ireland: 4–12oz Chill, Mooch & Pastels Wholesale Buying Guide',
    excerpt:
      'How to buy plain ice cream cups in Ireland — Chill 4oz to 12oz, Mooch 8oz and 12oz, mix pastels and Swirly 8oz, case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for gelato bars, soft-serve counters and cafés.',
    date: '2026-11-11',
    readTime: '8 min read',
    image: '/images/plain-packaging/109551.webp',
    imageAlt:
      'Ice cream cups Ireland — 8oz Chill plain cups wholesale for Dublin gelato bars',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-sweatshirts-ireland-sizes-moq-buying-guide',
    title:
      'Custom Sweatshirts Ireland: Crew Neck, 17 Colours, Sizes S–3XL & MOQ Buying Guide',
    excerpt:
      'How to buy custom sweatshirts in Ireland — Fruit of the Loom Set-in Sweats crew neck, 17 stock colours, print or embroidery from €36, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for staff uniforms, merch and clubs.',
    date: '2026-11-10',
    readTime: '8 min read',
    image: '/images/apparel/HOODIE MOCK UP 1.jpg',
    imageAlt:
      'Custom sweatshirts Ireland — branded Fruit of the Loom crew neck for Dublin staff uniforms',
    category: 'Apparel Guide',
  },
  {
    slug: 'mg-kraft-food-bags-ireland-sizes-buying-guide',
    title:
      'MG Kraft Food Bags Ireland: 2lb 7×9 & 10×12 Sizes Wholesale Buying Guide',
    excerpt:
      'How to buy plain MG kraft food bags in Ireland — 2lb 7×9 and 10×12 37gsm sizes, 1,000-bag case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for bakeries, delis and light retail.',
    date: '2026-11-08',
    readTime: '8 min read',
    image: '/images/plain-packaging/20001.webp',
    imageAlt:
      'MG kraft food bags Ireland — 2lb 7×9 plain kraft bags wholesale for Dublin bakeries',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-sportswear-ireland-sizes-moq-buying-guide',
    title:
      'Custom Sportswear Ireland: AWDis Cool T Sizes S–3XL & MOQ Buying Guide',
    excerpt:
      'How to buy custom sportswear in Ireland — AWDis Cool T moisture-wicking kits, nine stock colours, print or embroidery from €16.50, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for GAA, soccer, running clubs and gyms.',
    date: '2026-11-07',
    readTime: '8 min read',
    image:
      '/images/apparel/custom-printed-sportswear-ireland-dublin-running-club.jpg',
    imageAlt:
      'Custom sportswear Ireland — printed AWDis Cool T for Dublin running clubs',
    category: 'Apparel Guide',
  },
  {
    slug: 'kids-meal-boxes-animals-ireland-buying-guide',
    title: 'Kids Meal Boxes Ireland: Animals Range Wholesale Buying Guide',
    excerpt:
      'How to buy Animals kids meal boxes in Ireland — 400 per case, themed children’s takeaway cartons, plain wholesale vs biobox and nested kraft, and nationwide delivery from Ashbourne for family restaurants and takeaways.',
    date: '2026-11-06',
    readTime: '8 min read',
    image: '/images/plain-packaging/12066516.webp',
    imageAlt:
      'Kids meal boxes Ireland — Animals range carton wholesale for Dublin family takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-hoodies-ireland-sizes-moq-buying-guide',
    title:
      'Custom Hoodies Ireland: Classic vs Electric, Sizes S–3XL & MOQ Buying Guide',
    excerpt:
      'How to buy custom hoodies in Ireland — Fruit of the Loom Classic and AWDis Electric, print or embroidery from €36, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for merch, clubs and winter staff wear.',
    date: '2026-11-05',
    readTime: '8 min read',
    image: '/images/apparel/HOODIE MOCK UP 1.jpg',
    imageAlt:
      'Custom hoodies Ireland — branded Fruit of the Loom pullover for Dublin merch shops',
    category: 'Apparel Guide',
  },
  {
    slug: 'nested-kraft-takeaway-boxes-ireland-sizes-buying-guide',
    title:
      'Nested Kraft Takeaway Boxes Ireland: Small, Medium & Large Sizes Buying Guide',
    excerpt:
      'How to buy plain kraft nested takeaway boxes in Ireland — Small 117×75×60 mm, Medium 144×95×60 mm and Large 224.5×95×60 mm, 6×50 case packs, and nationwide delivery from Ashbourne for takeaways, delis and cafés.',
    date: '2026-11-04',
    readTime: '8 min read',
    image: '/images/plain-packaging/120227.webp',
    imageAlt:
      'Nested kraft takeaway boxes Ireland — large plain kraft carton wholesale for Dublin takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-hiviz-workwear-ireland-sizes-moq-buying-guide',
    title:
      'Hi-Viz Workwear Ireland: EN ISO 20471 Class 2, Colours, Sizes S–3XL & MOQ Buying Guide',
    excerpt:
      'How to buy custom hi-viz workwear in Ireland — DMS tabards, EN ISO 20471 Class 2, yellow to black colours, print or embroidery from €12, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for sites, warehouses, road crews and events.',
    date: '2026-11-03',
    readTime: '8 min read',
    image:
      '/images/apparel/custom-hiviz-workwear-ireland-construction-site.jpg',
    imageAlt:
      'Custom hi-viz workwear Ireland — yellow printed safety vest on a Dublin construction site',
    category: 'Apparel Guide',
  },
  {
    slug: 'white-cake-boxes-ireland-sizes-buying-guide',
    title: 'White Cake Boxes Ireland: 6–12″ Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain white cake boxes in Ireland — 6×6×3″, 8×8×3″, 10×10×4″ and 12×12×4″ sizes, case packs, plain vs custom print, and nationwide delivery from Ashbourne for bakeries and cafés.',
    date: '2026-11-02',
    readTime: '8 min read',
    image: '/images/plain-packaging/230007.webp',
    imageAlt:
      'White cake boxes Ireland — 6×6×3 inch plain bakery box wholesale for Dublin bakeries',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-polo-shirts-ireland-sizes-moq-buying-guide',
    title:
      'Custom Polo Shirts Ireland: Sizes S–3XL, Embroidery vs Print & MOQ Buying Guide',
    excerpt:
      'How to buy custom polo shirts in Ireland — Fruit of the Loom 65/35, embroidery or print from €19, same price S–3XL, MOQ from 5, with nationwide delivery from Ashbourne for hospitality, events, golf clubs and workwear.',
    date: '2026-11-01',
    readTime: '8 min read',
    image:
      '/images/apparel/custom-polo-shirts-ireland-embroidered-events-uniform.jpg',
    imageAlt:
      'Custom polo shirts Ireland — black embroidered staff uniform for Dublin hospitality and events',
    category: 'Apparel Guide',
  },
  {
    slug: 'noodle-boxes-ireland-sizes-buying-guide',
    title:
      'Noodle Boxes Ireland: 16oz & 26oz Spiritpak Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain white Spiritpak noodle boxes in Ireland — 16oz and 26oz heat-barrier round-base sizes, 10×50 case packs, and nationwide delivery from Ashbourne for Asian takeaways and noodle counters.',
    date: '2026-10-31',
    readTime: '8 min read',
    image: '/images/plain-packaging/120059.webp',
    imageAlt:
      'Noodle boxes Ireland — 26oz Spiritpak white round-base box wholesale for Dublin takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'luxury-rope-handle-bags-ireland-sizes-moq-buying-guide',
    title:
      'Luxury Rope Handle Bags Ireland: 13 Sizes, Short vs Shoulder & MOQ Buying Guide',
    excerpt:
      'How to buy luxury rope handle paper bags in Ireland — 13 sizes from 15×8×20 cm to 54×14×45 cm, short vs shoulder cotton rope, 1–2 colour or full-colour print, MOQ from 250, with Ireland delivery included from Ashbourne.',
    date: '2026-10-30',
    readTime: '8 min read',
    image: '/images/products/luxury-rope-handle-bags/hero.jpg',
    imageAlt:
      'Luxury rope handle bags Ireland — white kraft bag with black cotton rope for Dublin boutiques',
    category: 'Retail Guide',
  },
  {
    slug: 'vinyl-cut-letters-ireland-sizes-buying-guide',
    title:
      'Vinyl Cut Letters Ireland: Shop Window Sizes 10–300 cm & Buying Guide',
    excerpt:
      'How to buy vinyl cut letters in Ireland — sizes from 10×10 cm to 300×120 cm, white/black/colour/gold/frosted Oracal film, 1–50 cuts, from €44.72 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-10-28',
    readTime: '8 min read',
    image: '/images/vinyl-cut-letters/vinyl-lettering-shop-window.jpg',
    imageAlt:
      'Vinyl cut letters Ireland — white shop name on a café window for Dublin high streets',
    category: 'Retail Guide',
  },
  {
    slug: 'microwave-meal-boxes-ireland-sizes-buying-guide',
    title:
      'Microwave Meal Boxes Ireland: 12–34oz Black Sizes, Compartments & Wholesale Buying Guide',
    excerpt:
      'How to buy plain microwave meal boxes in Ireland — black 12oz to 34oz trays, 1-/2-/3-compartment options, matching lids and combos, clear 500–650ml packs, and nationwide delivery from Ashbourne for meal-prep and takeaways.',
    date: '2026-10-27',
    readTime: '8 min read',
    image: '/images/plain-packaging/CTC343.webp',
    imageAlt:
      'Microwave meal boxes Ireland — 34oz black 3-compartment tray wholesale for Dublin meal-prep',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-ribbon-ireland-widths-moq-buying-guide',
    title:
      'Custom Printed Ribbon Ireland: Widths 10–100 mm, Roll vs Cut & MOQ Buying Guide',
    excerpt:
      'How to buy custom printed satin ribbon in Ireland — 10–100 mm widths, roll vs cut pieces, 1–4 colour logos, from €125.75 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-10-26',
    readTime: '8 min read',
    image: '/images/products/printed-ribbon/printed-ribbon-white.jpg',
    imageAlt:
      'Custom printed ribbon Ireland — white satin roll with logo for Dublin gift packaging',
    category: 'Retail Guide',
  },
  {
    slug: 'greaseproof-food-bags-ireland-sizes-buying-guide',
    title: 'Greaseproof Food Bags Ireland: Lined Kraft & Chip Bag Sizes Buying Guide',
    excerpt:
      'How to buy plain greaseproof food bags in Ireland — lined kraft from 2lb to 4QT, 5×5″ and 1lb chip bags, case packs, and nationwide delivery from Ashbourne for chippers and takeaways.',
    date: '2026-10-25',
    readTime: '8 min read',
    image: '/images/plain-packaging/199990.webp',
    imageAlt:
      'Greaseproof food bags Ireland — 2lb lined kraft bags wholesale for Dublin chippers',
    category: 'Wholesale Guide',
  },
  {
    slug: 'inhaker-exhibition-walls-ireland-sizes-buying-guide',
    title: 'Exhibition Walls Ireland: Inhaker Panel Sizes 88×195–300 cm & Buying Guide',
    excerpt:
      'How to buy printed inhaker exhibition walls in Ireland — 88×195, 88×247.5 and 88×300 cm panels, 10 mm Re-board vs Forex, front or both sides, from €97.44 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-10-24',
    readTime: '8 min read',
    image: '/images/banners/inhaker/inhaker-hero.jpg',
    imageAlt:
      'Exhibition walls Ireland — printed inhaker panels hooked into a trade show wall for Dublin',
    category: 'Retail Guide',
  },
  {
    slug: 'sandwich-wraps-packaging-ireland-sizes-buying-guide',
    title: 'Sandwich & Wraps Packaging Ireland: Wedges, Bags & Window Sizes Buying Guide',
    excerpt:
      'How to buy plain sandwich and wraps packaging in Ireland — kraft and rPET deep-fill wedges, baguette and bloomer film packs, tortilla packs, 210×210 and 250×250 mm windowed kraft bags, platter boxes, and nationwide delivery from Ashbourne.',
    date: '2026-10-23',
    readTime: '8 min read',
    image: '/images/plain-packaging/10802.webp',
    imageAlt:
      'Sandwich packaging Ireland — clear rPET deep-fill sandwich wedge wholesale for Dublin delis',
    category: 'Wholesale Guide',
  },
  {
    slug: 'freestanding-led-frames-ireland-sizes-buying-guide',
    title: 'Freestanding LED Frames Ireland: 80–200 cm Sizes & Buying Guide',
    excerpt:
      'How to buy freestanding LED frames in Ireland — 80×200, 150×200 and 200×200 cm sizes, 120 mm vs 160 mm depth, aluminium/black/white, flat feet or wheels, from €1,098.54 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-10-22',
    readTime: '8 min read',
    image: '/images/banners/led-frames/led-frame-80x200.jpg',
    imageAlt:
      'Freestanding LED frames Ireland — 80×200 cm aluminium lightbox for Dublin exhibitions',
    category: 'Retail Guide',
  },
  {
    slug: 'bagasse-plates-bowls-ireland-sizes-buying-guide',
    title: 'Bagasse Plates & Bowls Ireland: 7″–9″ Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain bagasse plates and bowls in Ireland — 7″ and 9″ round plates, 10.5×8″ oval plates, 9oz–32oz bowls, case packs, and nationwide delivery from Ashbourne for catering and cafés.',
    date: '2026-10-21',
    readTime: '8 min read',
    image: '/images/plain-packaging/109756.webp',
    imageAlt:
      'Bagasse plates Ireland — 9 inch round compostable plate wholesale for catering',
    category: 'Wholesale Guide',
  },
  {
    slug: 'pop-up-display-stands-ireland-sizes-buying-guide',
    title: 'Pop-up Display Stands Ireland: Straight vs Curved Sizes & Buying Guide',
    excerpt:
      'How to buy pop-up display stands in Ireland — straight sizes from 151×224 cm to 445×224 cm, curved 233×224 cm, full stand vs fabric only, optional LED, from €511.65 ex VAT with Ireland delivery included from Ashbourne.',
    date: '2026-10-20',
    readTime: '8 min read',
    image: '/images/banners/popup-walls/popup-wall-straight.jpg',
    imageAlt:
      'Pop-up display stands Ireland — straight fabric exhibition wall for trade shows',
    category: 'Retail Guide',
  },
  {
    slug: 'flat-kraft-food-bags-ireland-sizes-buying-guide',
    title: 'Flat Kraft Food Bags Ireland: 3lb–9QT Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain flat kraft food bags in Ireland — brown kraft from 3lb to 9QT, measured sizes such as 8.5×11″ and 10×12″, case packs, and nationwide delivery from Ashbourne for chippers, bakeries and takeaways.',
    date: '2026-10-19',
    readTime: '8 min read',
    image: '/images/plain-packaging/199962.webp',
    imageAlt:
      'Flat kraft food bags Ireland — 3lb brown kraft bags wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-coffee-cups-ireland-sizes-moq-buying-guide',
    title: 'Custom Printed Coffee Cups Ireland: 8–16oz Sizes, Low MOQ & Buying Guide',
    excerpt:
      'How to buy custom printed coffee cups in Ireland — 8oz, 10oz, 12oz and 16oz takeaway sizes, one-colour vs full-colour logo print, low MOQ, and nationwide delivery from Ashbourne across Ireland and Northern Ireland.',
    date: '2026-10-18',
    readTime: '8 min read',
    image:
      '/images/products/custom-printed-coffee-cups/branded-coffee-cups-dublin-ireland-matte-black-gold.jpg',
    imageAlt:
      'Custom printed coffee cups Ireland — matte black takeaway cup with gold logo for Dublin cafés',
    category: 'Retail Guide',
  },
  {
    slug: 'foil-film-parchment-ireland-buying-guide',
    title: 'Catering Foil, Film & Parchment Ireland: Roll Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain catering foil, cling film and baking parchment in Ireland — 18″ foil 75m/90m, 12″ and 18″ cling film 300m, 50m parchment, WM refill dispensers, case packs, and nationwide delivery from Ashbourne.',
    date: '2026-10-17',
    readTime: '8 min read',
    image: '/images/plain-packaging/220001.webp',
    imageAlt:
      'Catering foil Ireland — 18 inch heavy duty aluminium foil 90m wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'premium-linen-feel-napkins-ireland-sizes-buying-guide',
    title: 'Premium Linen-Feel Napkins Ireland: 25×25–48×48 cm Sizes & MOQ Buying Guide',
    excerpt:
      'How to buy premium linen-feel napkins in Ireland — 10 × 10 cm cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm, from 25. Send a quote and we will price it.',
    date: '2026-10-16',
    readTime: '8 min read',
    image: '/images/products/premium-linen-feel-napkins/airlaid-kinetic-labs-ireland.jpg',
    imageAlt:
      'Premium linen-feel napkins Ireland — white airlaid napkin with logo print for hospitality',
    category: 'Retail Guide',
  },
  {
    slug: 'kraft-food-trays-ireland-sizes-buying-guide',
    title: 'Kraft Food Trays Ireland: ½lb–3lb Greenspirit Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy plain kraft food trays in Ireland — Greenspirit paper trays from ½lb to 3lb, windowed and compostable corrugated options, case packs, and nationwide delivery from Ashbourne for chippers and street food.',
    date: '2026-10-15',
    readTime: '8 min read',
    image: '/images/plain-packaging/120266.webp',
    imageAlt:
      'Kraft food trays Ireland — ½lb Greenspirit paper tray wholesale for chippers',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-napkins',
    title: 'Custom Printed Napkins | 10×10 cm Cocktail, Wedding and Kraft',
    excerpt:
      'Printed napkins from 50. Cocktail and beverage napkins at 10 × 10 cm, white wedding napkins at 20 × 20 cm and 10 × 20 cm, and brown kraft. Tell us the idea and we design it.',
    date: '2026-10-14',
    readTime: '7 min read',
    image: '/images/wedding/wedding-napkins-20x20-airlaid-bar-ireland.webp',
    imageAlt: 'Custom printed napkins — green wreath monogram on a 20 × 20 cm wedding napkin',
    category: 'Napkin printing',
  },
  {
    slug: 'round-kraft-bowls-ireland-sizes-buying-guide',
    title: 'Round Kraft Bowls Ireland: 750–1300ml Sizes & Lids Buying Guide',
    excerpt:
      'How to buy plain round kraft bowls in Ireland — PE kraft 750ml (KB3), 900ml and 1300ml (KB4), matching PET lids, case packs, and nationwide delivery from Ashbourne for poke, salad and noodle takeaways.',
    date: '2026-10-14',
    readTime: '8 min read',
    image: '/images/plain-packaging/120074.webp',
    imageAlt:
      'Round kraft bowls Ireland — 750ml PE kraft bowl wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'printed-coasters-ireland-9x9-moq-buying-guide',
    title: 'Printed Coasters Ireland: Round 9×9 cm, 8 Ply & MOQ Buying Guide',
    excerpt:
      'How to buy printed coasters in Ireland — fixed round 9 × 9 cm on 8 ply board, full colour on one or both sides, quantities from 50, and nationwide delivery from Ashbourne for bars, cafés and hotels.',
    date: '2026-10-13',
    readTime: '8 min read',
    image: '/images/coasters/coaster-harbour-bean-ireland.webp',
    imageAlt:
      'Printed coasters Ireland — round 8 ply coaster with coffee logo for Galway cafés',
    category: 'Retail Guide',
  },
  {
    slug: 'portion-pots-ireland-pp-vs-paper-buying-guide',
    title: 'Portion Pots Ireland: PP Clear vs Paper, 1–4oz & Lids Buying Guide',
    excerpt:
      'How to buy plain portion pots in Ireland — PP clear 2oz/4oz (PP2/PP3) vs white paper PE pots (PP1), matching lids, paper soufflé cups, and nationwide delivery from Ashbourne for takeaways and cafés.',
    date: '2026-10-12',
    readTime: '8 min read',
    image: '/images/plain-packaging/120043.webp',
    imageAlt:
      'Portion pots Ireland — 2oz PP clear sauce pot wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'ncr-pads-ireland-duplicate-triplicate-buying-guide',
    title: 'NCR Pads Ireland: Duplicate vs Triplicate, A6–A4 & Sets Buying Guide',
    excerpt:
      'How to buy custom printed NCR pads in Ireland — duplicate vs triplicate, A6, A5 and A4 sizes, 25–100 sets per pad, PMS numbering, and nationwide delivery from Ashbourne for trades and hospitality.',
    date: '2026-10-11',
    readTime: '8 min read',
    image: '/images/products/ncr-pads/ncr-pads-ireland-triplicate-book.webp',
    imageAlt:
      'NCR pads Ireland — triplicate invoice book with colour copy sheets',
    category: 'Retail Guide',
  },
  {
    slug: 'cold-cups-ireland-sizes-buying-guide',
    title: 'Cold Cups Ireland: Chill Paper & rPET Juice Sizes Buying Guide',
    excerpt:
      'How to buy plain cold cups in Ireland — Chill PE paper cups from 9oz to 22oz, Greenspirit rPET juice cups (JC1/JC2), matching flat and dome lids, and nationwide delivery from Ashbourne for cafés and juice bars.',
    date: '2026-10-10',
    readTime: '8 min read',
    image: '/images/plain-packaging/10427.webp',
    imageAlt:
      'Cold cups Ireland — 12oz Chill PE paper cold cup wholesale for cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'business-cards-ireland-quantities-buying-guide',
    title: 'Business Cards Ireland: Quantities, 350 gsm & Dublin Delivery Buying Guide',
    excerpt:
      'How to buy business cards in Ireland — fixed 85 × 55 mm on 350 gsm, packs from 100 (€35) to 1,000 (€160), 2 day Dublin delivery and 4–6 days nationwide from Ashbourne.',
    date: '2026-10-09',
    readTime: '8 min read',
    image: '/images/products/business-cards/business-cards-ireland-stack.jpg',
    imageAlt:
      'Business cards Ireland — 350 gsm stack of 85 × 55 mm cards',
    category: 'Retail Guide',
  },
  {
    slug: 'soup-containers-ireland-sizes-buying-guide',
    title: 'Soup Containers Ireland: 8–32oz Sizes, Lids & Wholesale Buying Guide',
    excerpt:
      'How to buy plain soup containers in Ireland — Spiritpak sizes from 8oz to 32oz, paper vs plastic lids, combi packs, compostable options, and nationwide delivery from Ashbourne for cafés and takeaways.',
    date: '2026-10-08',
    readTime: '8 min read',
    image: '/images/plain-packaging/10984485.webp',
    imageAlt:
      'Soup containers Ireland — 16oz Spiritpak soup cup wholesale for cafés',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-table-covers-ireland-sizes-buying-guide',
    title: 'Custom Table Covers Ireland: Sizes, MOQ & Exhibition Buying Guide',
    excerpt:
      'How to buy custom printed table covers in Ireland — sizes from 1.2 × 0.6 m to 6 × 1.5 m, custom measurements up to 1.5 m × 6 m, MOQ from one cover, and nationwide delivery from Ashbourne for exhibitions and events.',
    date: '2026-10-07',
    readTime: '8 min read',
    image: '/images/table-covers/custom-table-cover-ireland.jpg',
    imageAlt:
      'Custom table covers Ireland — fitted printed exhibition throw for event tables',
    category: 'Retail Guide',
  },
  {
    slug: 'cupcake-boxes-ireland-sizes-buying-guide',
    title: 'Cupcake Boxes Ireland: 6-Cavity Inserts, Cases & Wholesale Buying Guide',
    excerpt:
      'How to buy cupcake boxes in Ireland — 6-cavity boxes with inserts (242×165×75 mm), tulip and white muffin cases, hinged cake containers, case packs, and nationwide delivery from Ashbourne for bakeries and cafés.',
    date: '2026-10-06',
    readTime: '8 min read',
    image: '/images/plain-packaging/230000.webp',
    imageAlt:
      'Cupcake boxes Ireland — 6-cavity white cupcake box with inserts wholesale for bakeries',
    category: 'Wholesale Guide',
  },
  {
    slug: 'premium-leaflets-ireland-materials-buying-guide',
    title: 'Premium Leaflets Ireland: Metallic, Pearl & PVC Materials Buying Guide',
    excerpt:
      'How to buy premium leaflets in Ireland — metallic gold, silver and white, pearl marble, sulfate cardboard and waterproof PVC paper, sizes from A7 to A4, and nationwide delivery from Ashbourne for luxury brands and events.',
    date: '2026-10-05',
    readTime: '8 min read',
    image: '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-gold.jpg',
    imageAlt:
      'Premium leaflets Ireland — metallic gold special material flyer stock',
    category: 'Retail Guide',
  },
  {
    slug: 'kraft-carriers-ireland-sizes-buying-guide',
    title: 'Kraft Carriers Ireland: Small–XL Internal Handle Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy kraft carriers in Ireland — Small to XL internal-handle sizes, 200–250 case packs, plain vs printed bags, and nationwide delivery from Ashbourne for cafés, takeaways and retailers.',
    date: '2026-10-04',
    readTime: '8 min read',
    image: '/images/plain-packaging/180021.webp',
    imageAlt:
      'Kraft carriers Ireland — medium kraft internal handle bag wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'stage-backdrop-banners-ireland-sizes-buying-guide',
    title: 'Stage Backdrop Banners Ireland: 3×3 m Sizes, Materials & Event Buying Guide',
    excerpt:
      'How to buy stage backdrop banners in Ireland — 3×3 m and huge custom sizes up to 50 m, matte vs coated vs structured polyester, ring finishing, MOQ from one banner, and nationwide delivery from Ashbourne for festivals and conferences.',
    date: '2026-10-03',
    readTime: '8 min read',
    image:
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-open-air-festival.png',
    imageAlt:
      'Stage backdrop banners Ireland — huge custom printed festival banner on an open-air stage',
    category: 'Retail Guide',
  },
  {
    slug: 'rpet-hinged-salad-containers-ireland-sizes-buying-guide',
    title:
      'rPET Hinged Salad Containers Ireland: Round vs Square vs Oval & Wholesale Buying Guide',
    excerpt:
      'How to buy rPET hinged salad containers in Ireland — round, square and oval sizes from 250cc to 1000cc, case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for delis and cafés.',
    date: '2026-10-02',
    readTime: '8 min read',
    image: '/images/plain-packaging/120336.webp',
    imageAlt:
      'rPET hinged salad containers Ireland — clear 1000cc square salad tub wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'curved-banner-stands-ireland-sizes-buying-guide',
    title: 'Curved Banner Stands Ireland: Sizes, Kits & Exhibition Buying Guide',
    excerpt:
      'How to buy curved banner stands in Ireland — sizes from 3 m to 5 m, complete kit vs print only, single vs double-sided dye sublimation, MOQ from one unit, and nationwide delivery from Ashbourne for exhibitions and photo walls.',
    date: '2026-10-01',
    readTime: '8 min read',
    image:
      '/images/banners/curved-banner-stands/curved-banner-stand-ireland-curved-stretch-stand.jpg',
    imageAlt:
      'Curved banner stands Ireland — curved stretch stand with printed fabric on a frame',
    category: 'Retail Guide',
  },
  {
    slug: 'corrugated-clamshell-meal-boxes-ireland-sizes-buying-guide',
    title: 'Corrugated Clamshell Meal Boxes Ireland: #8–#56 Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy corrugated clamshell meal boxes in Ireland — #8 burger to #12 large, #13 long and #56 portion sizes, fold-out burger meal boxes, case packs, and nationwide delivery from Ashbourne.',
    date: '2026-09-30',
    readTime: '8 min read',
    image: '/images/plain-packaging/120091.webp',
    imageAlt:
      'Corrugated clamshell meal boxes Ireland — #8 burger clamshell wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'fabric-banner-stands-ireland-sizes-buying-guide',
    title: 'Fabric Banner Stands Ireland: Sizes, Kits & Trade Show Buying Guide',
    excerpt:
      'How to buy fabric banner stands in Ireland — sizes from 2.5 m to 6 m, complete kit vs graphic only, single vs double-sided print, MOQ from one unit, and nationwide delivery from Ashbourne for exhibitions and retail.',
    date: '2026-09-29',
    readTime: '8 min read',
    image: '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-exhibition-media-wall.jpg',
    imageAlt:
      'Fabric banner stands Ireland — exhibition media wall stretch fabric on aluminium frame',
    category: 'Retail Guide',
  },
  {
    slug: 'foil-chicken-bags-ireland-sizes-buying-guide',
    title: 'Foil Chicken Bags Ireland: Portion vs Standard vs Large & Wholesale Buying Guide',
    excerpt:
      'How to buy foil chicken bags in Ireland — portion, standard and large flat sizes, 500-piece case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for rotisserie and takeaway kitchens.',
    date: '2026-09-28',
    readTime: '8 min read',
    image: '/images/plain-packaging/120705.webp',
    imageAlt:
      'Foil chicken bags Ireland — standard foil rotisserie bag wholesale for takeaways',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-flags-ireland-sizes-buying-guide',
    title: 'Custom Printed Flags Ireland: Sizes, Materials & Club Buying Guide',
    excerpt:
      'How to buy custom printed flags in Ireland — Extra Small to Extra Large sizes, polyester vs recycled vs mesh, finishing options, MOQ from one flag, and nationwide delivery from Ashbourne for clubs, schools and events.',
    date: '2026-09-27',
    readTime: '8 min read',
    image: '/images/products/custom-printed-flags/custom-printed-flags-ireland-gaa-club.jpg',
    imageAlt:
      'Custom printed flags Ireland — full-colour GAA club flag for sports pitches',
    category: 'Retail Guide',
  },
  {
    slug: 'cake-cards-ireland-sizes-buying-guide',
    title: 'Cake Cards Ireland: Round vs Square Sizes & Bakery Wholesale Buying Guide',
    excerpt:
      'How to buy cake cards in Ireland — round and square boards from 7″ to 12″, 100-piece case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for bakeries and cafés.',
    date: '2026-09-26',
    readTime: '8 min read',
    image: '/images/plain-packaging/1022210.webp',
    imageAlt:
      'Cake cards Ireland — 8 inch round cake board wholesale for bakeries',
    category: 'Wholesale Guide',
  },
  {
    slug: 'flat-handle-paper-bags-ireland-sizes-buying-guide',
    title: 'Flat Handle Paper Bags Ireland: Sizes, MOQ & Café Buying Guide',
    excerpt:
      'How to buy flat handle paper bags in Ireland — Small, Medium, Large and XL sizes, 25-bag minimum, grease-proof lining, digital CMYK branding, and nationwide delivery from Ashbourne.',
    date: '2026-09-25',
    readTime: '8 min read',
    image: '/images/products/flat-handle-bags/1.png',
    imageAlt:
      'Flat handle paper bags Ireland — branded café and takeaway carrier bags',
    category: 'Retail Guide',
  },
  {
    slug: 'bagasse-meal-boxes-ireland-sizes-buying-guide',
    title: 'Bagasse Meal Boxes Ireland: Sizes, Compartments & Wholesale Buying Guide',
    excerpt:
      'How to buy bagasse meal boxes in Ireland — 9×9, 8×8 HP4, 1/2/3-compartment options, lunch and burger sizes, case packs, and nationwide wholesale delivery from Ashbourne.',
    date: '2026-09-24',
    readTime: '8 min read',
    image: '/images/plain-packaging/120158.webp',
    imageAlt:
      'Bagasse meal boxes Ireland — 8×8 HP4 compostable takeaway trays wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'twisted-handle-paper-bags-ireland-sizes-buying-guide',
    title: 'Twisted Handle Paper Bags Ireland: Sizes, MOQ & Retail Buying Guide',
    excerpt:
      'How to buy twisted handle paper bags in Ireland — Small, Medium and Large sizes, 20-bag minimum, digital CMYK branding, twisted vs flat vs die-cut, and nationwide delivery from Ashbourne.',
    date: '2026-09-23',
    readTime: '8 min read',
    image: '/images/products/twisted-handle-bags/1.png',
    imageAlt:
      'Twisted handle paper bags Ireland — premium retail carrier bags with logo',
    category: 'Retail Guide',
  },
  {
    slug: 'wooden-cutlery-ireland-sizes-buying-guide',
    title: 'Wooden Cutlery Ireland: Chip Forks, Sets & Wholesale Buying Guide',
    excerpt:
      'How to buy wooden cutlery in Ireland — chip forks, 160mm knives and forks, teaspoons, 3-in-1 sets, case packs, and nationwide wholesale delivery from Ashbourne.',
    date: '2026-09-22',
    readTime: '8 min read',
    image: '/images/plain-packaging/140046.webp',
    imageAlt:
      'Wooden cutlery Ireland — 3-in-1 wooden fork knife napkin set wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'luxury-die-cut-paper-bags-ireland-buying-guide',
    title: 'Luxury Die-Cut Paper Bags Ireland: Events, Boutiques & Buying Guide',
    excerpt:
      'How to buy luxury die-cut paper bags in Ireland — integrated handles, 170–250 gsm stock, digital CMYK from 20 bags, events and boutique buyers, and nationwide delivery from Ashbourne.',
    date: '2026-09-21',
    readTime: '8 min read',
    image: '/images/products/luxury-paper-bags/luxury-paper-bags-ireland-premium-die-cut.jpg',
    imageAlt:
      'Luxury die-cut paper bags Ireland — cream premium boutique carrier wholesale print',
    category: 'Retail Guide',
  },
  {
    slug: 'fish-and-chip-boxes-ireland-sizes-buying-guide',
    title: 'Fish & Chip Boxes Ireland: Small vs Large Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy corrugated fish & chip boxes in Ireland — small vs large sizes, 100-piece case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne for chippers and takeaways.',
    date: '2026-09-20',
    readTime: '8 min read',
    image: '/images/plain-packaging/1206643.webp',
    imageAlt:
      'Fish and chip boxes Ireland — large corrugated chipper tray wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-greaseproof-sheets-ireland-sizes-buying-guide',
    title: 'Custom Greaseproof Sheets Ireland: Sizes, MOQ & Buying Guide',
    excerpt:
      'How to buy custom printed greaseproof sheets in Ireland — sizes from 14×14 cm to 43×31.5 cm, 500-piece MOQ, 1/2/full colour food-safe print on 45 gsm white paper, and nationwide delivery from Ashbourne.',
    date: '2026-09-19',
    readTime: '8 min read',
    image:
      '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-branded-burger-wrap.jpg',
    imageAlt:
      'Custom greaseproof sheets Ireland — branded white greaseproof burger wrap wholesale print',
    category: 'Retail Guide',
  },
  {
    slug: 'foil-containers-ireland-sizes-buying-guide',
    title: 'Foil Containers Ireland: Sizes, Lids & Wholesale Buying Guide',
    excerpt:
      'How to buy foil containers in Ireland — 4×5, 4×8, 6×9 and 9×9 sizes, lid combos vs separate lids, half-gastro trays, and nationwide wholesale delivery from Ashbourne.',
    date: '2026-09-18',
    readTime: '8 min read',
    image: '/images/plain-packaging/10928.webp',
    imageAlt: 'Foil containers Ireland — 4×8 aluminium foil trays with lids wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'labels-on-a-roll-ireland-buying-guide',
    title: 'Labels on a Roll Ireland: Shapes, Materials, Dispensers & Buying Guide',
    excerpt:
      'How to buy custom labels on a roll in Ireland — round jar labels, glossy PP vs matt vs NatureFlex, dispenser boxes, roll winding and cores, and nationwide delivery from Ashbourne.',
    date: '2026-09-17',
    readTime: '8 min read',
    image:
      '/images/products/labels-on-a-roll/labels-on-a-roll-ireland-round-jar-product-label.png',
    imageAlt: 'Labels on a roll Ireland — custom round jar product label wholesale print',
    category: 'Retail Guide',
  },
  {
    slug: 'custom-event-stamp-next-day-dublin',
    title: 'Custom Event Stamp Made & Delivered the Next Day – A Print n Pack Rush Job',
    excerpt:
      'Need a custom stamp urgently in Dublin? How Print n Pack created and delivered a personalised wooden event stamp within one day for a last-minute event.',
    date: '2026-09-16',
    readTime: '5 min read',
    image: '/images/blog/custom-event-stamp/custom-event-stamp-dublin-e-and-j.jpg',
    imageAlt:
      'Custom event stamp Dublin — wooden handle stamp pressing an E&J wreath monogram onto stationery',
    category: 'Case Study',
  },
  {
    slug: 'sos-grab-bags-ireland-sizes-buying-guide',
    title: 'SOS Grab Bags Ireland: Sizes, Plain vs Printed & Wholesale Buying Guide',
    excerpt:
      'How to buy SOS grab bags in Ireland — kraft takeaway sizes, plain case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne.',
    date: '2026-09-16',
    readTime: '8 min read',
    image: '/images/products/sos-bags/1.png',
    imageAlt: 'SOS grab bags Ireland — kraft takeaway paper bags wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'kerala-cafe-printed-paper-bags-dublin',
    title: 'Kerala Cafe Dublin: How 1,000 Printed Paper Bags Were Enough for Branding',
    excerpt:
      'PrintNPack printed 1,000 branded white paper bags for Kerala Cafe in Coolmine, Dublin — logo, Instagram QR and contact details. Flat-handle bags start from 25.',
    date: '2026-09-15',
    readTime: '6 min read',
    image: '/images/blog/kerala-cafe/kerala-cafe-printed-paper-bag-dublin.jpg',
    imageAlt:
      'Kerala Cafe Coolmine Dublin — custom printed white paper bag with palm tree logo and Instagram QR',
    category: 'Case Study',
  },
  {
    slug: 'luxury-magnetic-closure-boxes-ireland-buying-guide',
    title:
      'Luxury Magnetic Closure Boxes Ireland: Foil, Embossing & Corporate Gift Buying Guide',
    excerpt:
      'How to buy luxury magnetic closure boxes in Ireland — foil stamping, embossing, spot UV, inserts for cosmetics, jewellery and corporate gifts, and nationwide delivery from Ashbourne.',
    date: '2026-09-15',
    readTime: '8 min read',
    image:
      '/images/products/luxury-magnetic-closure-boxes/luxury-magnetic-closure-box-ireland-gold-foil.jpg',
    imageAlt:
      'Luxury magnetic closure boxes Ireland — forest green rigid gift box with gold foil logo',
    category: 'Retail Guide',
  },
  {
    slug: 'disposable-gloves-ireland-nitrile-vs-vinyl-buying-guide',
    title: 'Disposable Gloves Ireland: Nitrile vs Vinyl, Sizes & Wholesale Buying Guide',
    excerpt:
      'How to buy disposable gloves in Ireland — nitrile vs vinyl, powder-free options, S–XL sizes, case packs, and nationwide wholesale delivery from Ashbourne.',
    date: '2026-09-14',
    readTime: '8 min read',
    image: '/images/plain-packaging/170054.webp',
    imageAlt: 'Disposable gloves Ireland — blue powder-free nitrile catering gloves wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-printed-tissue-paper-ireland-buying-guide',
    title:
      'Custom Printed Tissue Paper Ireland: Ecommerce Unboxing, Logo vs Pattern & Buying Guide',
    excerpt:
      'How to buy custom printed tissue paper in Ireland — logo versus pattern print, colours and eco options for ecommerce and boutiques, and nationwide delivery from Ashbourne.',
    date: '2026-09-13',
    readTime: '8 min read',
    image:
      '/images/products/custom-printed-tissue-paper/luxury-custom-printed-tissue-paper-black-gold-ireland.jpg',
    imageAlt: 'Custom printed tissue paper Ireland — black tissue with gold logo pattern',
    category: 'Retail Guide',
  },
  {
    slug: 'biobox-containers-ireland-sizes-buying-guide',
    title: 'Biobox Containers Ireland: Sizes No.1–No.12, Kraft vs White & Wholesale Buying Guide',
    excerpt:
      'How to buy biobox containers in Ireland — No.1 to No.12 kraft and white takeaway food boxes, case packs, tiered wholesale pricing, and nationwide delivery from Ashbourne.',
    date: '2026-09-12',
    readTime: '8 min read',
    image: '/images/plain-packaging/120090.webp',
    imageAlt: 'Biobox containers Ireland — kraft No.8 takeaway food boxes wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-cake-boxes-ireland-buying-guide',
    title: 'Custom Cake Boxes Ireland: Window Styles, Luxury Finishes & Bakery Buying Guide',
    excerpt:
      'How to buy custom printed cake boxes in Ireland — window panels, inserts, handles, foil and embossing, food-safe boards for bakeries, and nationwide delivery from Ashbourne.',
    date: '2026-09-11',
    readTime: '8 min read',
    image: '/images/products/custom-cake-boxes/custom-cake-boxes-ireland-luxury-navy-cupcake-window.jpg',
    imageAlt: 'Custom cake boxes Ireland — navy cupcake box with display window',
    category: 'Bakery Guide',
  },
  {
    slug: 'branded-clothing-ireland-guide',
    title: 'Branded Clothing Ireland: Promotional Wear, Workwear & Company Logos',
    excerpt:
      'How Irish businesses buy branded clothing — promotional t-shirts, company clothing with logo, embroidery vs print, from €12, nationwide from Ashbourne.',
    date: '2026-09-15',
    readTime: '7 min read',
    image: '/images/apparel/POLO SHIRT MOCK UP 1.jpg',
    imageAlt: 'Branded clothing Ireland — custom polo with company logo',
    category: 'Apparel Guide',
  },
  {
    slug: 'poster-printing-ireland-guide',
    title: 'Poster Printing Ireland: Sizes A4–A0, Paper, Cost & Turnaround',
    excerpt:
      'Poster prints from A4 to A0 on 170gsm and 200gsm paper. From €8, no minimum order, 1–3 day print from Ashbourne.',
    date: '2026-09-15',
    readTime: '6 min read',
    image: '/ifa/product/Poster/single_poster.jpg',
    imageAlt: 'Poster printing Ireland — custom A1 poster print',
    category: 'Print Guide',
  },
  {
    slug: 'refuse-sacks-ireland-buying-guide',
    title: 'Refuse Sacks Ireland: Sizes, Hi-Grade vs Standard & Wholesale Buying Guide',
    excerpt:
      'How to buy refuse sacks and bin bags in Ireland — 26×44 sizes, hi-grade vs standard, clear and Greensack options, case packs from around €18, and nationwide delivery from Ashbourne.',
    date: '2026-09-10',
    readTime: '8 min read',
    image: '/images/plain-packaging/150003.webp',
    imageAlt: 'Refuse sacks Ireland — hi-grade black bin bags wholesale',
    category: 'Wholesale Guide',
  },
  {
    slug: 'custom-napkins-uk-ireland-europe',
    title: 'Custom Napkins UK, Ireland & Europe: Printed, Personalised & Branded Guide',
    excerpt:
      'Custom printed napkins for restaurants, pubs, hotels and weddings across Ireland, the UK and Europe — sizes, linen-feel vs paper, quotes from 25, and delivery from Ashbourne.',
    date: '2026-08-27',
    readTime: '12 min read',
    image: '/images/blog/custom-napkins/custom-napkins-uk-ireland-restaurant-table.jpg',
    imageAlt: 'Custom napkins UK and Ireland — branded restaurant napkins on a dining table',
    category: 'Hospitality Guide',
  },
  {
    slug: 'coffee-cups-ireland-guide',
    title: 'Coffee Cups Ireland: Plain vs Custom Printed Buying Guide',
    excerpt:
      'Plain wholesale double wall coffee cups vs custom printed branded cups, sizes from 4oz to 16oz, compostable options, pricing, and how to order coffee cups in Ireland.',
    date: '2026-08-26',
    readTime: '7 min read',
    image: '/images/plain-packaging/100070.webp',
    imageAlt: 'Coffee cups Ireland — plain and custom printed takeaway cups',
    category: 'Hospitality Guide',
  },
  {
    slug: 'roll-up-banner-printing-ireland',
    title: 'Roll Up Banner Printing Ireland: Cost, Dublin Delivery & Turnaround',
    excerpt:
      'Roll up banner printing from €80 with a heavy cassette. Artwork reprints from €35. Dublin delivery, Ashbourne collection, 2–3 day turnaround, pull up vs roller banners, and no minimum order.',
    date: '2026-08-26',
    readTime: '9 min read',
    image: '/ifa/product/rollup/2.png',
    imageAlt: 'Roll up banner printing Ireland — pull up banner with aluminium stand',
    category: 'Print Guide',
  },
  {
    slug: 'roll-up-banners-ireland-guide',
    title: 'Roll Up Banner Sizes Ireland: Pull Up, Roller Specs & Meath Printing',
    excerpt:
      'Standard roller banner size is 1000 × 2000 mm. Pull up banners printed in Meath from €80. Specs, 850/1000/1200 mm sizes, and extra wide XXL up to €450.',
    date: '2026-08-26',
    readTime: '7 min read',
    image: '/ifa/product/rollup/1.png',
    imageAlt: 'Roll up banners Ireland — pull up banner with aluminium stand',
    category: 'Print Guide',
  },
  {
    slug: 'extra-wide-roll-up-banners-ireland-guide',
    title: 'Extra Wide Roll Up Banners Ireland: 2m XL Sizes, NI Delivery & Trade Show Guide',
    excerpt:
      'How to choose XL, XXL and XXXL extra wide roll up banners in Ireland — 2m width, 3m height, B1 indoor venues, Northern Ireland and UK shipping.',
    date: '2026-08-19',
    readTime: '7 min read',
    image: '/ifa/product/extra-wide-rollup/hero-standout-3m.jpg',
    imageAlt: 'Extra wide 2m x 3m roll up banner Ireland with Silver XL stand',
    category: 'Print Guide',
  },
  {
    slug: 'printing-ashbourne-guide',
    title: 'Printing in Ashbourne Guide: Artwork Tips & What to Print Locally',
    excerpt:
      'What you can print locally in Ashbourne, how to prepare artwork, fast turnaround tips, and practical advice for posters, certificates, flyers and business print.',
    date: '2026-06-23',
    readTime: '10 min read',
    image: '/ifa/product/Poster/single_poster.jpg',
    imageAlt: 'Poster printing in Ashbourne at PrintNPack',
    category: 'Local Print Guide',
  },
  {
    slug: 'eu-ppwr-packaging-regulation-ireland-2026',
    title: 'EU Packaging Regulation Ireland 2026: What the PPWR Means for Irish Food Businesses',
    excerpt:
      'The EU Packaging and Packaging Waste Regulation (PPWR) becomes Irish law automatically on 12 August 2026. This guide explains the PFAS ban, recyclability mandates, EPR fee changes, and how Irish restaurants, takeaways, and retailers can get compliant packaging now — before the deadline rush.',
    date: '2026-02-20',
    readTime: '9 min read',
    image: '/images/products/bagasse-burger-box/1.png',
    imageAlt: 'PPWR-compliant bagasse burger boxes Ireland – PFAS-free eco food packaging',
    category: 'Compliance Guide',
  },
  {
    slug: 'business-stamps-ireland-guide',
    title: 'Business Stamps Ireland | Custom Rubber & Company Stamps from €15',
    excerpt:
      'Custom rubber stamps, company stamps and invoice stamps from €15. Self-inking vs traditional and how to order from Ashbourne.',
    date: '2026-06-21',
    readTime: '7 min read',
    image: '/images/rubber-stamps/RubberStamp_10.jpg',
    imageAlt: 'Business stamps Ireland — custom company and invoice rubber stamps',
    category: 'Print Guide',
  },
  {
    slug: 'personalised-napkins-ireland-guide',
    title: 'Personalised Napkins Ireland | Printed Napkins from 25',
    excerpt:
      'Personalised and branded napkins from 25 — cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm, plus linen-feel wedding napkins.',
    date: '2026-06-21',
    readTime: '8 min read',
    image: '/images/hero/napkin.svg',
    imageAlt: 'Personalised napkins Ireland — branded restaurant and wedding napkins',
    category: 'Hospitality Guide',
  },
  {
    slug: 'foamex-boards-ireland-guide',
    title: 'Foamex Board Ireland | 3mm, 5mm & 10mm Printed Foam Signs',
    excerpt:
      'Foamex board printing in Ireland — 3mm vs 5mm vs 10mm, sheet sizes, indoor vs outdoor, and foamex vs Correx.',
    date: '2026-06-21',
    readTime: '7 min read',
    image: '/ifa/product/foamex/3mm-Printed-Foamex-Boards-XL-Displays.avif',
    imageAlt: 'Foamex boards Ireland — custom PVC foam board signage',
    category: 'Signage Guide',
  },
  {
    slug: 'burger-boxes-ireland-guide',
    title: 'Burger Boxes Ireland: Plain vs Printed, Bagasse & Eco Options',
    excerpt:
      'Plain wholesale vs custom printed burger boxes, bagasse vs corrugated, biodegradable options, sizes, and how to order burger packaging in Ireland.',
    date: '2026-06-21',
    readTime: '8 min read',
    image: '/images/products/bagasse-burger-box/1.png',
    imageAlt: 'Burger boxes Ireland — plain and custom printed bagasse packaging',
    category: 'Hospitality Guide',
  },
  {
    slug: 'banner-sizes-ireland',
    title: 'Banner Sizes Ireland: PVC Outdoor & Roll-Up Banner Size Guide',
    excerpt:
      'Standard PVC banner sizes (2×4, 3×6, 4×8, 5×10) and roll-up dimensions for Irish shops, schools, and events — with pricing from €25.',
    date: '2026-06-21',
    readTime: '6 min read',
    image: '/ifa/product/banner/1666183881.webp',
    imageAlt: 'Standard banner sizes Ireland — PVC outdoor and roll-up banners',
    category: 'Print Guide',
  },
  {
    slug: 'banner-printing-ireland-guide',
    title: 'Banner Printing in Ashbourne, Dublin and Meath: Cost, Materials and Turnaround Guide',
    excerpt:
      'How much does banner printing cost in Ireland? PVC vs mesh, roll-up sizes, artwork tips, eyelets, and urgent turnaround — a practical guide for shops, schools, and events.',
    date: '2026-06-20',
    readTime: '8 min read',
    image: '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp',
    imageAlt: 'Banner printing Ireland — custom PVC and roll-up banners',
    category: 'Print Guide',
  },
  {
    slug: 'trade-show-banners-decals-ireland',
    title: 'Trade Show Banners and Custom Decals in Ireland: The Complete High-Impact Marketing Guide',
    excerpt:
      'High quality trade show banners and custom decals in Ireland. Where they work best, why demand is rising, and how to choose the right option for your business — fast turnaround and affordable pricing for SMEs.',
    date: '2026-02-18',
    readTime: '9 min read',
    image: '/ifa/product/rollup/1.png',
    imageAlt: 'Trade show banners and custom decals Ireland – roll-up banners and exhibition displays',
    category: 'Print Guide',
  },
  {
    slug: 'corriboard-boards-ireland',
    title: 'Correx Boards Ireland | Corriboard Signs, Election & Site Boards',
    excerpt:
      'Printed Correx / corriboard boards in Ireland for election signs, property boards and site signage. Waterproof, 1–3 day print, nationwide delivery.',
    date: '2026-02-18',
    readTime: '7 min read',
    image: '/ifa/product/corriboard/corrugated-plastic-signs.jpg',
    imageAlt: 'Corriboard (Correx) boards Ireland – outdoor signage printing',
    category: 'Print Guide',
  },
  {
    slug: 'custom-vinyl-stickers-ireland',
    title: 'Custom Vinyl Stickers Ireland: The Complete Guide to Materials, Uses & Ordering',
    excerpt:
      'Window stickers, car decals, transparent labels, frosted vinyl — this guide covers every type of custom vinyl sticker available in Ireland, how to choose the right material, and how to order with fast nationwide delivery.',
    date: '2026-02-18',
    readTime: '8 min read',
    image: '/ifa/product/vinylstk/Vinyl-Decals-_-Stickers.jpg',
    imageAlt: 'Custom vinyl stickers and decals Ireland – window stickers and car graphics',
    category: 'Print Guide',
  },
  {
    slug: 'greenspirit-eco-packaging-ireland',
    title: 'Greenspirit Eco Packaging Ireland: Compostable Cups, Cutlery & Nationwide Delivery',
    excerpt:
      'PrintNPack stocks 50+ Greenspirit compostable and eco-friendly products — aqueous hot cups, bagasse lids, wooden cutlery, greaseproof sheets and kraft trays. Plain wholesale case pricing with delivery across Ireland.',
    date: '2026-07-07',
    readTime: '9 min read',
    image: '/images/plain-packaging/100103.webp',
    imageAlt: 'Greenspirit compostable hot cups Ireland – eco-friendly wholesale packaging',
    category: 'Sustainability',
  },
  {
    slug: 'eco-friendly-pizza-box-paper-bags-burger-boxes-ireland',
    title: 'Eco Friendly Pizza Box, Paper Bags & Burger Boxes Ireland',
    excerpt:
      'Where to buy eco friendly pizza box wholesale in Ireland, recyclable paper bags for takeaway, and compostable burger boxes — with product links and compliance tips for Irish restaurants.',
    date: '2026-06-17',
    readTime: '8 min read',
    image: '/images/pizza-boxes/PIZZA_BOX_2.jpg',
    imageAlt: 'Eco friendly pizza box Ireland – recyclable kraft corrugated wholesale',
    category: 'Sustainability',
  },
  {
    slug: 'custom-pizza-box-cost-ireland',
    title: 'How Much Do Custom Printed Pizza Boxes Cost in Ireland?',
    excerpt:
      'Custom pizza box pricing explained — per-unit costs, MOQ from 500 units, what affects print price, and when plain case packs are the better option.',
    date: '2026-06-23',
    readTime: '5 min read',
    image: '/images/pizza-boxes/PIZZA_BOX_5.jpg',
    imageAlt: 'Custom printed pizza box cost Ireland – pricing guide',
    category: 'Pricing Guide',
  },
  {
    slug: 'pizza-box-sizes-ireland',
    title: 'Pizza Box Sizes Ireland | 7–16 Inch Wholesale Takeaway Guide',
    excerpt:
      '7" to 16" pizza box sizes for Irish takeaways — which wholesale sizes to stock, custom print options, and how to order.',
    date: '2026-02-12',
    readTime: '6 min read',
    image: '/images/pizza-boxes/PIZZA_BOX_1.jpg',
    imageAlt: 'Custom pizza boxes Ireland – various sizes',
    category: 'Packaging Guide',
  },
  {
    slug: 'eco-packaging-for-takeaways-ireland',
    title: 'Eco Packaging for Takeaways Ireland: How to Switch to Sustainable Food Packaging',
    excerpt:
      'Irish consumers are choosing businesses that care about the planet. This guide covers the best eco-friendly food packaging options available in Ireland — from bagasse burger boxes to plain napkins wholesale — and how to make the switch without blowing your budget.',
    date: '2026-02-13',
    readTime: '7 min read',
    image: '/images/products/bagasse-burger-box/1.png',
    imageAlt: 'Eco-friendly bagasse burger boxes Ireland',
    category: 'Sustainability',
  },
  {
    slug: 'leaflet-printing-ireland-guide',
    title: 'Leaflet Printing Ireland: Sizes, Paper Stocks & What Actually Works for Local Marketing',
    excerpt:
      'Leaflet printing remains one of the highest-ROI marketing channels for local Irish businesses. This guide covers every size from A6 to A3, paper weights, gloss vs silk, folding options, and practical distribution tips — so your print run actually generates customers.',
    date: '2026-02-13',
    readTime: '7 min read',
    image: '/images/products/a5-leaflet.png',
    imageAlt: 'A5 leaflet printing Ireland – flyers for local businesses',
    category: 'Print Guide',
  },
  {
    slug: 'paper-bags-with-logo-ireland',
    title: 'Paper Bags with Logo Ireland: A Guide for Retailers, Cafés & Food Businesses',
    excerpt:
      'Every branded bag that leaves your business is a moving advertisement. This guide covers twisted handle, flat handle, and SOS paper bags — explaining which style suits your business, what GSM to choose, and how to get the best wholesale price.',
    date: '2026-02-13',
    readTime: '6 min read',
    image: '/images/products/twisted-handle-bags/1.png',
    imageAlt: 'Custom branded paper bags with logo Ireland',
    category: 'Packaging Guide',
  },
  {
    slug: 'printed-paper-bag-cost-ireland',
    title: 'How Much Do Printed Paper Bags Cost in Ireland?',
    excerpt:
      'Printed paper bag pricing explained — flat handle from €0.24/unit, twisted handle from €0.35/unit, MOQ 500, and when plain case bags are cheaper.',
    date: '2026-06-23',
    readTime: '5 min read',
    image: '/images/products/flat-handle-bags/1.png',
    imageAlt: 'Printed paper bag cost Ireland – pricing guide',
    category: 'Pricing Guide',
  },
  {
    slug: 'plain-packaging-wholesale-ireland',
    title: 'Plain Packaging Wholesale Ireland: How to Buy Catering Supplies in Bulk',
    excerpt:
      'Buying plain packaging wholesale in Ireland does not need to be complicated. This guide covers what to stock, how to evaluate a supplier, and practical ways to reduce your per-unit cost on napkins, food containers, bags, and catering supplies.',
    date: '2026-02-13',
    readTime: '6 min read',
    image: '/images/plain-packaging/100396.webp',
    imageAlt: 'Plain packaging wholesale Ireland – bulk catering supplies',
    category: 'Wholesale Guide',
  },
  {
    slug: 'packaging-prices-ireland-covid-shipping',
    title: 'Why Packaging Prices Have Been All Over the Place — And What Irish Businesses Can Do About It',
    excerpt:
      'COVID factory shutdowns, dependency on Chinese manufacturing, and a container shipping crisis that pushed freight rates up by 800% — here is the full story of what drove Irish packaging prices up, what brought some of them back down, and why sustainable packaging is partly a response to all three.',
    date: '2026-02-13',
    readTime: '8 min read',
    image: '/images/plain-packaging/100396.webp',
    imageAlt: 'Packaging supply chain Ireland – COVID and shipping price impacts',
    category: 'Industry Insight',
  },
  {
    slug: 'irish-restaurant-industry-delivery-2025',
    title: 'The Irish Restaurant Industry in 2025: Delivery Platforms, Commission Costs & the Models That Are Surviving',
    excerpt:
      "Ireland's foodservice market is worth a record €9.8 billion — yet over 600 restaurants have closed since the VAT hike. We break down platform commission economics, the food delivery boom, and the business models Irish operators are using to stay alive.",
    date: '2026-02-13',
    readTime: '12 min read',
    image: '/images/pizza-boxes/PIZZA_BOX_3.jpg',
    imageAlt: 'Irish restaurant delivery packaging – pizza boxes and takeaway supplies',
    category: 'Industry Insight',
  },
  {
    slug: 'packaging-costs-ireland-restaurants-2025-2026',
    title: 'Irish Restaurants & Packaging Costs in 2025–2026: What the Data Actually Shows',
    excerpt:
      'Packaging costs for Irish restaurants peaked +39% above 2019 levels and remain +24% higher today. Here is the full data on what drove the spike, what PPWR means for Irish food businesses, and how operators are cutting cost-per-order.',
    date: '2026-02-13',
    readTime: '10 min read',
    image: '/images/pizza-boxes/PIZZA_BOX_1.jpg',
    imageAlt: 'Irish restaurant packaging costs 2025-2026 – cost data and trends',
    category: 'Industry Data',
  },
  {
    slug: 'eps-polystyrene-packaging-ireland-legal-2025',
    title: 'Expanded Polystyrene (EPS) in Ireland: What Is Banned, What Is Still Legal, and What Changes by 2030',
    excerpt:
      'EPS single-use food containers have been illegal in Ireland since July 2021 — but not all EPS is banned. This guide covers the legal status of polystyrene packaging, the fish box exception, recycling reality in Ireland, and what PPWR means for Irish businesses by 2030.',
    date: '2026-02-13',
    readTime: '11 min read',
    image: '/images/products/bagasse-burger-box/1.png',
    imageAlt: 'Eco packaging Ireland – sustainable alternatives to expanded polystyrene EPS',
    category: 'Compliance Guide',
  },
];

export default function BlogIndex() {
  const title = 'Resources & Guides | PrintNPack Ireland';
  const description =
    'Practical guides on packaging sizes, eco-friendly options, printing tips, and wholesale supplies for Irish takeaways, restaurants, and retailers.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/blog`} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${siteUrl}/blog`} />
        <meta property="og:site_name" content="PrintNPack Ireland" />
        <meta property="og:locale" content="en_IE" />
      </Head>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header */}
        <div className="mb-12">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Resources</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Packaging &amp; Print Guides
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl">
            Practical advice on custom packaging, eco-friendly options, print formats, and wholesale
            supplies — written for Irish businesses.
          </p>
        </div>

        {/* Post grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative h-52 w-full">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-slate-400 text-xs">{post.readTime}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors leading-snug mb-3">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 text-sm font-medium hover:underline"
                >
                  Read the guide →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-slate-900 rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Need packaging for your business?</h2>
          <p className="text-slate-400 mb-6">
            Get a free quote on custom pizza boxes, eco-friendly packaging, plain napkins wholesale, and more.
            We deliver across all of Ireland.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quote"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/products"
              className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
