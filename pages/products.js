import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import products from '../data/products';
import { useRouter } from 'next/router';
import { SITE_URL } from '../lib/site';
import { buildProductListItem, parsePriceString } from '../lib/schema';
import RelatedSeoLinks from '../components/seo/RelatedSeoLinks';
import PrintedCatalog from '../components/catalog/PrintedCatalog';
import { FaBoxOpen, FaPrint, FaTags, FaFileAlt, FaTshirt, FaStamp, FaFlag } from 'react-icons/fa';

const PAGE_URL = `${SITE_URL}/products`;
const PAGE_TITLE = 'Print & Packaging Products Ireland | PrintNPack Ashbourne';
const PAGE_DESCRIPTION =
  'Custom print and packaging products in Ireland — pizza boxes, paper bags from 20, banners, leaflets, foamex and food packaging. Nationwide delivery from Ashbourne, Co. Meath.';
const PAGE_KEYWORDS =
  'printing ireland, print and packaging ireland, custom pizza boxes ireland, printed paper bags ireland, roll up banners ireland, leaflet printing ireland, foamex boards, food packaging ireland, packaging supplier ireland, PrintNPack';
const OG_IMAGE = `${SITE_URL}/images/pizza-boxes/PIZZA_BOX_1.jpg`;

// ─── Category Config ──────────────────────────────────────────────────────────
const mainGroups = [
  {
    id: 'packaging',
    name: 'Food & Retail Packaging',
    shortName: 'Packaging',
    description: 'Pizza boxes, bags, burger boxes and hospitality stock',
    categories: ['Food Packaging', 'Retail Packaging', 'Eco-Friendly Packaging', 'Shipping', 'Hospitality Products', 'Branded Items'],
    icon: FaBoxOpen,
    activeClasses: 'bg-orange-600 text-white border-orange-600',
    iconBg: 'bg-orange-100 text-orange-600',
  },
  {
    id: 'banners-stands-frames',
    name: 'Banners, Stands and Frames',
    shortName: 'Banners',
    description: 'Vinyl banners, roll-ups, fabric stands and frames',
    categories: ['Banners, Stands and Frames'],
    icon: FaFlag,
    activeClasses: 'bg-indigo-600 text-white border-indigo-600',
    iconBg: 'bg-indigo-100 text-indigo-600',
  },
  {
    id: 'flags',
    name: 'Flags',
    shortName: 'Flags',
    description: 'Beach flags, feather flags and custom flags',
    categories: ['Flags'],
    icon: FaFlag,
    activeClasses: 'bg-green-700 text-white border-green-700',
    iconBg: 'bg-green-100 text-green-700',
  },
  {
    id: 'wide-format',
    name: 'Wide Format Printing',
    shortName: 'Wide Format',
    description: 'Posters, foamex and correx boards',
    categories: ['Wide Format'],
    icon: FaPrint,
    activeClasses: 'bg-purple-600 text-white border-purple-600',
    iconBg: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'stickers-labels',
    name: 'Stickers and Labels',
    shortName: 'Stickers & Labels',
    description: 'Vinyl stickers, decals and labels on a roll',
    categories: ['Stickers & Labels'],
    icon: FaTags,
    activeClasses: 'bg-pink-600 text-white border-pink-600',
    iconBg: 'bg-pink-100 text-pink-600',
  },
  {
    id: 'coasters',
    name: 'Printed Coasters',
    shortName: 'Coasters',
    description: 'Round coasters and 1.4 mm beer mats',
    categories: ['Coasters'],
    icon: FaFileAlt,
    activeClasses: 'bg-amber-700 text-white border-amber-700',
    iconBg: 'bg-amber-100 text-amber-700',
  },
  {
    id: 'balloons',
    name: 'Printed Balloons',
    shortName: 'Balloons',
    description: 'Latex balloons with a one-colour logo',
    categories: ['Balloons'],
    icon: FaPrint,
    activeClasses: 'bg-rose-600 text-white border-rose-600',
    iconBg: 'bg-rose-100 text-rose-600',
  },
  {
    id: 'leaflets',
    name: 'Leaflets & Flyers',
    shortName: 'Leaflets',
    description: 'Leaflets, flyers, business cards and NCR books',
    categories: ['Leaflets', 'NCR Books', 'Food Service'],
    icon: FaFileAlt,
    activeClasses: 'bg-sky-600 text-white border-sky-600',
    iconBg: 'bg-sky-100 text-sky-600',
  },
  {
    id: 'clothing',
    name: 'Branded Clothing',
    shortName: 'Clothing',
    description: 'Custom branded apparel for your team',
    categories: ['Apparel'],
    icon: FaTshirt,
    activeClasses: 'bg-emerald-600 text-white border-emerald-600',
    iconBg: 'bg-emerald-100 text-emerald-600',
    redirect: '/clothing',
  },
  {
    id: 'rubber-stamps',
    name: 'Rubber Stamps',
    shortName: 'Stamps',
    description: 'Custom stamps for offices and businesses',
    categories: ['Stamps'],
    icon: FaStamp,
    activeClasses: 'bg-stone-600 text-white border-stone-600',
    iconBg: 'bg-stone-100 text-stone-600',
  },
];

