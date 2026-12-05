import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/salad-octoboxes-clear-bowls-ireland-sizes-buying-guide`;
const SALAD_HUB_HREF = '/plain-packaging?category=Salad+Container';
const CONTAINERS_HUB_HREF = '/plain-packaging?category=Containersandtaway';
const OCTOBOX_375_HREF =
  '/plain-packaging/375cc-salad-octoboxes-rpet-6x50-109482';
const OCTOBOX_500_HREF =
  '/plain-packaging/500cc-octoboxes-6-x-50-e400049-1094821';
const OCTOBOX_1000_HREF =
  '/plain-packaging/1000cc-octoboxes-6-x-50-e400052-109483';
const CLEAR_BOWL_HREF =
  '/plain-packaging/1000cc-clear-salad-bowl-rpet-2x120-109490';
const NATUREWISE_HREF =
  '/plain-packaging/750cc-naturewise-rpet-hinged-lid-bowl-2x120-109486';
const ROUND_KRAFT_HUB = '/plain-packaging?category=Round+Kraft+Bowls';
const PORTION_POTS_HUB = '/plain-packaging?category=Portion+Pots';

const HERO_IMAGE = '/images/plain-packaging/109482.webp';
const CLEAR_BOWL_IMAGE = '/images/plain-packaging/109490.webp';
const HINGED_SQUARE_IMAGE = '/images/plain-packaging/120333.webp';
const HINGED_LARGE_IMAGE = '/images/plain-packaging/120337.webp';
const ROUND_KRAFT_IMAGE = '/images/plain-packaging/120074.webp';
const PORTION_POT_IMAGE = '/images/plain-packaging/120043.webp';
const BAGASSE_IMAGE = '/images/plain-packaging/109756.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Salad Octoboxes & Clear Bowls Ireland: 375–1000cc Sizes Wholesale Buying Guide',
  description:
    'A practical buying guide to plain salad octoboxes and clear rPET salad bowls in Ireland — 375cc, 500cc and 1000cc octoboxes, 1000cc clear bowls, vs hinged salad tubs, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-05',
  dateModified: '2026-12-05',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy salad octoboxes and clear salad bowls wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Salad Container lines — 375cc, 500cc and 1000cc octoboxes plus 1000cc clear rPET salad bowls — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What salad octobox sizes are available in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Warehouse octobox lines cover 375cc Salad Octoboxes rPET (6×50), 500cc Octoboxes (6×50) and 1000cc Octoboxes (6×50). Use 375cc for sides and snack salads, 500cc for everyday deli portions, and 1000cc for large main salads.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy salad octoboxes or hinged salad containers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose octoboxes when you want the octagonal Salad Container format listed separately from round, square and oval hinged tubs. Choose hinged salad containers when you already stock that shape family and want sizes from 250cc to 1000cc in the hinged range. Many Irish delis mix both.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does salad octobox and clear bowl pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: 375cc octoboxes from €80.66, 500cc from €27.64, 1000cc from €31.09, and 1000cc clear salad bowls from €75.57. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver salad octoboxes to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Salad Container stock to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Salad Octoboxes & Clear Bowls Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '375cc octobox',
    pack: '6×50',
    fromPrice: '€80.66',
    use: 'Sides, snack salads and compact fridge facings',
  },
  {
    size: '500cc octobox',
    pack: '6×50',
    fromPrice: '€27.64',
    use: 'Everyday deli salads and lunch portions',
  },
  {
    size: '1000cc octobox',
    pack: '6×50',
    fromPrice: '€31.09',
    use: 'Large main salads and share-style cold boxes',
  },
  {
    size: '1000cc clear bowl',
    pack: '2×120',
    fromPrice: '€75.57',
    use: 'Large clear bowl serves with strong product visibility',
  },
];

export default function SaladOctoboxesClearBowlsIrelandSizesBuyingGuide() {
  const title =
    'Salad Octoboxes & Clear Bowls Ireland: 375–1000cc Sizes Wholesale Buying Guide';
  const description =
    'Buy salad octoboxes and clear salad bowls in Ireland with confidence — plain 375cc, 500cc and 1000cc octoboxes, 1000cc clear rPET bowls from €27.64 ex VAT, vs hinged salad tubs, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="salad octoboxes ireland, clear salad bowls wholesale ireland, rpet octobox dublin, 375cc salad container cork, 1000cc salad bowl galway, salad packaging ashbourne, plain salad containers ireland, deli salad boxes ireland, wholesale salad tubs ireland, takeaway salad packaging ireland"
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
          content="Salad octoboxes Ireland — clear 375cc rPET octobox wholesale for Dublin delis"
        />
        <meta property="article:published_time" content="2026-12-05" />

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
          <span className="text-slate-900">Salad Octoboxes &amp; Clear Bowls Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">5 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Salad Octoboxes &amp; Clear Bowls Ireland: 375–1000cc Sizes Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Salad octoboxes Ireland — clear 375cc rPET octobox wholesale for Dublin delis"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={CLEAR_BOWL_IMAGE}
                alt="Clear salad bowls Ireland — 1000cc rPET bowl wholesale for Cork takeaways"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={HINGED_SQUARE_IMAGE}
                alt="Hinged salad containers Ireland — square rPET tub for Galway delis beside octoboxes"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish delis, salad bars and café fridges need clear cold packaging that shows the fill and
            stacks cleanly. PrintNPack stocks plain{' '}
            <Link href={SALAD_HUB_HREF} className="text-blue-600 hover:underline">
              Salad Container
            </Link>{' '}
            lines — including <strong>salad octoboxes in 375cc, 500cc and 1000cc</strong> plus a{' '}
            <strong>1000cc clear rPET salad bowl</strong> — with tiered case pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide explains how octobox sizes differ from hinged salad tubs, when a clear bowl is
            the better serve, how case packs and volume tiers land for Dublin, Cork and Galway buyers,
            and what to order beside dressings and kraft bowls. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys salad octoboxes and clear bowls wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These formats are warehouse stock for cold food-to-go sites that need fridge visibility
            without a print proof:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin delis and salad bars filling side salads, mains and snack pots for grab-and-go</li>
            <li>Cork and Galway cafés running a lunch fridge with clear lids that stack through service</li>
            <li>Hotel and office caterers packing cold protein bowls for meetings and day-rate canteens</li>
            <li>Multi-site groups standardising one Salad Container size ladder across Ashbourne orders</li>
            <li>Meath buyers who collect octoboxes with hinged tubs, kraft bowls or portion pots on one pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Salad octobox sizes Ireland — 375cc, 500cc and 1000cc
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match capacity to the serve, then check the live case price for that SKU. All three octobox
            lines below pack as plain wholesale cases under Salad Container:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>375cc</strong> —{' '}
              <Link href={OCTOBOX_375_HREF} className="text-blue-600 hover:underline">
                375cc Salad Octoboxes rPET (6×50)
              </Link>{' '}
              from <strong>€80.66</strong> ex VAT at 1–3 cases for sides, snack salads and compact
              fridge facings
            </li>
            <li>
              <strong>500cc</strong> —{' '}
              <Link href={OCTOBOX_500_HREF} className="text-blue-600 hover:underline">
                500cc Octoboxes (6×50)
              </Link>{' '}
              from <strong>€27.64</strong> ex VAT for everyday deli salads and lunch portions
            </li>
            <li>
              <strong>1000cc</strong> —{' '}
              <Link href={OCTOBOX_1000_HREF} className="text-blue-600 hover:underline">
                1000cc Octoboxes (6×50)
              </Link>{' '}
              from <strong>€31.09</strong> ex VAT for large main salads and share-style cold boxes
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A single-site Dublin deli often starts on 500cc for the lunch core, then adds 375cc for
            sides or 1000cc for premium mains. Cork and Galway fridges with heavier lunch trade may
            lean on 1000cc sooner. List rates differ by SKU — compare the product pages rather than
            assuming larger always costs more per case.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Format</th>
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
            1000cc clear salad bowls vs octoboxes
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            When the serve needs a bowl silhouette rather than an octobox footprint, stock the clear
            bowl line:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>1000cc Clear Salad Bowl rPET (2×120)</strong> —{' '}
              <Link href={CLEAR_BOWL_HREF} className="text-blue-600 hover:underline">
                clear salad bowl
              </Link>{' '}
              from <strong>€75.57</strong> ex VAT at 1–3 cases for large visible bowl serves
            </li>
            <li>
              <strong>750cc Naturewise rPET hinged lid bowl (2×120)</strong> —{' '}
              <Link href={NATUREWISE_HREF} className="text-blue-600 hover:underline">
                Naturewise hinged lid bowl
              </Link>{' '}
              from <strong>€20.73</strong> ex VAT when you want a mid-size hinged bowl in the same
              Salad Container category
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Octoboxes keep a consistent octagonal case family across 375–1000cc. Clear bowls suit
            piled greens, grain bowls and toppings that read better in a rounder pack. Many Irish
            sites run 500cc octoboxes for the everyday ladder and keep a 1000cc clear bowl for the
            hero fridge SKU.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={CLEAR_BOWL_IMAGE}
                alt="1000cc clear salad bowls Ireland — rPET wholesale for Dublin salad bars"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={HINGED_LARGE_IMAGE}
                alt="Hinged salad tubs Ireland — large clear rPET container wholesale Ashbourne"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Octoboxes vs hinged salad containers, kraft bowls and portion pots
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain octoboxes and clear bowls are <strong>unprinted warehouse stock</strong> — ordered
            by the case, with no artwork proof and no custom-print minimum. Branding usually sits on a
            label, sticker or outer bag rather than on the clear tub.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other formats cover different cold-food jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Hinged salad containers</strong> — round, square and oval rPET tubs from 250cc to
              1000cc; see the{' '}
              <Link
                href="/blog/rpet-hinged-salad-containers-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                rPET hinged salad containers Ireland sizes guide
              </Link>{' '}
              and{' '}
              <Link href={CONTAINERS_HUB_HREF} className="text-blue-600 hover:underline">
                Containersandtaway
              </Link>
            </li>
            <li>
              <strong>Round kraft bowls</strong> — paper bowl serves with lids for hot–cold hybrid
              menus; see the{' '}
              <Link
                href="/blog/round-kraft-bowls-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                round kraft bowls Ireland sizes guide
              </Link>{' '}
              and{' '}
              <Link href={ROUND_KRAFT_HUB} className="text-blue-600 hover:underline">
                Round Kraft Bowls
              </Link>
            </li>
            <li>
              <strong>Portion pots</strong> — dressings, seeds and sides that sit beside the salad
              pack; see the{' '}
              <Link
                href="/blog/portion-pots-ireland-pp-vs-paper-buying-guide"
                className="text-blue-600 hover:underline"
              >
                portion pots Ireland PP vs paper guide
              </Link>{' '}
              and{' '}
              <Link href={PORTION_POTS_HUB} className="text-blue-600 hover:underline">
                Portion Pots
              </Link>
            </li>
            <li>
              <strong>Bagasse plates and bowls</strong> — compostable fibre for eat-in or short
              carry-out; see the{' '}
              <Link
                href="/blog/bagasse-plates-bowls-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                bagasse plates and bowls Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            The usual Irish mix is clear salad packaging for the fridge face, kraft or bagasse for
            warm counters, and portion pots for dressings — custom print stays on bags, napkins and
            stickers rather than on the clear octobox itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Octobox lines pack as <strong>6×50 (300 per case)</strong>. The 1000cc clear salad bowl and
            750cc Naturewise bowl pack as <strong>2×120 (240 per case)</strong>. A single-site Dublin
            café often starts on 1–3 cases of 500cc octoboxes, then adds 375cc sides or a clear bowl
            when the fridge plan expands. Cork and Galway venues with heavier lunch trade may move into
            higher case tiers sooner. Multi-site groups consolidate Salad Container stock with{' '}
            <Link href={CONTAINERS_HUB_HREF} className="text-blue-600 hover:underline">
              hinged tubs
            </Link>
            , kraft bowls and portion pots into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={SALAD_HUB_HREF} className="text-blue-600 hover:underline">
              Salad Container
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Salad octoboxes
            and clear bowls move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine Salad Container cases with hinged tubs, kraft bowls or portion pots
            on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday lunch trade are where fridge facings empty
            first — improvising with the wrong capacity or an open tray slows service and wastes
            dressing. Plan case counts around your busiest trading days, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Salad Container stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order salad octoboxes and clear bowls in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Map your fridge plan — sides, everyday lunches and large mains</li>
            <li>Pick 375cc, 500cc and/or 1000cc octoboxes to match those serves</li>
            <li>Add the 1000cc clear salad bowl or 750cc Naturewise bowl if you need a bowl silhouette</li>
            <li>Open Salad Container and add the plain SKUs you need</li>
            <li>Match case packs — 6×50 for octoboxes, 2×120 for the clear and Naturewise bowls</li>
            <li>Add hinged salad tubs, kraft bowls or portion pots if one delivery can cover the cold counter</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock salad packaging?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain salad octoboxes and clear rPET bowls by the case — tiered wholesale pricing,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SALAD_HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Salad Containers Ireland →
              </Link>
              <Link
                href={OCTOBOX_375_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View 375cc Octoboxes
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
                q: 'Where can I buy salad octoboxes and clear salad bowls wholesale in Ireland?',
                a: 'PrintNPack stocks plain Salad Container lines — 375cc, 500cc and 1000cc octoboxes plus 1000cc clear rPET salad bowls — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What salad octobox sizes are available in Ireland?',
                a: 'Warehouse octobox lines cover 375cc (6×50), 500cc (6×50) and 1000cc (6×50). Use 375cc for sides, 500cc for everyday lunch portions and 1000cc for large mains.',
              },
              {
                q: 'Should I buy salad octoboxes or hinged salad containers?',
                a: 'Choose octoboxes for the Salad Container octagonal size ladder. Choose hinged salad containers when you want the round, square or oval hinged family from 250cc to 1000cc. Many Irish delis stock both.',
              },
              {
                q: 'How does salad octobox and clear bowl pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: 375cc octoboxes from €80.66, 500cc from €27.64, 1000cc from €31.09, 1000cc clear bowls from €75.57. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver salad octoboxes to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Salad Container stock to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/rpet-hinged-salad-containers-ireland-sizes-buying-guide',
              src: HINGED_SQUARE_IMAGE,
              title: 'rPET Hinged Salad Containers Ireland: Round vs Square vs Oval Buying Guide',
            },
            {
              href: '/blog/round-kraft-bowls-ireland-sizes-buying-guide',
              src: ROUND_KRAFT_IMAGE,
              title: 'Round Kraft Bowls Ireland: Sizes Wholesale Buying Guide',
            },
            {
              href: '/blog/portion-pots-ireland-pp-vs-paper-buying-guide',
              src: PORTION_POT_IMAGE,
              title: 'Portion Pots Ireland: PP vs Paper Buying Guide',
            },
            {
              href: '/blog/bagasse-plates-bowls-ireland-sizes-buying-guide',
              src: BAGASSE_IMAGE,
              title: 'Bagasse Plates & Bowls Ireland: Sizes Wholesale Buying Guide',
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
