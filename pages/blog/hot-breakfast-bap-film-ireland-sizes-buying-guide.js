import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/hot-breakfast-bap-film-ireland-sizes-buying-guide`;
const BAP_HREF =
  '/plain-packaging/hot-breakfast-bap-with-film-228x200-500-220037';
const CATERING_HUB = '/plain-packaging?category=Catering+Equipment';
const SANDWICH_HUB = '/plain-packaging?category=Sandwich+%26+Wraps';
const BAGUETTE_HREF = '/plain-packaging/kraft-baguette-with-film-1000s-10848';
const BLOOMER_HREF = '/plain-packaging/kraft-bloomer-with-film-1000s-10849';
const KRAFT_WEDGE_HREF = '/plain-packaging/kraft-deep-fill-sandwich-wedge-500s-10857';
const WINDOW_MED_HREF =
  '/plain-packaging/medium-flat-kraft-compostable-windowed-bag-210x210-1000-200032';
const GREASEPROOF_HUB = '/plain-packaging?category=Food+Wrap';

const HERO_IMAGE = '/images/plain-packaging/220037.webp';
const BAGUETTE_IMAGE = '/images/plain-packaging/10848.webp';
const BLOOMER_IMAGE = '/images/plain-packaging/10849.webp';
const WEDGE_IMAGE = '/images/plain-packaging/10857.webp';
const WINDOW_IMAGE = '/images/plain-packaging/200032.webp';
const GREASEPROOF_SHEET_IMAGE = '/images/plain-packaging/1081426.webp';
const GREASEPROOF_BAG_IMAGE = '/images/plain-packaging/199990.webp';
const FLAT_KRAFT_IMAGE = '/images/plain-packaging/199962.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Hot Breakfast Bap Bags Ireland: 228×200 Film Window Wholesale Buying Guide',
  description:
    'A practical buying guide to plain hot breakfast bap bags with film in Ireland — 228×200 mm, 500 per case, vs kraft baguette and bloomer film packs, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-10',
  dateModified: '2026-12-10',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy hot breakfast bap bags with film wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks Hot Breakfast Bap with Film 228×200 (500) as plain warehouse stock under Catering Equipment, with four-tier volume pricing from €78.59 ex VAT at 1–3 cases. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What size is the hot breakfast bap film pack?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The listed format is 228×200 mm with a clear film window and kraft board — sized for Irish breakfast baps, rolls and thick filled sandwiches. Cases ship as 500 packs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a breakfast bap bag the same as a kraft baguette or bloomer film pack?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. The breakfast bap line is a shorter 228×200 mm film pack for round or square morning rolls. Kraft baguette with film and kraft bloomer with film are longer Sandwich & Wraps formats at 1,000 per case for baguettes and bloomers.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does hot breakfast bap bag pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Four-tier volume pricing applies by case count (1–3, 4–6, 7–9 and 10+ cases). The published 1–3 case list rate is €78.59 ex VAT, stepping to €60.67 at 10+ cases. Always check the live tier table on the product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver breakfast bap packaging to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers hot breakfast bap film packs and related sandwich packaging to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Hot Breakfast Bap Bags Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'Hot Breakfast Bap with Film',
    pack: '228×200 mm · 500',
    fromPrice: '€78.59',
    use: 'Morning baps, breakfast rolls and thick filled sandwiches',
  },
  {
    product: 'Kraft Bloomer with Film',
    pack: '1,000',
    fromPrice: '€247.35',
    use: 'Longer bloomer rolls for lunch counter display',
  },
  {
    product: 'Kraft Baguette with Film',
    pack: '1,000',
    fromPrice: '€268.76',
    use: 'Long baguettes that need a kraft tray plus clear film',
  },
  {
    product: 'Kraft Deep Fill Sandwich Wedge',
    pack: '500',
    fromPrice: '€99.44',
    use: 'Triangular deep-fill wedges when a hinged kraft wedge fits better',
  },
];

export default function HotBreakfastBapFilmIrelandSizesBuyingGuide() {
  const title =
    'Hot Breakfast Bap Bags Ireland: 228×200 Film Window Wholesale Buying Guide';
  const description =
    'Buy hot breakfast bap bags with film in Ireland — 228×200 mm packs, 500 per case from €78.59 ex VAT, vs kraft baguette and bloomer film packs, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="hot breakfast bap bags ireland, breakfast bap packaging dublin, film window sandwich bags cork, kraft breakfast roll packs galway, wholesale bap bags ashbourne, 228x200 sandwich film ireland, plain breakfast packaging ireland, deli sandwich bags ireland, café takeaway bap packs ireland, catering equipment packaging ireland"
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
          content="Hot breakfast bap bags Ireland — kraft film-window pack wholesale for Dublin cafés"
        />
        <meta property="article:published_time" content="2026-12-10" />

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
          <span className="text-slate-900">Hot Breakfast Bap Bags Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">10 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Hot Breakfast Bap Bags Ireland: 228×200 Film Window Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Hot breakfast bap bags Ireland — kraft film-window pack wholesale for Dublin cafés"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={BAGUETTE_IMAGE}
                alt="Kraft baguette with film Ireland — long sandwich pack wholesale for Cork delis"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={BLOOMER_IMAGE}
                alt="Kraft bloomer with film Ireland — film-window roll pack for Galway lunch counters"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés, delis and hotel breakfast counters move hot baps and filled rolls from
            first coffee to mid-morning peak. The pack has to show the filling, hold heat and grease
            without a custom print run, and land by the case when Friday restocks hit. PrintNPack
            stocks{' '}
            <Link href={BAP_HREF} className="text-blue-600 hover:underline">
              Hot Breakfast Bap with Film 228×200 (500)
            </Link>{' '}
            as plain{' '}
            <Link href={CATERING_HUB} className="text-blue-600 hover:underline">
              Catering Equipment
            </Link>{' '}
            warehouse stock — kraft board, clear film window, 500 per case — with tiered pricing and
            delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers the 228×200 mm breakfast format, how it differs from kraft baguette and
            bloomer film packs on the{' '}
            <Link href={SANDWICH_HUB} className="text-blue-600 hover:underline">
              Sandwich &amp; Wraps
            </Link>{' '}
            shelf, when a deep-fill wedge or windowed bag is the better buy, and how Dublin, Cork and
            Galway kitchens plan case counts. Facts and list rates come from the live plain-packaging
            catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys hot breakfast bap bags wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These film-window packs are warehouse stock for food businesses that sell grab-and-go
            morning rolls without waiting on artwork:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés wrapping bacon, sausage and egg baps for the commute rush</li>
            <li>Cork and Galway delis filling breakfast rolls for office and campus trade</li>
            <li>Hotel and canteen kitchens staging pre-packed morning sandwiches on chilled shelves</li>
            <li>Petrol-forecourt and convenience counters that need clear film display, not plain kraft sleeves</li>
            <li>Meath buyers who collect bap packs with greaseproof sheets or sandwich wedges on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Hot breakfast bap 228×200 mm — what the pack actually is
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The catalogue line is a <strong>kraft board with clear film</strong> sized{' '}
            <strong>228×200 mm</strong>, sold as <strong>500 packs per case</strong>. The board gives
            the bap a firm base; the film window lets customers see the filling without opening the
            pack — useful on a chilled breakfast display or a café counter.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Choose this format when the product is a round or square morning roll rather than a long
            baguette. At{' '}
            <strong>€78.59</strong> ex VAT for 1–3 cases (10+ cases <strong>€60.67</strong>), it is a
            dedicated breakfast SKU rather than a generic sandwich sleeve. Always confirm live tiers
            on the{' '}
            <Link href={BAP_HREF} className="text-blue-600 hover:underline">
              hot breakfast bap with film product page
            </Link>
            .
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The film window earns its keep on a chilled breakfast shelf: customers can see sausage,
            bacon or egg fillings without staff unwrapping samples. The kraft board keeps grease off
            the counter and stops a soft bap collapsing in a paper bag during a short Dublin commute.
            If your roll is closer to a long bloomer or baguette, skip this SKU and use the longer
            film packs below instead of overstuffing a 228×200 mm breakfast tray.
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
            Breakfast bap vs kraft baguette and bloomer film packs
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Film-window kraft trays appear in more than one length. Match the pack to the bread, not
            the other way around:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Hot breakfast bap with film</strong> —{' '}
              <Link href={BAP_HREF} className="text-blue-600 hover:underline">
                228×200 mm, 500 per case
              </Link>{' '}
              from <strong>€78.59</strong> ex VAT at 1–3 cases for morning baps and thick rolls
            </li>
            <li>
              <strong>Kraft bloomer with film</strong> —{' '}
              <Link href={BLOOMER_HREF} className="text-blue-600 hover:underline">
                Kraft Bloomer with Film (1,000s)
              </Link>{' '}
              from <strong>€247.35</strong> ex VAT at 1–3 cases when lunch bloomers need a longer
              tray
            </li>
            <li>
              <strong>Kraft baguette with film</strong> —{' '}
              <Link href={BAGUETTE_HREF} className="text-blue-600 hover:underline">
                Kraft Baguette with Film (1,000s)
              </Link>{' '}
              from <strong>€268.76</strong> ex VAT at 1–3 cases for long baguettes that outgrow a
              228×200 mm breakfast pack
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock the breakfast bap line for the morning rush and keep baguette or
            bloomer film packs for lunch. Forcing a long baguette into a short breakfast pack crushes
            the ends; using a 1,000-count baguette case for small morning rolls wastes board and film.
            The{' '}
            <Link
              href="/blog/sandwich-wraps-packaging-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              sandwich and wraps packaging Ireland sizes guide
            </Link>{' '}
            covers the wider Sandwich &amp; Wraps shelf — this post stays on the breakfast-sized film
            pack.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WEDGE_IMAGE}
                alt="Kraft deep fill sandwich wedge Ireland — triangular pack wholesale for Dublin delis"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WINDOW_IMAGE}
                alt="Flat kraft windowed sandwich bag Ireland — 210×210 mm wholesale for Cork cafés"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            When a wedge, windowed bag or greaseproof sheet is the better buy
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Not every breakfast item needs a 228×200 mm film-window tray. PrintNPack also lists:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Kraft deep-fill sandwich wedge</strong> —{' '}
              <Link href={KRAFT_WEDGE_HREF} className="text-blue-600 hover:underline">
                Kraft Deep Fill Sandwich Wedge (500s)
              </Link>{' '}
              from <strong>€99.44</strong> ex VAT at 1–3 cases when the product is a triangular
              deep-fill cut rather than a round bap
            </li>
            <li>
              <strong>Medium flat kraft compostable windowed bag</strong> —{' '}
              <Link href={WINDOW_MED_HREF} className="text-blue-600 hover:underline">
                210×210 mm, 1,000 per case
              </Link>{' '}
              from <strong>€79.13</strong> ex VAT at 1–3 cases for flatter sandwiches that need a
              window without a rigid breakfast tray
            </li>
            <li>
              <strong>Greaseproof and food-wrap sheets</strong> — plain or compostable sheets on the{' '}
              <Link href={GREASEPROOF_HUB} className="text-blue-600 hover:underline">
                Food Wrap
              </Link>{' '}
              shelf when you wrap hot items for immediate service rather than chilled display; see the{' '}
              <Link
                href="/blog/compostable-greaseproof-sheets-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                compostable greaseproof sheets Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use the breakfast bap film pack when display and structure both matter. Use greaseproof
            when speed and grease control matter more than a windowed shelf look. Many Dublin and Cork
            kitchens keep both — film packs for pre-made breakfast, sheets for made-to-order hot rolls.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Plain film packs vs custom printed packaging
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Hot breakfast bap bags with film are <strong>unprinted warehouse stock</strong> — ordered
            by the case, with no artwork proof and no custom-print minimum. That keeps morning
            restocking fast when a busy weekend empties every breakfast tray.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Branding still belongs on high-visibility lines such as printed napkins, SOS grab bags or
            custom paper bags — not on every breakfast sleeve. Pair plain film packs with a branded
            napkin or bag on the same Ashbourne order when you want logo presence without a printed
            bap MOQ. For greaseproof bag sizes that wrap chips and hot food, see the{' '}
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
            A single-site Dublin café often starts on 1–3 cases of breakfast bap film packs (500
            packs), then steps into higher tiers when footfall rises. Cork and Galway venues with
            heavier morning trade may add bloomer or baguette film packs for lunch on the same
            order. Multi-site groups consolidate breakfast packs with{' '}
            <Link href={SANDWICH_HUB} className="text-blue-600 hover:underline">
              Sandwich &amp; Wraps
            </Link>{' '}
            wedges and{' '}
            <Link href={GREASEPROOF_HUB} className="text-blue-600 hover:underline">
              Food Wrap
            </Link>{' '}
            sheets into higher tiers on one Ashbourne delivery.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={BAP_HREF} className="text-blue-600 hover:underline">
              Hot Breakfast Bap with Film
            </Link>{' '}
            and the related sandwich pages. Do not invent mid-tier rates from memory; the product page
            is the source of truth when you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Breakfast bap
            film packs move as warehouse stock, not made-to-print jobs. Local buyers who can collect
            often combine bap cases with sandwich wedges, windowed bags or greaseproof sheets on one
            Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where breakfast packs run dry —
            wrapping hot rolls in loose greaseproof or undersized bags slows the counter and looks
            unfinished on the shelf. Plan case counts around your busiest morning peaks, not a quiet
            midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for plain film-window packaging.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order hot breakfast bap bags in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure your breakfast roll — if it fits ~228×200 mm, start with the bap film pack</li>
            <li>Choose longer kraft baguette or bloomer film packs only for lunch-length breads</li>
            <li>Add deep-fill wedges or 210×210 mm windowed bags if you also sell triangular or flat sandwiches</li>
            <li>
              Open{' '}
              <Link href={BAP_HREF} className="text-blue-600 hover:underline">
                Hot Breakfast Bap with Film
              </Link>{' '}
              and add the plain SKU
            </li>
            <li>Match the 500-pack case count to your busiest breakfast week</li>
            <li>Add greaseproof sheets or sandwich wedges if one delivery can cover morning and lunch</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock breakfast bap bags?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain kraft film-window breakfast packs by the case — 228×200 mm, 500 per case, tiered
              wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={BAP_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Breakfast Bap Bags →
              </Link>
              <Link
                href={SANDWICH_HUB}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Sandwich &amp; Wraps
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
                q: 'Where can I buy hot breakfast bap bags with film wholesale in Ireland?',
                a: 'PrintNPack stocks Hot Breakfast Bap with Film 228×200 (500) as plain Catering Equipment stock from €78.59 ex VAT at 1–3 cases, with delivery from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What size is the hot breakfast bap film pack?',
                a: 'The listed format is 228×200 mm with a clear film window and kraft board, shipped 500 packs per case — sized for Irish breakfast baps and thick filled rolls.',
              },
              {
                q: 'Is a breakfast bap bag the same as a kraft baguette or bloomer film pack?',
                a: 'No. The breakfast line is a shorter 228×200 mm pack. Kraft baguette and bloomer with film are longer Sandwich & Wraps formats at 1,000 per case for lunch-length breads.',
              },
              {
                q: 'How does hot breakfast bap bag pricing work?',
                a: 'Four-tier volume pricing applies by case count. The published 1–3 case list rate is €78.59 ex VAT, stepping to €60.67 at 10+ cases. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver breakfast bap packaging to Dublin, Cork and Galway?',
                a: 'Yes. We deliver hot breakfast bap film packs and related sandwich packaging to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/sandwich-wraps-packaging-ireland-sizes-buying-guide',
              src: BAGUETTE_IMAGE,
              title: 'Sandwich & Wraps Packaging Ireland: Wedges, Bags & Window Sizes Buying Guide',
            },
            {
              href: '/blog/compostable-greaseproof-sheets-ireland-sizes-buying-guide',
              src: GREASEPROOF_SHEET_IMAGE,
              title: 'Compostable Greaseproof Sheets Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/greaseproof-food-bags-ireland-sizes-buying-guide',
              src: GREASEPROOF_BAG_IMAGE,
              title: 'Greaseproof Food Bags Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/flat-kraft-food-bags-ireland-sizes-buying-guide',
              src: FLAT_KRAFT_IMAGE,
              title: 'Flat Kraft Food Bags Ireland: Sizes Buying Guide',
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
