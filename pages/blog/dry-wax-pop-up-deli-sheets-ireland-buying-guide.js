import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/dry-wax-pop-up-deli-sheets-ireland-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Food+Wrap';
const DELI_HREF =
  '/plain-packaging/6x1075-dry-wax-compostable-pop-up-deli-sheets-12x500-220032';
const PLAIN_300_HREF =
  '/plain-packaging/300-x-450mm-plain-compostable-greaseproof-sheets-960-1081423';
const FOOD_TO_GO_HREF =
  '/plain-packaging/350-x-450mm-food-to-go-greaseproof-sheet-960-1081426';
const BURGER_WRAP_HREF =
  '/plain-packaging/red-compostable-burger-wrap-25x33cm-1000-120525';
const NEWSPAPER_HREF =
  '/plain-packaging/16x-20-white-newspaper-offcuts-pefc-fsc-10kg-220034';
const CUSTOM_HUB = '/greaseproof-sheets-ireland';

const HERO_IMAGE = '/images/plain-packaging/220032.webp';
const GREASEPROOF_IMAGE = '/images/plain-packaging/1081426.webp';
const PLAIN_GREASEPROOF_IMAGE = '/images/plain-packaging/1081423.webp';
const BURGER_WRAP_IMAGE = '/images/plain-packaging/120525.webp';
const NEWSPAPER_IMAGE = '/images/plain-packaging/220034.webp';
const CUSTOM_IMAGE =
  '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-sandwich-wrap.png';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Dry Wax Pop-Up Deli Sheets Ireland: 6×10.75″ Compostable Wholesale Buying Guide',
  description:
    'How to buy plain dry wax compostable pop-up deli sheets in Ireland — 6×10.75″, 12×500 per case from €73.58 ex VAT, vs greaseproof sheets and burger wraps, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy dry wax pop-up deli sheets wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks 6×10.75″ dry wax compostable pop-up deli sheets (SKU 220032) as plain Food Wrap warehouse stock — 12×500 sheets per case — with four-tier volume pricing from €73.58 ex VAT at 1–3 cases. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What size and pack are the pop-up deli sheets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Each case is 6×10.75″ dry wax compostable sheets packed as 12×500 — six thousand sheets per case — so Dublin delis and sandwich counters can restock a pop-up dispenser format without buying loose flat greaseproof stacks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are pop-up deli sheets the same as greaseproof sheets or burger wraps?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Pop-up deli sheets are a smaller 6×10.75″ dry wax compostable line sold in a 12×500 pop-up pack. Plain compostable greaseproof sheets are larger flat sheets (for example 300×450mm or 350×450mm at 960 per case). Compostable burger wraps are colour-coded 25×33cm sheets at 1,000 per case. Many Irish kitchens stock more than one Food Wrap format.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does pop-up deli sheet pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Four-tier volume pricing applies by case count (1–3, 4–6, 7–9 and 10+ cases). The published 1–3 case list rate for SKU 220032 is €73.58 ex VAT, stepping to €56.80 at 10+ cases. Always check the live tier table on the product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver pop-up deli sheets to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Food Wrap lines including dry wax pop-up deli sheets to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Dry Wax Pop-Up Deli Sheets Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const compareRows = [
  {
    product: '6×10.75″ dry wax pop-up deli sheets',
    pack: '12×500',
    fromPrice: '€73.58',
    use: 'Pop-up dispenser wraps for deli, sandwich and salad counters',
  },
  {
    product: '300×450mm plain compostable greaseproof',
    pack: '960',
    fromPrice: '€25.74',
    use: 'Larger flat sheets for trays, baskets and mid-size wraps',
  },
  {
    product: '350×450mm Food to go greaseproof',
    pack: '960',
    fromPrice: '€32.99',
    use: 'Larger takeaway wraps and plate liners',
  },
  {
    product: 'Red compostable burger wrap 25×33cm',
    pack: '1000',
    fromPrice: '€25.82',
    use: 'Colour-coded burger and hot-sandwich sheets',
  },
];

