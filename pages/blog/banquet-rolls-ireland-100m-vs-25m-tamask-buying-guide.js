import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/banquet-rolls-ireland-100m-vs-25m-tamask-buying-guide`;
const HUB_HREF = '/plain-napkins-tableware-ireland';
const ROLL_100_HREF = '/plain-packaging/100m-white-banquet-roll-1s-10360';
const ROLL_25_HREF = '/plain-packaging/25m-tamask-white-banquet-roll-9-103601';
const TABLE_COVER_HREF =
  '/plain-packaging/90x90cm-tamask-white-table-cover-10-x-25-10356';
const PLACEMAT_HREF =
  '/plain-packaging/9x14-white-paper-placemats-10x100-10251';
const CATEGORY_HREF = '/plain-packaging?category=Napkins+%26+Tableware';

const HERO_IMAGE = '/images/plain-packaging/10360.webp';
const ROLL_25_IMAGE = '/images/plain-packaging/103601.webp';
const TABLE_COVER_IMAGE = '/images/plain-packaging/10356.webp';
const PLACEMAT_IMAGE = '/images/plain-packaging/10251.webp';
const LINEN_NAPKIN_IMAGE =
  '/images/products/premium-linen-feel-napkins/airlaid-kinetic-labs-ireland.jpg';
const KRAFT_NAPKIN_IMAGE = '/images/plain-packaging/103718.webp';
const COCKTAIL_IMAGE = '/images/products/premium-linen-feel-napkins/Napkin Mock 5.jpg';
const PLATES_IMAGE = '/images/plain-packaging/100396.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Banquet Rolls Ireland: 100m White vs 25m Tamask Wholesale Buying Guide',
  description:
    'How to buy plain white banquet rolls in Ireland — 100m single rolls from €34.03 ex VAT, 25m Tamask 9-packs from €85.85, plus 90×90cm Tamask table covers and 9×14″ placemats — with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy banquet rolls wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Napkins & Tableware banquet rolls — 100m white single rolls and 25m Tamask white rolls in 9-packs — plus matching Tamask 90×90cm table covers and 9×14″ white paper placemats, with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between 100m white and 25m Tamask banquet rolls?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 100m white banquet roll is a single long roll for continuous table covering on long banquet runs or high-volume catering. The 25m Tamask white banquet roll ships nine rolls per case — shorter lengths that suit multi-table events, hotel function rooms and sites that want spare rolls without committing to one 100m length.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy banquet rolls or Tamask table covers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose banquet rolls when you need continuous paper to cut to table length. Choose 90×90cm Tamask white table covers when you want pre-cut square covers for square or round café tables. Many Irish venues stock both — rolls for banquet runs and covers for smaller tops.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does banquet roll pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: 100m white banquet roll from €34.03, 25m Tamask white banquet roll (9 per case) from €85.85, 90×90cm Tamask table covers from €58.38 and 9×14″ white paper placemats from €57.00. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver banquet rolls to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Napkins & Tableware banquet rolls, Tamask table covers and placemats to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Banquet Rolls Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '100m white banquet roll',
    pack: '1 roll',
    fromPrice: '€34.03',
    use: 'Long continuous table runs for banquets and high-volume catering',
  },
  {
    size: '25m Tamask white banquet roll',
    pack: '9 rolls',
    fromPrice: '€85.85',
    use: 'Multi-table events and hotel function rooms needing spare shorter rolls',
  },
  {
    size: '90×90cm Tamask white table cover',
    pack: '10 × 25',
    fromPrice: '€58.38',
    use: 'Pre-cut square covers for café and restaurant tops',
  },
  {
    size: '9×14″ white paper placemats',
    pack: '10 × 100',
    fromPrice: '€57.00',
    use: 'Place settings under plates without a full table roll',
  },
];

export default function BanquetRollsIreland100mVs25mTamaskBuyingGuide() {
  const title =
    'Banquet Rolls Ireland: 100m White vs 25m Tamask Wholesale Buying Guide';
  const description =
    'Buy banquet rolls in Ireland with confidence — plain 100m white rolls from €34.03 ex VAT, 25m Tamask 9-packs from €85.85, plus 90×90cm Tamask table covers and 9×14″ placemats, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="banquet rolls ireland, white banquet roll dublin, tamask banquet roll cork, 100m banquet roll wholesale, 25m banquet roll ireland, table covers galway, paper placemats ireland, plain tableware ashbourne, catering banquet paper ireland, napkins tableware wholesale ireland"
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
          content="Banquet rolls Ireland — 100m white banquet roll wholesale for Dublin catering tables"
        />
        <meta property="article:published_time" content="2026-12-24" />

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
          <span className="text-slate-900">Banquet Rolls Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">24 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Banquet Rolls Ireland: 100m White vs 25m Tamask Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Banquet rolls Ireland — 100m white banquet roll wholesale for Dublin catering tables"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={ROLL_25_IMAGE}
                alt="25m Tamask banquet rolls Ireland — white 9-pack wholesale for Cork hotel function rooms"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={TABLE_COVER_IMAGE}
                alt="Tamask table covers Ireland — 90×90cm white wholesale for Galway restaurant tops"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish hotels, caterers and restaurants need clean white table covering that cuts to
            length without laundry delays. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Napkins &amp; Tableware
            </Link>{' '}
            <strong>banquet rolls</strong> — a <strong>100m white single roll</strong> and a{' '}
            <strong>25m Tamask white 9-pack</strong> — plus matching{' '}
            <strong>90×90cm Tamask table covers</strong> and <strong>9×14″ paper placemats</strong>,
            with tiered case pricing and delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when a 100m roll beats a 25m Tamask case, when pre-cut table covers or
            placemats make more sense, and how Dublin, Cork and Galway buyers restock for wedding
            season and Christmas party menus. Facts and list rates come from the live plain-packaging
            catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys banquet rolls wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Banquet rolls are warehouse stock for sites that cover long tables quickly and dispose
            of them after service:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin hotels dressing function rooms for weddings, awards nights and conferences</li>
            <li>
              Cork and Galway caterers running outdoor marquees and community-hall banquets where
              laundry turnaround is too slow
            </li>
            <li>Restaurants and cafés that want a disposable white runner under buffet trays</li>
            <li>
              Multi-site groups standardising one white banquet format across Ashbourne-supplied
              locations
            </li>
            <li>
              Meath buyers who collect banquet rolls with napkins, placemats and table covers on one
              pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            100m white vs 25m Tamask banquet rolls Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match roll length to table layout, then pick case packs for how many rooms you dress in
            one week. All lines below are plain Napkins &amp; Tableware warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>100m white banquet roll</strong> —{' '}
              <Link href={ROLL_100_HREF} className="text-blue-600 hover:underline">
                1 roll per case
              </Link>{' '}
              from <strong>€34.03</strong> ex VAT at 1–3 cases. Long continuous length for banquet
              runs, buffet lines and sites that cut many short covers from one roll
            </li>
            <li>
              <strong>25m Tamask white banquet roll</strong> —{' '}
              <Link href={ROLL_25_HREF} className="text-blue-600 hover:underline">
                9 rolls per case
              </Link>{' '}
              from <strong>€85.85</strong> ex VAT when you need shorter rolls across multiple tables
              or want spare rolls without opening a full 100m length
            </li>
            <li>
              <strong>90×90cm Tamask white table cover</strong> —{' '}
              <Link href={TABLE_COVER_HREF} className="text-blue-600 hover:underline">
                10 × 25 per case
              </Link>{' '}
              from <strong>€58.38</strong> ex VAT for pre-cut square covers on café and restaurant
              tops
            </li>
            <li>
              <strong>9×14″ white paper placemats</strong> —{' '}
              <Link href={PLACEMAT_HREF} className="text-blue-600 hover:underline">
                10 × 100 per case
              </Link>{' '}
              from <strong>€57.00</strong> ex VAT when you only need a clean place setting under the
              plate, not a full table roll
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Most Irish banquet kitchens keep a 100m roll for long top tables and a Tamask 25m case
            for breakout rooms. Mixing roll lengths is fine — just label the store cupboard so staff
            do not cut a short 25m roll when a 100m length was planned for the main hall.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">SKU</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Case pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3 cases, ex VAT)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sizeRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Banquet rolls vs Tamask table covers vs placemats
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Banquet rolls, square table covers and placemats sit in the same Napkins &amp; Tableware
            aisle but solve different table jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>100m or 25m banquet rolls</strong> — continuous white paper you cut to table
              length; best for long banquet tops and buffet lines
            </li>
            <li>
              <strong>90×90cm Tamask table covers</strong> — pre-cut squares for individual café or
              restaurant tables when you do not want to measure and cut from a roll
            </li>
            <li>
              <strong>9×14″ white paper placemats</strong> — place-setting sheets under the plate
              when the table surface stays visible or already has a cloth
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Dublin wedding breakfast might run 100m rolls on the top table, Tamask covers on
            cocktail rounds, and placemats only on a kids’ corner. Cork and Galway venues often
            standardise one roll length so spare stock transfers between rooms without waste.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={PLACEMAT_IMAGE}
                alt="White paper placemats Ireland — 9×14″ wholesale for Dublin restaurant place settings"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={ROLL_25_IMAGE}
                alt="Tamask 25m banquet roll Ireland — white wholesale for Cork multi-table catering"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Banquet rolls vs printed napkins and linen-feel tableware
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain banquet rolls are <strong>unprinted warehouse stock</strong> — ordered by the
            case, with no artwork proof and no custom-print minimum. That keeps table covering fast
            when a Christmas party weekend empties every function room.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Branding and guest-facing folds belong on other Napkins &amp; Tableware lines:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Premium linen-feel napkins</strong> — airlaid hospitality folds for place
              settings; see the{' '}
              <Link
                href="/blog/premium-linen-feel-napkins-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                premium linen-feel napkins Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>Kraft wedding napkins</strong> — unbleached eco napkins for couples who want
              kraft on the table; see the{' '}
              <Link
                href="/blog/kraft-wedding-napkins-ireland-eco-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                kraft wedding napkins Ireland eco guide
              </Link>
            </li>
            <li>
              <strong>Cocktail napkins</strong> — 10×10 closed folds for bars and drinks stations;
              see the{' '}
              <Link
                href="/blog/cocktail-napkins-ireland-10x10-moq-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cocktail napkins Ireland 10×10 guide
              </Link>
            </li>
            <li>
              <strong>Paper plates</strong> — Greenspirit and standard white plates for buffet
              lines beside the banquet roll; see the{' '}
              <Link
                href="/blog/paper-plates-ireland-sizes-greenspirit-buying-guide"
                className="text-blue-600 hover:underline"
              >
                paper plates Ireland Greenspirit guide
              </Link>{' '}
              and{' '}
              <Link href={CATEGORY_HREF} className="text-blue-600 hover:underline">
                Napkins &amp; Tableware
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish venues stock plain banquet rolls for the table surface and invest print budget
            only in guest napkins — branding belongs on the fold guests hold, not on the disposable
            runner underneath.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin hotel often starts on 1–3 cases of the 100m white roll for the main
            ballroom, then adds a Tamask 25m case for breakout rooms. Cork and Galway caterers with
            multi-table marquees may lean on the 9-pack first so every table gets a fresh shorter
            roll. Multi-site groups consolidate banquet rolls with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Napkins &amp; Tableware
            </Link>{' '}
            covers, placemats and napkins into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Napkins &amp; Tableware
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath
            collections, with nationwide dispatch for Cork, Galway, Limerick and every other county.
            Banquet rolls move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine roll cases with Tamask covers, placemats or linen-feel napkins on
            one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Wedding weekends, awards dinners and Christmas party season are where table covering
            stockouts show — improvising with foil or the wrong length slows room turns. Plan case
            counts around your busiest function calendar, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Napkins &amp; Tableware banquet
            rolls.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order banquet rolls in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure the longest banquet top and decide 100m continuous vs 25m multi-roll stock</li>
            <li>Add Tamask 90×90cm covers if square café tables need pre-cut sheets</li>
            <li>Add 9×14″ placemats if only place settings need a disposable layer</li>
            <li>Open Napkins &amp; Tableware and pick the plain banquet SKUs you need</li>
            <li>Match case packs — 1 roll for 100m, 9 rolls for Tamask 25m, 10×25 for covers</li>
            <li>Add linen-feel, kraft or cocktail napkins if one delivery can cover guest folds</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock banquet rolls?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain white banquet rolls, Tamask covers and placemats by the case — tiered wholesale
              pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Napkins &amp; Tableware →
              </Link>
              <Link
                href={ROLL_100_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View 100m White Banquet Roll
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
                q: 'Where can I buy banquet rolls wholesale in Ireland?',
                a: 'PrintNPack stocks plain Napkins & Tableware banquet rolls — 100m white single rolls and 25m Tamask white 9-packs — plus 90×90cm Tamask table covers and 9×14″ placemats, with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between 100m white and 25m Tamask banquet rolls?',
                a: 'The 100m white roll is one long continuous length for banquet tops and high-volume cutting. The 25m Tamask line ships nine shorter rolls per case for multi-table events and spare-room stock.',
              },
              {
                q: 'Should I buy banquet rolls or Tamask table covers?',
                a: 'Choose banquet rolls when you need continuous paper cut to table length. Choose 90×90cm Tamask covers for pre-cut square café or restaurant tops. Many Irish venues stock both.',
              },
              {
                q: 'How does banquet roll pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: 100m white from €34.03, 25m Tamask (9 per case) from €85.85, 90×90cm Tamask covers from €58.38 and 9×14″ placemats from €57.00. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver banquet rolls to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Napkins & Tableware banquet rolls, Tamask covers and placemats to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/premium-linen-feel-napkins-ireland-sizes-buying-guide',
              src: LINEN_NAPKIN_IMAGE,
              title: 'Premium Linen-Feel Napkins Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/kraft-wedding-napkins-ireland-eco-sizes-buying-guide',
              src: KRAFT_NAPKIN_IMAGE,
              title: 'Kraft Wedding Napkins Ireland: Eco Sizes Buying Guide',
            },
            {
              href: '/blog/cocktail-napkins-ireland-10x10-moq-buying-guide',
              src: COCKTAIL_IMAGE,
              title: 'Cocktail Napkins Ireland: 10×10 MOQ Buying Guide',
            },
            {
              href: '/blog/paper-plates-ireland-sizes-greenspirit-buying-guide',
              src: PLATES_IMAGE,
              title: 'Paper Plates Ireland: Greenspirit Sizes Buying Guide',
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
          <Link href="/blog" className="text-slate-500 hover:text-slate-700 text-sm font-medium">
            ← Back to all guides
          </Link>
        </div>
      </main>
    </Layout>
  );
}
