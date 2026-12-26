import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Cutlery+%26+Stirrers';
const BAMBOO_140_HREF =
  '/plain-packaging/140mm-greenspirit-bamboo-stirrers-55-10x1000-140080';
const BAMBOO_178_HREF =
  '/plain-packaging/178mm-greenspirit-bamboo-stirrers-7-10x1000-140081';
const WOODEN_150_HREF =
  '/plain-packaging/150mm-wooden-cocktail-stirrer-10x100-140008';
const BLACK_178_HREF =
  '/plain-packaging/178mm-black-cocktail-stirrers-10-x-100s-10609';
const COCKTAIL_STICK_HREF =
  '/plain-packaging/birchwood-cocktail-stick-80x2mm31-tub-4x12x100-140091';

const HERO_IMAGE = '/images/plain-packaging/140080.webp';
const BAMBOO_178_IMAGE = '/images/plain-packaging/140081.webp';
const WOODEN_IMAGE = '/images/plain-packaging/140008.webp';
const BLACK_IMAGE = '/images/plain-packaging/10609.webp';
const WOOD_CUTLERY_IMAGE = '/images/plain-packaging/140046.webp';
const KRAFT_CUTLERY_IMAGE = '/images/plain-packaging/140092.webp';
const STRAW_IMAGE = '/images/plain-packaging/140044.webp';
const GREENSPIRIT_IMAGE = '/images/plain-packaging/100103.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black Wholesale Buying Guide',
  description:
    'How to buy plain cocktail and coffee stirrers in Ireland — Greenspirit bamboo 140mm and 178mm from €26.77 ex VAT, wooden 150mm from €34.55, black 178mm from €27.64 — with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy cocktail stirrers wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Cutlery & Stirrers — Greenspirit bamboo stirrers in 140mm and 178mm, 150mm wooden cocktail stirrers, 178mm black cocktail stirrers and birchwood cocktail sticks — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between 140mm and 178mm bamboo stirrers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Greenspirit 140mm (5.5″) bamboo stirrers suit standard takeaway coffee and tea cups. Greenspirit 178mm (7″) bamboo stirrers are longer for taller cups, cold drinks and cocktails where a short stick disappears below the rim. Both ship as 10×1000 cases.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy bamboo, wooden or black cocktail stirrers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose Greenspirit bamboo when you want high-volume eco coffee stirrers (10,000 per case). Choose 150mm wooden cocktail stirrers when the paddle end suits bars and cocktail menus. Choose 178mm black cocktail stirrers when you want a dark hospitality finish that matches black cutlery or barware. Many Irish sites stock bamboo for the coffee counter and black or wooden for the bar.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does cocktail stirrer pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: 140mm Greenspirit bamboo from €26.77, 178mm Greenspirit bamboo from €35.93, 150mm wooden cocktail from €34.55 and 178mm black cocktail from €27.64. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver cocktail stirrers to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Cutlery & Stirrers bamboo, wooden and black cocktail stirrers to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Cocktail Stirrers Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '140mm Greenspirit bamboo (5.5″)',
    pack: '10 × 1000',
    fromPrice: '€26.77',
    use: 'Standard takeaway coffee and tea cups on café counters',
  },
  {
    size: '178mm Greenspirit bamboo (7″)',
    pack: '10 × 1000',
    fromPrice: '€35.93',
    use: 'Taller cups, iced drinks and cocktails needing a longer stick',
  },
  {
    size: '150mm wooden cocktail stirrer',
    pack: '10 × 100',
    fromPrice: '€34.55',
    use: 'Bar and cocktail menus that prefer a paddle-end wooden stick',
  },
  {
    size: '178mm black cocktail stirrers',
    pack: '10 × 100',
    fromPrice: '€27.64',
    use: 'Dark hospitality finish for bars matching black barware',
  },
];