export default function DryWaxPopUpDeliSheetsIrelandBuyingGuide() {
  const title =
    'Dry Wax Pop-Up Deli Sheets Ireland: 6×10.75″ Compostable Wholesale Buying Guide';
  const description =
    'Buy dry wax compostable pop-up deli sheets in Ireland — 6×10.75″, 12×500 per case from €73.58 ex VAT, vs greaseproof sheets and burger wraps, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="pop up deli sheets ireland, dry wax deli sheets dublin, compostable deli paper wholesale ireland, 6x10.75 deli sheets cork, food wrap ashbourne, sandwich wrap paper galway, plain deli sheets ireland, greaseproof vs deli sheets ireland, compostable food wrap ireland, wholesale deli paper ireland"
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
          content="Dry wax pop-up deli sheets Ireland — 6×10.75″ compostable wholesale for Dublin sandwich counters"
        />
        <meta property="article:published_time" content="2026-12-16" />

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
          <span className="text-slate-900">Dry Wax Pop-Up Deli Sheets Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">16 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Dry Wax Pop-Up Deli Sheets Ireland: 6×10.75″ Compostable Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Dry wax pop-up deli sheets Ireland — 6×10.75″ compostable wholesale for Dublin sandwich counters"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={GREASEPROOF_IMAGE}
                alt="Greaseproof sheets Ireland — 350×450mm Food to go wholesale for Cork takeaways"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={BURGER_WRAP_IMAGE}
                alt="Compostable burger wraps Ireland — red 25×33cm Food Wrap wholesale for Galway kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Deli counters, sandwich bars and salad stations move faster when wrap paper pops into the
            hand instead of sticking in a flat stack. PrintNPack stocks{' '}
            <Link href={DELI_HREF} className="text-blue-600 hover:underline">
              6×10.75″ dry wax compostable pop-up deli sheets
            </Link>{' '}
            (SKU 220032) as plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Food Wrap
            </Link>{' '}
            warehouse stock — 12×500 per case, tiered pricing and delivery from Ashbourne across
            Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers the pop-up format, how it differs from larger greaseproof sheets and
            colour burger wraps, when custom printed greaseproof still earns its place, and how
            Dublin, Cork and Galway sites plan case counts. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on the product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys pop-up deli sheets wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These sheets are warehouse stock for food businesses that wrap smaller portions at the
            counter without waiting on artwork:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin sandwich and bagel bars lining rolls, wraps and salad pots at lunch rush</li>
            <li>Cork and Galway delis wrapping cold cuts, cheese portions and bakery snacks</li>
            <li>Hotel and corporate catering kitchens that want a compostable dry-wax sheet on buffet and grab-and-go</li>
            <li>Ghost kitchens packing smaller sides and sandwich inserts beside larger greaseproof lines</li>
            <li>Meath buyers who collect Food Wrap with burger wraps or sandwich packs on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Size, pack and what “pop-up” means on the counter
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            SKU 220032 is a <strong>6×10.75″</strong> dry wax compostable sheet sold as{' '}
            <strong>12×500</strong> — six thousand sheets per case. The pop-up pack is designed for
            dispenser-style service: one sheet lifts cleanly for the next wrap, which matters when a
            Dublin lunch queue cannot stop to peel stuck flat paper.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            At roughly 15×27 cm, the sheet suits smaller deli wraps, sandwich liners and portion
            covers. It is not a substitute for a full 300×450mm or 350×450mm greaseproof sheet when
            you are lining trays, wrapping large burgers or covering chip portions. Use the size that
            matches the serve — then stock the larger flat sheets beside it if the menu needs both.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Product</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {compareRows.map((row) => (
                  <tr key={row.product} className="bg-white">
                    <td className="px-4 py-3 text-slate-800">{row.product}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-slate-500 mt-2">
              List rates are published 1–3 case prices ex VAT from the catalogue. Confirm live tiers
              on each product page.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Pop-up deli sheets vs greaseproof sheets vs burger wraps
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            All three sit under Food Wrap, but they solve different counter jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Dry wax pop-up deli sheets</strong> — smaller 6×10.75″ compostable dry-wax
              sheets in a 12×500 pop-up case for fast deli and sandwich wrapping
            </li>
            <li>
              <strong>Plain / Greenspirit / Food to go greaseproof</strong> — larger flat sheets such
              as{' '}
              <Link href={PLAIN_300_HREF} className="text-blue-600 hover:underline">
                300×450mm plain compostable
              </Link>{' '}
              from <strong>€25.74</strong> or{' '}
              <Link href={FOOD_TO_GO_HREF} className="text-blue-600 hover:underline">
                350×450mm Food to go
              </Link>{' '}
              from <strong>€32.99</strong> ex VAT at 1–3 cases (960 per case)
            </li>
            <li>
              <strong>Compostable burger wraps</strong> — colour-coded 25×33cm sheets such as{' '}
              <Link href={BURGER_WRAP_HREF} className="text-blue-600 hover:underline">
                red burger wrap
              </Link>{' '}
              from <strong>€25.82</strong> ex VAT at 1–3 cases (1,000 per case)
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            See the{' '}
            <Link
              href="/blog/compostable-greaseproof-sheets-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              compostable greaseproof sheets Ireland sizes guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/compostable-burger-wraps-ireland-colours-buying-guide"
              className="text-blue-600 hover:underline"
            >
              compostable burger wraps Ireland colours guide
            </Link>{' '}
            for those ladders in depth — this post stays on the pop-up deli format and how it
            compares.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={PLAIN_GREASEPROOF_IMAGE}
                alt="Plain compostable greaseproof sheets Ireland — 300×450mm Food Wrap wholesale for Dublin takeaways"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BURGER_WRAP_IMAGE}
                alt="Red compostable burger wrap Ireland — 25×33cm wholesale for Cork burger counters"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            When newspaper offcuts or sandwich packs are the better buy
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Not every wrap needs dry wax deli paper. Use the right Food Wrap line for the serve:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>White newspaper offcuts</strong> —{' '}
              <Link href={NEWSPAPER_HREF} className="text-blue-600 hover:underline">
                16×20″ PEFC &amp; FSC, 10 kg
              </Link>{' '}
              from <strong>€21.59</strong> ex VAT at 1–3 cases when chip shops want traditional paper
              wrapping rather than a pop-up deli sheet
            </li>
            <li>
              <strong>Sandwich &amp; wraps packaging</strong> — wedges, film-window bags and platter
              boxes when the product needs a shaped pack rather than a flat sheet — see the{' '}
              <Link
                href="/blog/sandwich-wraps-packaging-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                sandwich wraps packaging Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use pop-up deli sheets when the counter needs a small compostable dry-wax wrap that
            dispenses quickly. Use larger greaseproof for trays and big wraps. Use burger wraps when
            colour coding helps kitchen speed. Use newspaper offcuts for classic chip wrapping.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={NEWSPAPER_IMAGE}
                alt="White newspaper offcuts Ireland — 16×20″ Food Wrap wholesale for Dublin chippers"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={CUSTOM_IMAGE}
                alt="Custom printed greaseproof sandwich wrap Ireland — branded deli wrap for Cork cafés"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Plain pop-up sheets vs custom printed greaseproof
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Dry wax pop-up deli sheets are <strong>unprinted warehouse stock</strong> — ordered by
            the case, with no artwork proof and no custom-print minimum. That keeps busy Friday
            restocking fast when a Dublin deli empties every pop-up pack.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Branding still belongs on high-visibility wraps. Custom printed greaseproof on{' '}
            <Link href={CUSTOM_HUB} className="text-blue-600 hover:underline">
              greaseproof sheets Ireland
            </Link>{' '}
            uses white 45 gsm paper with food-safe logo print from a 500-piece MOQ. Many Irish
            takeaways run plain pop-up or flat greaseproof for daily volume and printed sheets for
            brand-forward wraps. See the{' '}
            <Link
              href="/blog/custom-greaseproof-sheets-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              custom greaseproof sheets Ireland sizes guide
            </Link>{' '}
            when logo print is the priority.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            SKU 220032 uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and 10+ cases).
            There is no custom-print MOQ because these are warehouse stock. Published 1–3 case list
            rate is <strong>€73.58</strong> ex VAT, stepping to <strong>€56.80</strong> at 10+ cases.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin sandwich bar often starts on 1–3 cases (6,000 sheets), then adds
            larger greaseproof or burger wraps as the menu needs them. Cork and Galway delis with
            heavier footfall may mix pop-up sheets with 350×450mm greaseproof on the same order.
            Multi-site groups consolidate Food Wrap into higher tiers on one Ashbourne delivery.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published list rates ex VAT from the catalogue — always confirm the
            live tier table on{' '}
            <Link href={DELI_HREF} className="text-blue-600 hover:underline">
              6×10.75″ dry wax compostable pop-up deli sheets
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Pop-up deli
            sheets move as warehouse stock, not made-to-print jobs. Local buyers who can collect
            often combine Food Wrap with sandwich packs or greaseproof sheets on one Ashbourne
            pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, bank holidays and festival weekends are where wrap paper runs dry — sending
            sandwiches without a liner slows the counter and frustrates delivery customers. Plan case
            counts around your busiest week, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for plain Food Wrap stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order dry wax pop-up deli sheets in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Confirm you need a small 6×10.75″ wrap — not a full 300×450mm greaseproof sheet</li>
            <li>Choose pop-up deli sheets when dispenser speed matters at the sandwich counter</li>
            <li>Add larger greaseproof or colour burger wraps if the menu needs both formats</li>
            <li>
              Open{' '}
              <Link href={DELI_HREF} className="text-blue-600 hover:underline">
                6×10.75″ dry wax compostable pop-up deli sheets
              </Link>{' '}
              and add the plain SKU
            </li>
            <li>Match the 12×500 case count to your busiest wrap week</li>
            <li>Add sandwich packs or custom greaseproof if one delivery can cover branding too</li>
            <li>Watch the four-tier volume pricing on the product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock pop-up deli sheets?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain 6×10.75″ dry wax compostable pop-up deli sheets by the case — 12×500, tiered
              wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={DELI_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Pop-Up Deli Sheets →
              </Link>
              <Link
                href={HUB_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Food Wrap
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
                q: 'Where can I buy dry wax pop-up deli sheets wholesale in Ireland?',
                a: 'PrintNPack stocks 6×10.75″ dry wax compostable pop-up deli sheets (SKU 220032) as plain Food Wrap stock — 12×500 per case from €73.58 ex VAT at 1–3 cases — with delivery from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What size and pack are the pop-up deli sheets?',
                a: 'Each case is 6×10.75″ dry wax compostable sheets packed as 12×500 — six thousand sheets per case — for pop-up dispenser service on deli and sandwich counters.',
              },
              {
                q: 'Are pop-up deli sheets the same as greaseproof sheets or burger wraps?',
                a: 'No. Pop-up deli sheets are a smaller 6×10.75″ dry wax compostable line in a 12×500 pack. Greaseproof sheets are larger flat sheets (for example 300×450mm or 350×450mm at 960). Burger wraps are colour-coded 25×33cm sheets at 1,000 per case.',
              },
              {
                q: 'How does pop-up deli sheet pricing work?',
                a: 'Four-tier volume pricing applies by case count. The published 1–3 case list rate for SKU 220032 is €73.58 ex VAT, stepping to €56.80 at 10+ cases. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver pop-up deli sheets to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Food Wrap lines including dry wax pop-up deli sheets to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/compostable-greaseproof-sheets-ireland-sizes-buying-guide',
              src: GREASEPROOF_IMAGE,
              title: 'Compostable Greaseproof Sheets Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/compostable-burger-wraps-ireland-colours-buying-guide',
              src: BURGER_WRAP_IMAGE,
              title: 'Compostable Burger Wraps Ireland: Colours Buying Guide',
            },
            {
              href: '/blog/custom-greaseproof-sheets-ireland-sizes-buying-guide',
              src: CUSTOM_IMAGE,
              title: 'Custom Greaseproof Sheets Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/sandwich-wraps-packaging-ireland-sizes-buying-guide',
              src: '/images/plain-packaging/220037.webp',
              title: 'Sandwich Wraps Packaging Ireland: Sizes Buying Guide',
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
