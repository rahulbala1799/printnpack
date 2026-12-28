import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/bamboo-wooden-skewers-ireland-cocktail-sticks-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Cutlery+%26+Stirrers';
const LOOPED_BAMBOO_HREF =
  '/plain-packaging/looped-bamboo-skewer-90mm-10x100-single-pack-105463';
const WOODEN_180_HREF = '/plain-packaging/180mm-wooden-skewer-7-50x200-140001';
const COCKTAIL_STICK_HREF =
  '/plain-packaging/birchwood-cocktail-stick-80x2mm31-tub-4x12x100-140091';

const HERO_IMAGE = '/images/plain-packaging/105463.webp';
const WOODEN_SKEWER_IMAGE = '/images/plain-packaging/140001.webp';
const COCKTAIL_STICK_IMAGE = '/images/plain-packaging/140091.webp';
const STIRRER_IMAGE = '/images/plain-packaging/140080.webp';
const WOOD_CUTLERY_IMAGE = '/images/plain-packaging/140046.webp';
const KRAFT_CUTLERY_IMAGE = '/images/plain-packaging/140092.webp';
const STRAW_IMAGE = '/images/plain-packaging/140044.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Bamboo & Wooden Skewers Ireland: Looped 90mm vs 180mm vs Cocktail Sticks Buying Guide',
  description:
    'How to buy plain bamboo and wooden skewers in Ireland — looped bamboo 90mm from €46.12 ex VAT, 180mm wooden skewers from €87.05, birchwood cocktail sticks from €36.22 — with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy bamboo and wooden skewers wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Cutlery & Stirrers skewers and cocktail sticks — looped bamboo 90mm (10×100), 180mm wooden skewers (50×200) and birchwood cocktail sticks (tub 4×12×100) — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a looped bamboo skewer and a wooden fruit skewer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Looped bamboo skewers at 90mm are short knotted picks for canapés, sliders, sandwiches and cocktail garnish. 180mm (7″) wooden skewers are longer sticks for fruit kebabs, larger buffet pieces and plated catering. They are different lengths and pack sizes, not the same SKU.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are cocktail sticks the same as cocktail stirrers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Birchwood cocktail sticks (80×2mm / 3.1″) are double-pointed picks for olives, cheese and canapés. Cocktail and coffee stirrers are longer sticks for stirring drinks — see the separate cocktail stirrers Ireland buying guide for bamboo, wooden paddle and black stirrer lines.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does skewer pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: looped bamboo 90mm from €46.12, 180mm wooden skewers from €87.05 and birchwood cocktail sticks from €36.22. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver skewers to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Cutlery & Stirrers bamboo and wooden skewers and cocktail sticks to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Bamboo & Wooden Skewers Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'Looped bamboo skewer 90mm',
    pack: '10 × 100',
    fromPrice: '€46.12',
    use: 'Canapés, sliders, club sandwiches and knotted cocktail garnish',
  },
  {
    size: '180mm wooden skewer (7″)',
    pack: '50 × 200',
    fromPrice: '€87.05',
    use: 'Fruit kebabs, larger buffet pieces and plated catering',
  },
  {
    size: 'Birchwood cocktail stick 80×2mm (3.1″)',
    pack: 'Tub 4 × 12 × 100',
    fromPrice: '€36.22',
    use: 'Olives, cheese cubes, small canapés and bar garnish picks',
  },
];