const HERO_SHOWCASE_IDS = [
  'custom-pizza-boxes-ireland',
  'flat-handle-paper-bags',
  'roll-up-banner-stands',
  'eco-bagasse-burger-boxes',
];

const STAT_PILLS = [
  { value: '22+', label: 'Products' },
  { value: '500+', label: 'Unit MOQ' },
  { value: '5–7 Day', label: 'Production' },
  { value: '100%', label: 'Irish Business' },
];

const POPULAR_LINKS = [
  { label: 'Pizza Boxes', href: '/pizza-boxes-ireland' },
  { label: 'Cake Boxes', href: '/custom-cake-boxes-ireland' },
  { label: 'Paper Bags', href: '/printed-flat-handle-bags-ireland' },
  { label: 'Hot Cups', href: '/hot-cups-ireland' },
  { label: 'Custom Coffee Cups', href: '/custom-printed-coffee-cups-ireland' },
  { label: 'Luxury Paper Bags', href: '/luxury-paper-bags-ireland' },
  { label: 'Rope Handle Bags', href: '/luxury-rope-handle-bags-ireland' },
  { label: 'Magnetic Gift Boxes', href: '/luxury-magnetic-closure-boxes-ireland' },
  { label: 'Tissue Paper', href: '/custom-printed-tissue-paper-ireland' },
  { label: 'Printed Ribbon', href: '/printed-ribbon-ireland' },
  { label: 'Luxury Tissue', href: '/luxury-tissue-paper-ireland' },
  { label: 'Custom Printed Napkins', href: '/custom-printed-napkins' },
  { label: 'Pocket Napkins', href: '/pocket-napkins-ireland' },
  { label: 'Plain Packaging', href: '/plain-packaging' },
  { label: 'Roll-Up Banners', href: '/roll-up-banners-ireland' },
  { label: 'Custom Flags', href: '/custom-printed-flags-ireland' },
  { label: 'Table Covers', href: '/custom-table-covers-ireland' },
  { label: 'Vinyl Stickers', href: '/vinyl-stickers' },
  { label: 'Labels on a Roll', href: '/labels-on-a-roll' },
  { label: 'Wedding Envelopes', href: '/wedding-envelopes-ireland' },
  { label: 'Cocktail Napkins', href: '/products/cocktail-napkins' },
  { label: 'Wedding Napkins', href: '/wedding-napkins-ireland' },
  { label: 'Kraft Wedding Napkins', href: '/wedding-kraft-napkins-ireland' },
  { label: 'Wedding Boards', href: '/wedding-boards-ireland' },
  { label: 'Wedding Menus', href: '/wedding-menus-place-cards-ireland' },
  { label: 'Order of the Day Cards', href: '/wedding-order-thank-you-cards-ireland' },
  { label: 'Premium Leaflets', href: '/premium-leaflets-ireland' },
  { label: 'Business Cards', href: '/business-cards-ireland' },
  { label: 'Printed Coasters', href: '/printed-coasters-ireland' },
  { label: 'Beer Mats', href: '/beer-mats-ireland' },
  { label: 'Balloons', href: '/printed-balloons-ireland' },
  { label: 'Wedding Coasters', href: '/wedding-coasters-ireland' },
  { label: 'NCR Pads', href: '/ncr-pads-ireland' },
  { label: 'Greaseproof Sheets', href: '/greaseproof-sheets-ireland' },
  { label: 'Fabric Banner Stands', href: '/fabric-banner-stands-ireland' },
  { label: 'Curved Banner Stands', href: '/curved-banner-stands-ireland' },
  { label: 'Stage Backdrop Banners', href: '/stage-backdrop-banners-ireland' },
  { label: 'Leaflets', href: '/services/leaflets' },
  { label: 'Printing Services', href: '/printing-ireland' },
];