export default function CocktailStirrersIrelandBambooWoodenBlackBuyingGuide() {
  const title =
    'Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black Wholesale Buying Guide';
  const description =
    'Buy cocktail and coffee stirrers in Ireland with confidence — Greenspirit bamboo 140mm from €26.77 and 178mm from €35.93 ex VAT, wooden 150mm from €34.55, black 178mm from €27.64, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="cocktail stirrers ireland, bamboo stirrers dublin, coffee stirrers wholesale ireland, wooden cocktail stirrer cork, black cocktail stirrers galway, greenspirit bamboo stirrers, cutlery stirrers ashbourne, plain stirrers ireland, takeaway coffee stirrers ireland, bar stirrers wholesale ireland"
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
          content="Cocktail stirrers Ireland — Greenspirit bamboo coffee stirrers wholesale for Dublin cafés"
        />
        <meta property="article:published_time" content="2026-12-26" />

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
          <span className="text-slate-900">Cocktail Stirrers Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">26 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Cocktail stirrers Ireland — Greenspirit bamboo coffee stirrers wholesale for Dublin cafés"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WOODEN_IMAGE}
                alt="Wooden cocktail stirrers Ireland — 150mm paddle stirrers wholesale for Cork bars"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={BLACK_IMAGE}
                alt="Black cocktail stirrers Ireland — 178mm wholesale for Galway hospitality bars"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés, bars and hotels need a stirrer that matches cup height, drink style and
            counter look — without plastic single-use sticks. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
            </Link>{' '}
            <strong>cocktail and coffee stirrers</strong> —{' '}
            <strong>Greenspirit bamboo 140mm and 178mm</strong>, a <strong>150mm wooden cocktail
            stirrer</strong> and <strong>178mm black cocktail stirrers</strong> — with tiered case
            pricing and delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when a short bamboo stick beats a longer 7″ length, when wooden or
            black finishes suit the bar, and how Dublin, Cork and Galway buyers restock coffee
            counters alongside wooden cutlery and paper straws. Facts and list rates come from the
            live plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys cocktail stirrers wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Stirrers are warehouse stock for sites that serve hot drinks, iced beverages and
            cocktails every day:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and coffee carts putting bamboo sticks beside takeaway lids</li>
            <li>
              Cork and Galway bars dressing cocktails where a short coffee stick disappears below
              the rim
            </li>
            <li>
              Hotels and restaurants that want one Ashbourne order for stirrers, wooden cutlery and
              paper straws
            </li>
            <li>
              Multi-site groups standardising Greenspirit bamboo for coffee and a black or wooden
              finish for the bar
            </li>
            <li>
              Meath buyers who collect Cutlery &amp; Stirrers with hot cups and sleeves on one pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            140mm vs 178mm bamboo stirrers Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match length to cup height first, then pick material and colour for the service style.
            All lines below are plain Cutlery &amp; Stirrers warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>140mm Greenspirit bamboo stirrers (5.5″)</strong> —{' '}
              <Link href={BAMBOO_140_HREF} className="text-blue-600 hover:underline">
                10 × 1000 per case
              </Link>{' '}
              from <strong>€26.77</strong> ex VAT at 1–3 cases. The high-volume café default for
              standard takeaway coffee and tea
            </li>
            <li>
              <strong>178mm Greenspirit bamboo stirrers (7″)</strong> —{' '}
              <Link href={BAMBOO_178_HREF} className="text-blue-600 hover:underline">
                10 × 1000 per case
              </Link>{' '}
              from <strong>€35.93</strong> ex VAT when taller cups, iced drinks or cocktails need a
              longer stick that stays above the rim
            </li>
            <li>
              <strong>150mm wooden cocktail stirrer</strong> —{' '}
              <Link href={WOODEN_150_HREF} className="text-blue-600 hover:underline">
                10 × 100 per case
              </Link>{' '}
              from <strong>€34.55</strong> ex VAT for paddle-end wooden sticks on cocktail and bar
              menus
            </li>
            <li>
              <strong>178mm black cocktail stirrers</strong> —{' '}
              <Link href={BLACK_178_HREF} className="text-blue-600 hover:underline">
                10 × 100 per case
              </Link>{' '}
              from <strong>€27.64</strong> ex VAT when you want a dark hospitality finish that
              matches black barware
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Case packs matter as much as length. Bamboo lines ship <strong>10,000 pieces</strong>{' '}
            per case (10 × 1000), while wooden and black cocktail lines ship{' '}
            <strong>1,000 pieces</strong> per case (10 × 100). A busy Dublin coffee counter usually
            leans on bamboo volume; a Cork cocktail bar may prefer smaller wooden or black cases so
            stock turns with the drinks menu.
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
            Bamboo vs wooden vs black — which stirrer for which service?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Bamboo, wooden and black stirrers sit on the same Cutlery &amp; Stirrers shelf but solve
            different counter jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Greenspirit bamboo 140mm / 178mm</strong> — natural eco coffee and drink
              stirrers in 10,000-piece cases; best for takeaway volume and sites already stocking
              Greenspirit cups or cutlery
            </li>
            <li>
              <strong>150mm wooden cocktail stirrer</strong> — paddle-end wooden stick for bars and
              cocktail menus where guests notice the stirrer as part of the drink
            </li>
            <li>
              <strong>178mm black cocktail stirrers</strong> — dark finish for hospitality bars that
              want length plus a look that matches black reusable cutlery or glassware
            </li>
            <li>
              <strong>Birchwood cocktail sticks</strong> —{' '}
              <Link href={COCKTAIL_STICK_HREF} className="text-blue-600 hover:underline">
                tub packs from €36.22
              </Link>{' '}
              ex VAT at 1–3 cases for canapés and garnish, not for stirring hot coffee
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Dublin café with a small cocktail list might keep 140mm bamboo on the coffee station
            and a case of black 178mm sticks behind the bar. Galway hotels often standardise bamboo
            lengths so spare stock moves between the lobby café and room-service trays without
            confusion.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BAMBOO_178_IMAGE}
                alt="178mm bamboo stirrers Ireland — Greenspirit 7 inch wholesale for Dublin iced drinks"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WOODEN_IMAGE}
                alt="150mm wooden cocktail stirrers Ireland — paddle wholesale for Cork cocktail bars"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Stirrers vs wooden cutlery, kraft cutlery and paper straws
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain cocktail and coffee stirrers are <strong>unprinted warehouse stock</strong> —
            ordered by the case, with no artwork proof and no custom-print minimum. That keeps the
            coffee counter moving when a Saturday rush empties every sleeve of sticks.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Related Cutlery &amp; Stirrers and drink-service lines that often share the same
            Ashbourne delivery:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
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
              <strong>Paper straws</strong> — Greenspirit cocktail and drinking straws for cold
              drinks beside the stirrer jar; see the{' '}
              <Link
                href="/blog/paper-straws-ireland-sizes-wrapped-buying-guide"
                className="text-blue-600 hover:underline"
              >
                paper straws Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>Greenspirit eco packaging</strong> — the wider compostable range that includes
              bamboo stirrers; see the{' '}
              <Link
                href="/blog/greenspirit-eco-packaging-ireland"
                className="text-blue-600 hover:underline"
              >
                Greenspirit eco packaging Ireland overview
              </Link>{' '}
              and{' '}
              <Link href={HUB_HREF} className="text-blue-600 hover:underline">
                Cutlery &amp; Stirrers
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock plain bamboo for everyday coffee and spend print budget on cups or
            sleeves instead — branding belongs on the cup guests hold, not on the disposable stick
            they stir with once.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of 140mm bamboo for the coffee
            counter, then adds a black or wooden cocktail case if evening drinks need a different
            finish. Cork and Galway bars with taller glassware may lead with 178mm bamboo or black
            178mm sticks so every glass keeps a handle above the rim. Multi-site groups consolidate
            stirrers with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
            </Link>{' '}
            cutlery and straws into higher tiers on one Ashbourne order.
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
            Cocktail and coffee stirrers move as warehouse stock, not made-to-print jobs. Local
            buyers who can collect often combine stirrer cases with wooden cutlery, paper straws or
            hot-cup sleeves on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Festival weekends, Christmas party season and summer iced-drink spikes are where stirrer
            stockouts show — improvising with the wrong length slows the queue. Plan case counts
            around your busiest coffee and cocktail calendar, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Cutlery &amp; Stirrers cocktail
            and coffee stirrers.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order cocktail stirrers in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure your tallest takeaway cup and decide 140mm vs 178mm length</li>
            <li>Choose bamboo for coffee volume, wooden paddle for cocktails, or black for bar finish</li>
            <li>Match case packs — 10×1000 for bamboo, 10×100 for wooden and black lines</li>
            <li>Open Cutlery &amp; Stirrers and pick the plain stirrer SKUs you need</li>
            <li>Add birchwood cocktail sticks only if you also garnish canapés or olives</li>
            <li>Add wooden cutlery or paper straws if one delivery can cover the drink station</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock cocktail stirrers?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain Greenspirit bamboo, wooden and black cocktail stirrers by the case — tiered
              wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Cutlery &amp; Stirrers →
              </Link>
              <Link
                href={BAMBOO_140_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View 140mm Bamboo Stirrers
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
                q: 'Where can I buy cocktail stirrers wholesale in Ireland?',
                a: 'PrintNPack stocks plain Cutlery & Stirrers — Greenspirit bamboo 140mm and 178mm, 150mm wooden cocktail stirrers, 178mm black cocktail stirrers and birchwood cocktail sticks — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between 140mm and 178mm bamboo stirrers?',
                a: 'Greenspirit 140mm (5.5″) suits standard takeaway coffee and tea cups. Greenspirit 178mm (7″) is longer for taller cups, iced drinks and cocktails. Both ship as 10×1000 cases.',
              },
              {
                q: 'Should I buy bamboo, wooden or black cocktail stirrers?',
                a: 'Choose bamboo for high-volume eco coffee service (10,000 per case). Choose 150mm wooden paddle stirrers for cocktail menus. Choose 178mm black stirrers for a dark bar finish. Many Irish sites stock bamboo for coffee and black or wooden for the bar.',
              },
              {
                q: 'How does cocktail stirrer pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: 140mm bamboo from €26.77, 178mm bamboo from €35.93, 150mm wooden from €34.55 and 178mm black from €27.64. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver cocktail stirrers to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Cutlery & Stirrers bamboo, wooden and black cocktail stirrers to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
            {
              href: '/blog/greenspirit-eco-packaging-ireland',
              src: GREENSPIRIT_IMAGE,
              title: 'Greenspirit Eco Packaging Ireland Overview',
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