export default function BambooWoodenSkewersIrelandCocktailSticksBuyingGuide() {
  const title =
    'Bamboo & Wooden Skewers Ireland: Looped 90mm vs 180mm vs Cocktail Sticks Buying Guide';
  const description =
    'Buy bamboo and wooden skewers in Ireland with confidence — looped bamboo 90mm from €46.12 ex VAT, 180mm wooden skewers from €87.05, birchwood cocktail sticks from €36.22, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="bamboo skewers ireland, wooden skewers dublin, cocktail sticks wholesale ireland, looped bamboo skewer cork, fruit skewers galway, birchwood cocktail sticks, cutlery stirrers ashbourne, plain skewers ireland, canapé picks wholesale ireland, catering skewers ireland"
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
          content="Bamboo skewers Ireland — looped bamboo cocktail picks wholesale for Dublin catering"
        />
        <meta property="article:published_time" content="2026-12-28" />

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
          <span className="text-slate-900">Bamboo &amp; Wooden Skewers Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">28 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Bamboo &amp; Wooden Skewers Ireland: Looped 90mm vs 180mm vs Cocktail Sticks Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Bamboo skewers Ireland — looped bamboo 90mm cocktail picks wholesale for Dublin catering"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WOODEN_SKEWER_IMAGE}
                alt="Wooden skewers Ireland — 180mm fruit skewer wholesale for Cork buffets"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={COCKTAIL_STICK_IMAGE}
                alt="Cocktail sticks Ireland — birchwood picks wholesale for Galway bars"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish caterers, hotels and bars need a pick that matches portion size — a short knotted
            bamboo stick for a canapé is not the same job as a 7″ wooden fruit skewer or a birchwood
            cocktail stick for olives. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
            </Link>{' '}
            <strong>bamboo and wooden skewers</strong> —{' '}
            <strong>looped bamboo 90mm</strong>, <strong>180mm wooden skewers</strong> and{' '}
            <strong>birchwood cocktail sticks</strong> — with tiered case pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when a looped 90mm pick beats a long wooden skewer, when cocktail sticks
            belong on the bar instead of the buffet, and how Dublin, Cork and Galway buyers restock
            garnish lines beside stirrers, wooden cutlery and paper straws. Facts and list rates come
            from the live plain-packaging catalogue — always confirm the tier table on each product
            page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys bamboo and wooden skewers wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Skewers and cocktail sticks are warehouse stock for sites that plate canapés, fruit and
            bar garnish every service:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin hotels and caterers pinning sliders, wraps and canapés with short knotted bamboo
              picks
            </li>
            <li>
              Cork and Galway buffets building fruit kebabs and larger plated pieces on 180mm wooden
              skewers
            </li>
            <li>
              Bars and restaurants stocking birchwood cocktail sticks for olives, cheese and garnish
              beside the stirrer jar
            </li>
            <li>
              Multi-site groups standardising one Ashbourne order for skewers, wooden cutlery and
              paper straws
            </li>
            <li>
              Meath buyers who collect Cutlery &amp; Stirrers with foil trays or platter boxes on one
              pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Looped bamboo 90mm vs 180mm wooden skewers Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match length to the food first, then pick the finish guests see on the plate. All lines
            below are plain Cutlery &amp; Stirrers warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Looped bamboo skewer 90mm</strong> —{' '}
              <Link href={LOOPED_BAMBOO_HREF} className="text-blue-600 hover:underline">
                10 × 100 per case
              </Link>{' '}
              from <strong>€46.12</strong> ex VAT at 1–3 cases. Short knotted bamboo picks for
              canapés, sliders, club sandwiches and cocktail garnish where a long stick looks
              oversized
            </li>
            <li>
              <strong>180mm wooden skewer (7″)</strong> —{' '}
              <Link href={WOODEN_180_HREF} className="text-blue-600 hover:underline">
                50 × 200 per case
              </Link>{' '}
              from <strong>€87.05</strong> ex VAT when fruit kebabs, melon wedges and larger buffet
              pieces need a longer stick that guests can hold
            </li>
            <li>
              <strong>Birchwood cocktail stick (80×2mm / 3.1″)</strong> —{' '}
              <Link href={COCKTAIL_STICK_HREF} className="text-blue-600 hover:underline">
                tub 4 × 12 × 100
              </Link>{' '}
              from <strong>€36.22</strong> ex VAT for olives, cheese cubes and small bar garnish —
              not for stirring coffee
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Case packs matter as much as length. Looped bamboo ships <strong>1,000 pieces</strong>{' '}
            per case (10 × 100), wooden 180mm skewers ship <strong>10,000 pieces</strong> per case
            (50 × 200), and birchwood cocktail sticks ship in tub cases labelled{' '}
            <strong>4 × 12 × 100</strong>. A Dublin canapé kitchen usually leans on looped bamboo for
            plated service; a Cork hotel brunch may lead with the larger wooden-skewer case so fruit
            stations do not run out mid-service.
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
            Cocktail sticks vs skewers vs cocktail stirrers
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These three Cutlery &amp; Stirrers lines sit on related shelves but solve different
            jobs — mixing them up empties the wrong case on a busy Saturday:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Looped bamboo / wooden skewers</strong> — pierce and hold food for canapés,
              sandwiches and fruit; guests see the pick as part of the plate
            </li>
            <li>
              <strong>Birchwood cocktail sticks</strong> — short double-pointed picks for olives,
              cheese and garnish; keep them behind the bar or on the canapé tray, not in the coffee
              stirrer jar
            </li>
            <li>
              <strong>Cocktail and coffee stirrers</strong> — longer bamboo, wooden paddle or black
              sticks for stirring drinks; see the{' '}
              <Link
                href="/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cocktail stirrers Ireland buying guide
              </Link>{' '}
              for 140mm / 178mm bamboo, 150mm wooden and black 178mm lines
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Galway hotel often keeps looped bamboo on the canapé station, 180mm wooden skewers on
            the brunch fruit table, and birchwood sticks on the bar — with bamboo stirrers reserved
            for the coffee counter so staff never grab a 3.1″ pick to stir a latte.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WOODEN_SKEWER_IMAGE}
                alt="180mm wooden skewers Ireland — fruit kebab sticks wholesale for Dublin hotel buffets"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={COCKTAIL_STICK_IMAGE}
                alt="Birchwood cocktail sticks Ireland — 80x2mm wholesale picks for Cork bars"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Skewers vs wooden cutlery, kraft cutlery and paper straws
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain bamboo and wooden skewers are <strong>unprinted warehouse stock</strong> — ordered
            by the case, with no artwork proof and no custom-print minimum. That keeps catering trays
            moving when a wedding canapé run or hotel brunch empties every sleeve of picks.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Related Cutlery &amp; Stirrers and drink-service lines that often share the same Ashbourne
            delivery:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Cocktail stirrers</strong> — bamboo, wooden paddle and black stirrers for
              coffee and cocktails; see the{' '}
              <Link
                href="/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cocktail stirrers Ireland buying guide
              </Link>
            </li>
            <li>
              <strong>Wooden cutlery</strong> — Greenspirit knives, forks and spoons for takeaway
              meals; see the{' '}
              <Link
                href="/blog/wooden-cutlery-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                wooden cutlery Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>Kraft paper cutlery</strong> — heavy-duty kraft fork, spoon and knife when you
              want paper instead of wood; see the{' '}
              <Link
                href="/blog/kraft-paper-cutlery-ireland-vs-wooden-buying-guide"
                className="text-blue-600 hover:underline"
              >
                kraft paper cutlery vs wooden Ireland guide
              </Link>
            </li>
            <li>
              <strong>Paper straws</strong> — Greenspirit cocktail and drinking straws beside bar
              garnish; see the{' '}
              <Link
                href="/blog/paper-straws-ireland-sizes-wrapped-buying-guide"
                className="text-blue-600 hover:underline"
              >
                paper straws Ireland sizes guide
              </Link>{' '}
              and{' '}
              <Link href={HUB_HREF} className="text-blue-600 hover:underline">
                Cutlery &amp; Stirrers
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites keep print budget on napkins, cups or platter labels and buy plain
            skewers for the food itself — guests notice the garnish pick for a second, then the
            branded napkin for the rest of the event.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café with a weekend canapé board often starts on 1–3 cases of looped
            bamboo 90mm, then adds birchwood cocktail sticks if the bar list needs olive picks. Cork
            and Galway hotels with brunch fruit stations may lead with the 180mm wooden skewer case
            so 10,000 sticks cover a busy calendar. Multi-site groups consolidate skewers with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
            </Link>{' '}
            cutlery, stirrers and straws into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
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
            Bamboo and wooden skewers move as warehouse stock, not made-to-print jobs. Local buyers
            who can collect often combine skewer cases with wooden cutlery, paper straws or cocktail
            stirrers on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Wedding season, Christmas parties and summer outdoor catering are where skewer stockouts
            show — improvising with coffee stirrers or the wrong length slows plating. Plan case
            counts around your busiest canapé and buffet calendar, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Cutlery &amp; Stirrers skewers
            and cocktail sticks.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order bamboo and wooden skewers in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>List the foods you pierce — canapés, fruit kebabs, olives or sandwiches</li>
            <li>Choose looped bamboo 90mm for short plated picks, or 180mm wooden for fruit and buffet</li>
            <li>Add birchwood cocktail sticks only for bar garnish and small canapés</li>
            <li>Do not order cocktail stirrers when you need skewers — they are different SKUs</li>
            <li>Open Cutlery &amp; Stirrers and pick the plain skewer and stick lines you need</li>
            <li>Match case packs — 10×100 looped bamboo, 50×200 wooden, tub cocktail sticks</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock bamboo and wooden skewers?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain looped bamboo, 180mm wooden skewers and birchwood cocktail sticks by the case —
              tiered wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Cutlery &amp; Stirrers →
              </Link>
              <Link
                href={LOOPED_BAMBOO_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Looped Bamboo 90mm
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
                q: 'Where can I buy bamboo and wooden skewers wholesale in Ireland?',
                a: 'PrintNPack stocks plain Cutlery & Stirrers — looped bamboo 90mm (10×100), 180mm wooden skewers (50×200) and birchwood cocktail sticks (tub 4×12×100) — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between a looped bamboo skewer and a wooden fruit skewer?',
                a: 'Looped bamboo 90mm skewers are short knotted picks for canapés, sliders and garnish. 180mm (7″) wooden skewers are longer sticks for fruit kebabs and larger buffet pieces. Different lengths and case packs — not the same SKU.',
              },
              {
                q: 'Are cocktail sticks the same as cocktail stirrers?',
                a: 'No. Birchwood cocktail sticks (80×2mm / 3.1″) are picks for olives, cheese and canapés. Cocktail stirrers are longer sticks for stirring drinks — see the cocktail stirrers Ireland buying guide for bamboo, wooden paddle and black lines.',
              },
              {
                q: 'How does skewer pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: looped bamboo 90mm from €46.12, 180mm wooden from €87.05 and birchwood cocktail sticks from €36.22. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver skewers to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Cutlery & Stirrers bamboo and wooden skewers and cocktail sticks to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide',
              src: STIRRER_IMAGE,
              title: 'Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black',
            },
            {
              href: '/blog/wooden-cutlery-ireland-sizes-buying-guide',
              src: WOOD_CUTLERY_IMAGE,
              title: 'Wooden Cutlery Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/kraft-paper-cutlery-ireland-vs-wooden-buying-guide',
              src: KRAFT_CUTLERY_IMAGE,
              title: 'Kraft Paper Cutlery Ireland: vs Wooden Buying Guide',
            },
            {
              href: '/blog/paper-straws-ireland-sizes-wrapped-buying-guide',
              src: STRAW_IMAGE,
              title: 'Paper Straws Ireland: Sizes & Wrapped Buying Guide',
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