const DELIVERY_AREAS = [
  { area: 'Dublin', detail: 'Same-week delivery to Dublin city and county' },
  { area: 'Cork & Munster', detail: 'Regular supply to Cork, Limerick and Kerry' },
  { area: 'Galway & West', detail: 'Wholesale and printed stock to Connacht' },
  { area: 'Nationwide', detail: 'All counties — Leinster, Ulster and beyond' },
];

const WHY_US = [
  {
    title: 'Quality Guaranteed',
    desc: 'Every order is proofed and reviewed before it leaves our Ashbourne warehouse.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: '5–7 Day Production',
    desc: 'Fast turnaround on custom print runs, with nationwide delivery included.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Support',
    desc: 'A named account manager for repeat B2B and wholesale orders.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Volume Pricing',
    desc: 'Competitive per-unit pricing that improves with regular repeat orders.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const RELATED_LINKS = [
  { href: '/printing-ireland', label: 'Printing Services Ireland', desc: 'Posters, flyers, stickers and business print.' },
  { href: '/pizza-boxes-ireland', label: 'Pizza Boxes Ireland', desc: 'Plain and custom printed pizza boxes for takeaways.' },
  { href: '/custom-cake-boxes-ireland', label: 'Custom Cake Boxes', desc: 'Branded bakery packaging for cupcakes and celebration cakes.' },
  { href: '/printed-flat-handle-bags-ireland', label: 'Printed Paper Bags', desc: 'Brown flat handle bags with your logo, from 25 bags.' },
  { href: '/hot-cups-ireland', label: 'Hot Cups & Lids Ireland', desc: 'Plain disposable coffee cups wholesale.' },
  { href: '/custom-printed-coffee-cups-ireland', label: 'Custom Printed Coffee Cups', desc: 'Branded takeaway cups Dublin & Ireland, low MOQ.' },
  { href: '/luxury-paper-bags-ireland', label: 'Luxury Paper Bags', desc: 'Premium die-cut bags for luxury brands nationwide.' },
  { href: '/luxury-magnetic-closure-boxes-ireland', label: 'Magnetic Closure Boxes', desc: 'Luxury rigid gift boxes with custom logo printing.' },
  { href: '/custom-printed-tissue-paper-ireland', label: 'Custom Tissue Paper', desc: 'Branded logo tissue for ecommerce and luxury retail.' },
  { href: '/printed-ribbon-ireland', label: 'Custom Printed Ribbon', desc: 'Satin ribbon with your logo, on a roll or cut to length.' },
  { href: '/luxury-tissue-paper-ireland', label: 'Luxury Tissue Paper', desc: 'Plain colour tissue, 480 sheets per case at €29.99 + VAT.' },
  { href: '/custom-printed-napkins', label: 'Custom Printed Napkins', desc: 'Logo napkins from 25, in linen-feel airlaid. Send a quote and we will price it.' },
  { href: '/pocket-napkins-ireland', label: 'Pocket Napkins', desc: 'Cutlery pocket napkins. Choose a quantity and send a quote.' },
  { href: '/banners-ireland', label: 'Banners Ireland', desc: 'Vinyl banners, roll-ups and extra-wide stands.' },
  { href: '/signboards-shop-signs-ireland', label: 'Signboards and Shop Signs', desc: 'Fascia boards, projecting signs and lightboxes. Size quote, no price on the page.' },
  { href: '/custom-printed-flags-ireland', label: 'Custom Printed Flags', desc: 'Full-colour flags for clubs & events, from 1 flag.' },
  { href: '/custom-table-covers-ireland', label: 'Custom Table Covers', desc: 'Printed exhibition throws, every county, up to 1.5 m × 6 m.' },
  { href: '/plain-packaging', label: 'Plain Packaging', desc: 'Stock cups, boxes, bags and gloves with volume pricing.' },
  { href: '/foamex-ireland', label: 'Foamex Boards', desc: 'Rigid display boards for retail and events.' },
  { href: '/premium-leaflets-ireland', label: 'Premium Leaflets', desc: 'Special material flyers — metallic, pearl marble & synthetic paper.' },
  { href: '/business-cards-ireland', label: 'Business Cards', desc: '85 × 55 mm cards on 350 gsm, from €35 for 100.' },
  { href: '/printed-coasters-ireland', label: 'Printed Coasters', desc: 'Round 9 × 9 cm, 8 ply, from 50.' },
  { href: '/beer-mats-ireland', label: 'Printed Beer Mats', desc: '1.4 mm absorbent bar mats. Shape and quantity, no price on the page.' },
  { href: '/printed-balloons-ireland', label: 'Printed Balloons', desc: 'Latex balloons with a one-colour logo. No price on the page.' },
  { href: '/greaseproof-sheets-ireland', label: 'Greaseproof Sheets', desc: 'Custom printed greaseproof paper for takeaways and bakeries.' },
  { href: '/stage-backdrop-banners-ireland', label: '3m x 3m & Huge Banners', desc: 'Custom large banners Ireland — any size up to 50 m.' },
  { href: '/services/leaflets', label: 'Leaflets', desc: 'Flat leaflet printing for promotions and handouts.' },
  { href: '/burger-boxes-ireland', label: 'Burger Boxes', desc: 'Bagasse and printed burger boxes for food service.' },
];

const FAQ_ITEMS = [
  {
    q: 'What print and packaging products do you supply in Ireland?',
    a: 'PrintNPack supplies custom printed pizza boxes, paper bags, SOS grab bags, bagasse burger boxes, napkins, roll-up banners, vinyl banners, foamex and correx boards, posters, vinyl stickers and leaflets. We also stock plain packaging for cafés and takeaways that need volume pricing without artwork.',
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'Brown flat-handle paper bags start from 25. Luxury rope-handle bags start from 250. Premium custom printed airlaid napkins are available from 25 pieces, with quantity discounts for larger orders. Pizza boxes start from 500. Banners and boards can be ordered as single pieces. Other products use the minimum shown on their quote.',
  },
  {
    q: 'How fast is delivery across Ireland?',
    a: 'Typical production is 5–7 business days for packaging and similar for most print jobs, with nationwide delivery from our Ashbourne, Co. Meath warehouse. Weekly scheduled delivery is available for regular packaging customers.',
  },
  {
    q: 'Can you print my logo on packaging?',
    a: 'Yes. We print full-colour branding on pizza boxes, paper bags, napkins, burger boxes and more. Our design team can work from your existing artwork or create a layout for you before production.',
  },
  {
    q: 'Do you deliver to Dublin, Cork and Galway?',
    a: 'Yes. We deliver nationwide from Ashbourne, Co. Meath, including same-week delivery to Dublin city and county, and regular scheduled delivery to Cork, Limerick, Galway and every other county.',
  },
];

function productHref(product) {
  return product.url || `/products/${product.id}`;
}

function getVisibleProducts() {
  return products.filter((p) => !p.hidden);
}

function filterProducts(activeGroup, activeCategory, searchTerm = '') {
  const visible = getVisibleProducts();
  const q = searchTerm.trim().toLowerCase();

  if (q) {
    return visible.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.searchAliases || []).some((alias) => alias.toLowerCase().includes(q) || q.includes(alias.toLowerCase()))
    );
  }

  const groupCats = mainGroups.find((g) => g.id === activeGroup)?.categories || [];
  return activeCategory === 'all'
    ? visible.filter((p) => groupCats.includes(p.category))
    : visible.filter((p) => p.category === activeCategory);
}

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, priority = false }) => {
  const href = productHref(product);
  const alt = `${product.name} — custom ${product.category?.toLowerCase() || 'print'} Ireland`;

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all duration-200 flex flex-col">
      <Link href={href} className="relative block overflow-hidden bg-slate-50 aspect-[4/3]">
        {!product.imageSrc || product.imageSrc.includes('css-placeholder-image') ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
            <span className="sr-only">{product.name}</span>
          </div>
        ) : (
          <Image
            src={product.imageSrc}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`${product.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover group-hover:scale-[1.03]'} transition-transform duration-300`}
          />
        )}

        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-white/90 text-gray-700 backdrop-blur-sm border border-gray-200">
            {product.category}
          </span>
        </div>

        {product.moq && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-900/80 text-white">
              MOQ {product.moq.toLocaleString()}
            </span>
          </div>
        )}
      </Link>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
        <h2 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
          <Link href={href}>{product.name}</Link>
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 flex-1 mb-3">
          {product.description}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
          <span className="font-medium text-gray-700">{product.price || 'Quote on request'}</span>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-blue-600 font-semibold group-hover:gap-1.5 transition-all"
          >
            View
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

