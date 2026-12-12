import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/white-crepe-food-cones-ireland-sizes-buying-guide`;
const CONE_HREF = '/plain-packaging/white-crepe-cone-33146-x-151mm-1000-120156';
const FOOD_CONES_HUB = '/plain-packaging?category=Food+Cones';
const FOOD_TRAYS_HUB = '/plain-packaging?category=Food+Trays';
const ICE_CREAM_HUB = '/plain-packaging?category=Ice+Cream+Cups';
const COLD_CUPS_HUB = '/plain-packaging?category=Cold+Cups+%26+Lids';
const TRAY_HALF_HREF =
  '/plain-packaging/12-lb-kraft-greenspirit-paper-food-tray-150x100x32mm4x250-120266';
const WATERCONE_HREF =
  '/plain-packaging/45oz-paper-watercones-compostable-25x200-10443';
const ICE_CUP_HREF = '/plain-packaging/8oz-chill-ice-cream-cup-20-x-50s-109551';
const FISH_CHIP_HUB = '/plain-packaging?category=Fish+%26+Chip+Boxes';

const HERO_IMAGE = '/images/plain-packaging/120156.webp';
const WATERCONE_IMAGE = '/images/plain-packaging/10443.webp';
const TRAY_IMAGE = '/images/plain-packaging/120266.webp';
const ICE_CUP_IMAGE = '/images/plain-packaging/109551.webp';
const FISH_CHIP_IMAGE = '/images/plain-packaging/1206642.webp';
const GREASEPROOF_BAG_IMAGE = '/images/plain-packaging/199990.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'White Crepe Food Cones Ireland: 33/146×151 mm Wholesale Buying Guide',
  description:
    'A practical buying guide to plain white crepe food cones in Ireland — 33/146 × 151 mm, 1,000 per case, vs kraft food trays, watercones and ice cream cups, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-12',
  dateModified: '2026-12-12',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy white crepe food cones wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks White Crepe Cone 33/146 × 151 mm (1,000) as plain warehouse stock under Food Cones, with four-tier volume pricing from €187.58 ex VAT at 1–3 cases. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What size is the white crepe food cone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The listed format is 33/146 × 151 mm — a white crepe sleeve with a curved top and thumb notch, sold 1,000 cones per case for hand-held crepes, waffles and cone-style street food.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a crepe food cone the same as a paper watercone or ice cream cup?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. The Food Cones line is a flat white crepe sleeve for hand-held food. 4.5oz paper watercones are pointed drinking cups under Cold Cups & Lids. Ice cream cups are stable scoop cups under Ice Cream Cups — different formats for different serves.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does white crepe food cone pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Four-tier volume pricing applies by case count (1–3, 4–6, 7–9 and 10+ cases). The published 1–3 case list rate is €187.58 ex VAT, stepping to €144.80 at 10+ cases. Always check the live tier table on the product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver crepe food cones to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers white crepe food cones and related food trays, ice cream cups and chip packaging to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
      },
    },
  ],
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'White Crepe Food Cones Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'White Crepe Cone',
    pack: '33/146 × 151 mm · 1,000',
    fromPrice: '€187.58',
    use: 'Hand-held crepes, waffles and cone-style street food',
  },
  {
    product: '½ lb Kraft Greenspirit Food Tray',
    pack: '150×100×32 mm · 4×250',
    fromPrice: '€37.83',
    use: 'Open snack trays when a sleeve is not needed',
  },
  {
    product: '4.5oz Paper Watercones',
    pack: '25×200',
    fromPrice: '€103.98',
    use: 'Pointed drinking cups — not food sleeves',
  },
  {
    product: '8oz Chill Ice Cream Cup',
    pack: '20×50',
    fromPrice: '€74.45',
    use: 'Stable scoop and sundae cups with lids available',
  },
];

export default function WhiteCrepeFoodConesIrelandSizesBuyingGuide() {
  const title =
    'White Crepe Food Cones Ireland: 33/146×151 mm Wholesale Buying Guide';
  const description =
    'Buy white crepe food cones in Ireland — 33/146 × 151 mm sleeves, 1,000 per case from €187.58 ex VAT, vs kraft food trays, watercones and ice cream cups, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="white crepe food cones ireland, crepe cones wholesale dublin, waffle cone sleeves cork, food cones galway, plain crepe packaging ashbourne, 33/146x151 crepe cone ireland, wholesale food cones ireland, street food cones ireland, festival crepe packaging ireland, hand-held food sleeves ireland"
        />
        <meta name="author" content="PrintNPack Ireland" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:site_name" content="PrintNPack Ireland" />
        <meta property="og:locale" content="en_IE" />
        <meta property="og:image" content={`${siteUrl}${HERO_IMAGE}`} />
        <meta
          property="og:image:alt"
          content="White crepe food cones Ireland — plain 33/146 × 151 mm sleeve wholesale for Dublin crepe stalls"
        />
        <meta property="article:published_time" content="2026-12-12" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${siteUrl}${HERO_IMAGE}`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
      </Head>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-slate-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-slate-700">
            Blog
          </Link>
          <span>/</span>
          <span className="text-slate-900">White Crepe Food Cones Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">12 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          White Crepe Food Cones Ireland: 33/146×151 mm Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="White crepe food cones Ireland — plain 33/146 × 151 mm sleeve wholesale for Dublin crepe stalls"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={TRAY_IMAGE}
                alt="Kraft Greenspirit food trays Ireland — ½ lb open tray wholesale for Cork snack counters"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={ICE_CUP_IMAGE}
                alt="Chill ice cream cups Ireland — 8oz scoop cup wholesale for Galway dessert counters"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Crepe stalls, waffle vans and festival food counters need a sleeve that holds a folded
            serve without a plate, a tray or a custom print run. PrintNPack stocks{' '}
            <Link href={CONE_HREF} className="text-blue-600 hover:underline">
              White Crepe Cone 33/146 × 151 mm (1,000)
            </Link>{' '}
            as plain{' '}
            <Link href={FOOD_CONES_HUB} className="text-blue-600 hover:underline">
              Food Cones
            </Link>{' '}
            warehouse stock — white outer face, kraft-backed sleeve, curved top with a thumb notch —
            with tiered case pricing and delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers the 33/146 × 151 mm crepe format, how it differs from kraft food trays,
            paper watercones and ice cream cups, when a fish-and-chip box is the better buy, and how
            Dublin, Cork and Galway sites plan case counts. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys white crepe food cones wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These sleeves are warehouse stock for food businesses that sell hand-held crepes and
            cone-style snacks without waiting on artwork:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin crepe and waffle stalls wrapping folded serves for walking customers</li>
            <li>Cork and Galway festival, market and coastal food vans that need a sleeve, not a plate</li>
            <li>Hotel brunch and hotelier dessert stations staging filled crepes for buffet or garden service</li>
            <li>Cinema and leisure counters pairing sweet crepes with scoop cups on the same order</li>
            <li>Meath buyers who collect Food Cones with trays or ice cream cups on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            White crepe cone 33/146 × 151 mm — what the pack actually is
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The catalogue line is a <strong>white crepe food cone</strong> sized{' '}
            <strong>33/146 × 151 mm</strong>, sold as <strong>1,000 cones per case</strong>. The
            sleeve opens into a wedge pocket with a curved top edge and a small thumb notch so staff
            can slide a folded crepe or waffle in quickly at the counter.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Choose this format when the serve is hand-held and folded — not a flat snack on an open
            tray, and not a scoop dessert that needs a stable cup. At{' '}
            <strong>€187.58</strong> ex VAT for 1–3 cases (10+ cases <strong>€144.80</strong>), it is
            the dedicated Food Cones SKU rather than a generic kraft tray. Always confirm live tiers
            on the{' '}
            <Link href={CONE_HREF} className="text-blue-600 hover:underline">
              white crepe cone product page
            </Link>
            .
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The white face keeps the sleeve looking clean on a bright stall front; the kraft back
            adds body so a warm crepe does not collapse in a customer&apos;s hand on a short Dublin
            walk. If your serve is chips, scoops or open snacks, skip this SKU and use the formats
            below instead of forcing the wrong pack onto the wrong food.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Product</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Case pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3 cases, ex VAT)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {productRows.map((row) => (
                  <tr key={row.product}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.product}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Crepe cones vs kraft food trays
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Open kraft trays and crepe sleeves solve different service problems. Match the pack to
            how the customer carries the food:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>White crepe cone</strong> —{' '}
              <Link href={CONE_HREF} className="text-blue-600 hover:underline">
                33/146 × 151 mm, 1,000 per case
              </Link>{' '}
              from <strong>€187.58</strong> ex VAT at 1–3 cases for folded crepes and waffle cones
            </li>
            <li>
              <strong>½ lb Kraft Greenspirit paper food tray</strong> —{' '}
              <Link href={TRAY_HALF_HREF} className="text-blue-600 hover:underline">
                150×100×32 mm, 4×250 per case
              </Link>{' '}
              from <strong>€37.83</strong> ex VAT at 1–3 cases when snacks sit open on a tray rather
              than in a sleeve
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish festival sites stock crepe cones for sweet and savoury folded serves and keep{' '}
            <Link href={FOOD_TRAYS_HUB} className="text-blue-600 hover:underline">
              Food Trays
            </Link>{' '}
            for chips, wings and loaded snacks. Putting a folded crepe on a shallow tray looks loose;
            stuffing chips into a crepe sleeve overflows. The{' '}
            <Link
              href="/blog/kraft-food-trays-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              kraft food trays Ireland sizes guide
            </Link>{' '}
            covers the tray ladder — this post stays on the Food Cones sleeve.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WATERCONE_IMAGE}
                alt="Paper watercones Ireland — 4.5oz compostable drinking cone wholesale for Dublin venues"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FISH_CHIP_IMAGE}
                alt="Corrugated fish and chip boxes Ireland — small wholesale box for Cork takeaways"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Crepe cones vs watercones, ice cream cups and chip boxes
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The word &quot;cone&quot; appears on more than one shelf. Do not mix the formats:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>4.5oz paper watercones</strong> —{' '}
              <Link href={WATERCONE_HREF} className="text-blue-600 hover:underline">
                compostable pointed drinking cups, 25×200 per case
              </Link>{' '}
              from <strong>€103.98</strong> ex VAT at 1–3 cases under{' '}
              <Link href={COLD_CUPS_HUB} className="text-blue-600 hover:underline">
                Cold Cups &amp; Lids
              </Link>
              . These are for water coolers and drinks — not crepe sleeves.
            </li>
            <li>
              <strong>8oz Chill ice cream cup</strong> —{' '}
              <Link href={ICE_CUP_HREF} className="text-blue-600 hover:underline">
                20×50 per case
              </Link>{' '}
              from <strong>€74.45</strong> ex VAT at 1–3 cases under{' '}
              <Link href={ICE_CREAM_HUB} className="text-blue-600 hover:underline">
                Ice Cream Cups
              </Link>{' '}
              when scoops and sundaes need a stable cup; see the{' '}
              <Link
                href="/blog/ice-cream-cups-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                ice cream cups Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>Fish &amp; chip boxes</strong> — corrugated takeaway boxes on the{' '}
              <Link href={FISH_CHIP_HUB} className="text-blue-600 hover:underline">
                Fish &amp; Chip Boxes
              </Link>{' '}
              shelf when the serve is plated chips or fish portions rather than a folded crepe; see
              the{' '}
              <Link
                href="/blog/fish-and-chip-boxes-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                fish and chip boxes Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use the white crepe cone when the food is folded and carried upright in a sleeve. Use
            watercones only for drinks. Use ice cream cups for scoops. Use fish-and-chip boxes for
            plated takeaway. Leisure and festival sites often buy crepe cones and ice cream cups on
            the same Ashbourne order — different packs for different menus, one delivery.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Plain crepe cones vs custom printed packaging
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            White crepe food cones are <strong>unprinted warehouse stock</strong> — ordered by the
            case, with no artwork proof and no custom-print minimum. That keeps festival and weekend
            restocking fast when a busy Saturday empties every sleeve.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Branding still belongs on high-visibility lines such as printed napkins, SOS grab bags or
            custom paper bags — not on every crepe sleeve. Pair plain Food Cones with a branded napkin
            or bag on the same Ashbourne order when you want logo presence without a printed-cone MOQ.
            For greaseproof wraps that sit under hot fillings, see the{' '}
            <Link
              href="/blog/greaseproof-food-bags-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              greaseproof food bags Ireland sizes guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin crepe stall often starts on 1–3 cases of white crepe cones (1,000
            sleeves), then steps into higher tiers ahead of festival weekends. Cork and Galway vans
            with heavier footfall may add ½ lb kraft trays or 8oz Chill cups on the same order.
            Multi-site groups consolidate Food Cones with{' '}
            <Link href={FOOD_TRAYS_HUB} className="text-blue-600 hover:underline">
              Food Trays
            </Link>{' '}
            and{' '}
            <Link href={ICE_CREAM_HUB} className="text-blue-600 hover:underline">
              Ice Cream Cups
            </Link>{' '}
            into higher tiers on one Ashbourne delivery.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={CONE_HREF} className="text-blue-600 hover:underline">
              White Crepe Cone
            </Link>{' '}
            and the related product pages. Do not invent mid-tier rates from memory; the product page
            is the source of truth when you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. White crepe
            food cones move as warehouse stock, not made-to-print jobs. Local buyers who can collect
            often combine Food Cones with kraft trays, ice cream cups or chip boxes on one Ashbourne
            pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, bank holidays and summer festival weekends are where crepe sleeves run dry —
            wrapping folded serves in loose greaseproof or undersized trays slows the counter and
            looks unfinished in a customer&apos;s hand. Plan case counts around your busiest outdoor
            peaks, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for plain Food Cones stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order white crepe food cones in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Confirm the serve is a folded crepe or waffle that needs a sleeve, not an open tray</li>
            <li>Choose kraft food trays only for open snacks; choose ice cream cups for scoops</li>
            <li>Do not confuse Food Cones with 4.5oz paper watercones — those are drinking cups</li>
            <li>
              Open{' '}
              <Link href={CONE_HREF} className="text-blue-600 hover:underline">
                White Crepe Cone 33/146 × 151 mm
              </Link>{' '}
              and add the plain SKU
            </li>
            <li>Match the 1,000-cone case count to your busiest festival or weekend week</li>
            <li>Add trays, ice cream cups or chip boxes if one delivery can cover the full menu</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock white crepe food cones?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain white crepe sleeves by the case — 33/146 × 151 mm, 1,000 per case, tiered
              wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={CONE_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop White Crepe Cones →
              </Link>
              <Link
                href={FOOD_CONES_HUB}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Food Cones
              </Link>
              <Link
                href="/quote"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6 not-prose">
            {[
              {
                q: 'Where can I buy white crepe food cones wholesale in Ireland?',
                a: 'PrintNPack stocks White Crepe Cone 33/146 × 151 mm (1,000) as plain Food Cones stock from €187.58 ex VAT at 1–3 cases, with delivery from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What size is the white crepe food cone?',
                a: 'The listed format is 33/146 × 151 mm with a white outer face, kraft-backed sleeve, curved top and thumb notch, shipped 1,000 cones per case for hand-held crepes and waffles.',
              },
              {
                q: 'Is a crepe food cone the same as a paper watercone or ice cream cup?',
                a: 'No. Food Cones are flat white crepe sleeves for hand-held food. 4.5oz paper watercones are pointed drinking cups. Ice cream cups are stable scoop cups — different formats for different serves.',
              },
              {
                q: 'How does white crepe food cone pricing work?',
                a: 'Four-tier volume pricing applies by case count. The published 1–3 case list rate is €187.58 ex VAT, stepping to €144.80 at 10+ cases. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver crepe food cones to Dublin, Cork and Galway?',
                a: 'Yes. We deliver white crepe food cones and related food trays, ice cream cups and chip packaging to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-l-4 border-slate-400 pl-5">
                <h3 className="font-semibold text-slate-900 mb-2">{q}</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {[
            {
              href: '/blog/ice-cream-cups-ireland-sizes-buying-guide',
              src: ICE_CUP_IMAGE,
              title: 'Ice Cream Cups Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/kraft-food-trays-ireland-sizes-buying-guide',
              src: TRAY_IMAGE,
              title: 'Kraft Food Trays Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/fish-and-chip-boxes-ireland-sizes-buying-guide',
              src: FISH_CHIP_IMAGE,
              title: 'Fish & Chip Boxes Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/greaseproof-food-bags-ireland-sizes-buying-guide',
              src: GREASEPROOF_BAG_IMAGE,
              title: 'Greaseproof Food Bags Ireland: Sizes Buying Guide',
            },
          ].map(({ href, src, title: relatedTitle }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="relative w-16 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                <Image src={src} alt={relatedTitle} fill className="object-contain p-1" sizes="64px" />
              </div>
              <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {relatedTitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/blog" className="text-sm text-slate-500 hover:text-slate-700">
            ← Back to all guides
          </Link>
        </div>
      </main>
    </Layout>
  );
}