const ProductsPage = ({ initialGroup, initialCategory, initialProducts, catalogProducts }) => {
  const router = useRouter();
  const { group: groupParam, category: categoryParam } = router.query;
  const [activeGroup, setActiveGroup] = useState(initialGroup);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [visibleCount, setVisibleCount] = useState(12);
  const [searchTerm, setSearchTerm] = useState('');

  const activeGroupConfig = mainGroups.find((g) => g.id === activeGroup);
  const heroProducts = HERO_SHOWCASE_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  useEffect(() => {
    if (groupParam) setActiveGroup(groupParam);
    if (categoryParam) setActiveCategory(categoryParam);
  }, [groupParam, categoryParam]);

  useEffect(() => {
    setFilteredProducts(filterProducts(activeGroup, activeCategory, searchTerm));
    setVisibleCount(12);
  }, [activeGroup, activeCategory, searchTerm]);

  const handleGroupClick = (group) => {
    if (group.redirect) {
      router.push(group.redirect);
      return;
    }
    setSearchTerm('');
    router.push({ pathname: '/products', query: { group: group.id } }, undefined, { shallow: true });
  };

  const handleCategoryClick = (category) => {
    const query = { group: activeGroup };
    if (category !== 'all') query.category = category;
    router.push({ pathname: '/products', query }, undefined, { shallow: true });
  };

  const subCategories = activeGroupConfig?.categories || [];

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    inLanguage: 'en-IE',
    isPartOf: { '@type': 'WebSite', name: 'PrintNPack Ireland', url: SITE_URL },
    about: { '@type': 'Thing', name: 'Print and packaging products Ireland' },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Products', item: PAGE_URL },
    ],
  };

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'PrintNPack print and packaging products',
    description: PAGE_DESCRIPTION,
    numberOfItems: catalogProducts.length,
    itemListElement: catalogProducts.map((p, i) =>
      buildProductListItem({
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}${productHref(p)}`,
        price: parsePriceString(p.price),
        image: p.imageSrc && !p.imageSrc.includes('css-placeholder') ? `${SITE_URL}${p.imageSrc}` : undefined,
      })
    ),
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <Layout>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta name="keywords" content={PAGE_KEYWORDS} />
        <meta name="author" content="PrintNPack Ireland" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:site_name" content="PrintNPack Ireland" />
        <meta property="og:locale" content="en_IE" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="Print and packaging products Ireland – PrintNPack" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </Head>

      <PrintedCatalog />

      {/* Why choose us */}
      <section className="py-12 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {WHY_US.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-[16rem]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topical content — print & packaging supplier Ireland */}
      <section className="py-12 lg:py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Custom printing and packaging supplier in Ireland
          </h2>
          <p className="text-gray-600 mb-4 max-w-3xl leading-relaxed">
            PrintNPack is based in Ashbourne, Co. Meath and supplies custom-printed packaging and
            general print to restaurants, takeaways, retailers and offices across Ireland. Whether
            you need <Link href="/pizza-boxes-ireland" className="text-blue-600 hover:underline font-medium">branded pizza boxes</Link>,{' '}
            <Link href="/printed-flat-handle-bags-ireland" className="text-blue-600 hover:underline font-medium">printed paper bags</Link>,{' '}
            <Link href="/banners-ireland" className="text-blue-600 hover:underline font-medium">shop banners</Link>, or{' '}
            <Link href="/services/leaflets" className="text-blue-600 hover:underline font-medium">leaflets and flyers</Link>,
            our team handles design, full-colour print and delivery from a single supplier.
          </p>
          <p className="text-gray-600 max-w-3xl leading-relaxed">
            Brown flat-handle paper bags start from 25. Premium custom printed airlaid napkins are available from 25 pieces, with quantity discounts for larger orders. Pizza boxes start from 500, with production usually 5–7 days, and we also
            stock <Link href="/plain-packaging" className="text-blue-600 hover:underline font-medium">plain packaging</Link> for
            businesses that need volume pricing without artwork. For general business printing — posters,
            stickers, certificates and rubber stamps — see our{' '}
            <Link href="/printing-ireland" className="text-blue-600 hover:underline font-medium">printing services Ireland</Link> page.
          </p>
        </div>
      </section>

      {/* Delivery across Ireland */}
      <section className="py-12 lg:py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Print &amp; packaging delivery across Ireland
          </h2>
          <p className="text-gray-600 mb-8 max-w-3xl leading-relaxed">
            We deliver nationwide from our Ashbourne, Co. Meath warehouse — whether you need a single
            case of plain stock or a full custom print run with your branding.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELIVERY_AREAS.map(({ area, detail }) => (
              <div key={area} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-gray-900 mb-1">{area}</h3>
                <p className="text-sm text-gray-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 lg:py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Print &amp; packaging FAQs
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((faq) => (
              <details key={faq.q} className="group bg-slate-50 rounded-xl border border-gray-200 p-5 open:shadow-sm">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                  {faq.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-3 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedSeoLinks title="Related products & guides" links={RELATED_LINKS} />

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-blue-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Need a custom print or packaging run?
          </h2>
          <p className="text-blue-100 mb-6">
            Send artwork or a brief and we&apos;ll quote branded pizza boxes, bags, banners or leaflets
            for your Irish business.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Get a Custom Quote
            </Link>
            <a
              href="tel:+353894157369"
              className="inline-flex items-center bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl border border-blue-400 hover:bg-blue-400 transition-colors"
            >
              Call +353 89 415 7369
            </a>
          </div>
        </div>
      </section>

    </Layout>
  );
};

export async function getServerSideProps({ query }) {
  const categoryParam = typeof query.category === 'string' ? query.category : 'all';
  const groupFromCategory =
    categoryParam !== 'all'
      ? mainGroups.find((g) => g.categories.includes(categoryParam))?.id
      : null;
  const groupParam = typeof query.group === 'string' ? query.group : groupFromCategory || 'packaging';
  const initialGroup = mainGroups.some((g) => g.id === groupParam) ? groupParam : 'packaging';
  const groupConfig = mainGroups.find((g) => g.id === initialGroup);
  const initialCategory =
    categoryParam === 'all' || groupConfig?.categories.includes(categoryParam)
      ? categoryParam
      : 'all';

  const catalogProducts = getVisibleProducts().map((p) => ({
    id: p.id,
    name: p.name,
    url: p.url || null,
    price: p.price || null,
    imageSrc: p.imageSrc || null,
    category: p.category || null,
  }));

  return {
    props: {
      initialGroup,
      initialCategory,
      initialProducts: filterProducts(initialGroup, initialCategory),
      catalogProducts,
    },
  };
}

export default ProductsPage;
