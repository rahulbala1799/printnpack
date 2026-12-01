import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Paper+Hygiene';
const SHEET_2PLY_HREF =
  '/plain-packaging/2ply-satino-prestige-toilet-paper-180-sheet-roll-mt1-8x8-130013';
const SHEET_3PLY_HREF =
  '/plain-packaging/3ply-satino-prestige-150-sheet-toilet-paper-eco-mt1-8x8-130014';
const WEPA_100M_HREF =
  '/plain-packaging/2ply-wepa-comfort-100m-toilet-paper-roll-eco-jt3-24-130022';
const JUMBO_320_HREF =
  '/plain-packaging/2ply-satino-comfort-320m-jumbo-toilet-paper-eco-6s-jt2-130039';
const BULK_PACK_HREF =
  '/plain-packaging/2ply-wepa-bulk-pack-white-toilet-paper-bt1-30x300-160035';
const DISPENSER_HREF =
  '/plain-packaging/black-twin-jumbo-toilet-paper-dispenser-1-jt2-130042';
const HAND_TOWEL_HREF =
  '/plain-packaging/2ply-selpak-zfold-white-hand-towels-215x24cm-12x200s-107067';
const GLOVES_HUB = '/plain-packaging?category=Gloves';
const REFUSE_HUB = '/plain-packaging?category=Refuse+Sack';

const HERO_IMAGE = '/images/plain-packaging/130013.webp';
const PLY3_IMAGE = '/images/plain-packaging/130014.webp';
const WEPA_IMAGE = '/images/plain-packaging/130022.webp';
const BULK_IMAGE = '/images/plain-packaging/160035.webp';
const DISPENSER_IMAGE = '/images/plain-packaging/130042.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';
const GLOVES_IMAGE = '/images/plain-packaging/122090.webp';
const REFUSE_IMAGE = '/images/plain-packaging/150003.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Wholesale Buying Guide',
  description:
    'A practical buying guide to plain toilet paper in Ireland — Satino Prestige 2-ply 180 and 3-ply 150 sheet rolls, WEPA 100 m and Satino 320 m jumbo rolls, WEPA bulk pack 30×300, twin jumbo dispensers, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy toilet paper wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Paper Hygiene toilet paper — Satino Prestige sheet rolls, WEPA 100 m and Satino 320 m jumbo rolls, WEPA bulk pack sheets, and twin jumbo dispensers — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between sheet roll, jumbo and bulk pack toilet paper?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sheet rolls such as Satino Prestige 2-ply 180 sheets or 3-ply 150 sheets suit standard guest toilet holders. Jumbo metre rolls (WEPA Comfort 100 m or Satino Comfort 320 m) suit high-traffic washrooms with jumbo dispensers. Bulk pack WEPA 30×300 sheets suit folded or bulk-pack dispensers where you want loose sheet packs rather than wound rolls.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy 2-ply or 3-ply toilet paper for Irish cafés?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose Satino Prestige 2-ply 180 sheet rolls when you want a longer sheet count per roll at a lower case rate. Choose Satino Prestige 3-ply 150 sheet Eco rolls when guest toilets need a thicker feel. Match the format to the holder already fitted — do not mix sheet rolls into a jumbo housing.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does toilet paper pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT include Satino Prestige 2-ply from €23.84, 3-ply Eco from €26.95, WEPA 100 m rolls from €49.23, Satino 320 m jumbo from €25.89, WEPA bulk pack from €30.23 and the black twin jumbo dispenser from €25.89. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver toilet paper to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Paper Hygiene toilet paper to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Toilet Paper Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'Satino Prestige 2-ply 180 sheet',
    pack: '8×8 rolls',
    fromPrice: '€23.84',
    use: 'Standard guest toilet holders in cafés and restaurants',
  },
  {
    size: 'Satino Prestige 3-ply 150 sheet Eco',
    pack: '8×8 rolls',
    fromPrice: '€26.95',
    use: 'Thicker guest feel on the same MT1 sheet-roll format',
  },
  {
    size: 'WEPA Comfort 100 m Eco (JT3)',
    pack: '24 rolls',
    fromPrice: '€49.23',
    use: 'Metre-length rolls for jumbo / continuous washroom dispensers',
  },
  {
    size: 'Satino Comfort 320 m Jumbo Eco (JT2)',
    pack: '6 rolls',
    fromPrice: '€25.89',
    use: 'Long-run jumbo stock for busy corridors and twin dispensers',
  },
  {
    size: 'WEPA Bulk Pack White (BT1)',
    pack: '30×300 sheets',
    fromPrice: '€30.23',
    use: 'Folded / bulk-pack dispensers needing sheet packs not wound rolls',
  },
];

export default function ToiletPaperIrelandSheetJumboBulkBuyingGuide() {
  const title =
    'Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Wholesale Buying Guide';
  const description =
    'Buy toilet paper in Ireland with confidence — plain Satino Prestige 2-ply 180 and 3-ply 150 sheet rolls, WEPA 100 m and Satino 320 m jumbo rolls, WEPA bulk pack 30×300, twin jumbo dispensers for cafés and washrooms, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="toilet paper ireland, wholesale toilet paper dublin, jumbo toilet rolls cork, satino prestige toilet paper ireland, wepa bulk pack toilet paper galway, washroom supplies ashbourne, plain toilet paper wholesale, café toilet rolls ireland, jumbo toilet dispenser ireland, paper hygiene ireland"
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
          content="Toilet paper Ireland — Satino Prestige 2-ply 180 sheet rolls wholesale for Dublin café washrooms"
        />
        <meta property="article:published_time" content="2026-12-01" />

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
          <span className="text-slate-900">Toilet Paper Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">1 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Toilet paper Ireland — Satino Prestige 2-ply 180 sheet rolls wholesale for Dublin café washrooms"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={PLY3_IMAGE}
                alt="3-ply toilet paper Ireland — Satino Prestige 150 sheet Eco rolls for Cork restaurant toilets"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WEPA_IMAGE}
                alt="Jumbo toilet rolls Ireland — WEPA Comfort 100 m Eco for Galway hospitality washrooms"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés, restaurants and washrooms cannot run out of toilet paper mid-service.
            PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Paper Hygiene
            </Link>{' '}
            toilet paper — <strong>Satino Prestige sheet rolls</strong>,{' '}
            <strong>WEPA 100 m and Satino 320 m jumbo rolls</strong>, and{' '}
            <strong>WEPA bulk pack sheets</strong> — with tiered case pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when sheet rolls beat jumbo metre stock, when bulk pack sheets make
            sense, how twin jumbo dispensers sit beside the roll lines, and how Dublin, Cork and
            Galway buyers restock washrooms without inventing prices. Facts and list rates come from
            the live plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys toilet paper wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Paper Hygiene toilet paper is warehouse stock for sites that need reliable washroom
            restocking without a print proof:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and coffee shops restocking guest toilets beside the till</li>
            <li>
              Cork and Galway restaurants keeping sheet or jumbo dispensers filled through weekend
              service
            </li>
            <li>Hotel, office and clinic washrooms that prefer long-run jumbo metre rolls</li>
            <li>
              Multi-site groups standardising one toilet-paper format across Ashbourne-supplied
              locations
            </li>
            <li>
              Meath buyers who collect toilet paper with hand towels, gloves and refuse sacks on one
              pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Sheet roll vs jumbo vs bulk pack toilet paper Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match the toilet paper format to the holder or dispenser already on the wall. All lines
            below are plain warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Satino Prestige 2-ply 180 sheet (MT1)</strong> —{' '}
              <Link href={SHEET_2PLY_HREF} className="text-blue-600 hover:underline">
                8×8 rolls per case
              </Link>{' '}
              from <strong>€23.84</strong> ex VAT at 1–3 cases. Standard sheet-count rolls for
              guest toilet holders in cafés and restaurants
            </li>
            <li>
              <strong>Satino Prestige 3-ply 150 sheet Eco (MT1)</strong> —{' '}
              <Link href={SHEET_3PLY_HREF} className="text-blue-600 hover:underline">
                8×8 rolls per case
              </Link>{' '}
              from <strong>€26.95</strong> ex VAT when you want a thicker guest feel on the same
              sheet-roll format
            </li>
            <li>
              <strong>WEPA Comfort 100 m Eco (JT3)</strong> —{' '}
              <Link href={WEPA_100M_HREF} className="text-blue-600 hover:underline">
                24 rolls per case
              </Link>{' '}
              from <strong>€49.23</strong> ex VAT for continuous / jumbo-style metre rolls
            </li>
            <li>
              <strong>Satino Comfort 320 m Jumbo Eco (JT2)</strong> —{' '}
              <Link href={JUMBO_320_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€25.89</strong> ex VAT for long-run jumbo stock on busy floors
            </li>
            <li>
              <strong>WEPA Bulk Pack White (BT1)</strong> —{' '}
              <Link href={BULK_PACK_HREF} className="text-blue-600 hover:underline">
                30×300 sheets per case
              </Link>{' '}
              from <strong>€30.23</strong> ex VAT for folded or bulk-pack dispensers that take
              sheet packs rather than wound rolls
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Most Irish hospitality sites pick one primary format per building: sheet rolls for
            compact guest toilets, jumbo metre rolls for high-traffic corridors, and bulk pack only
            where the dispenser already expects folded sheets. Mixing formats only makes sense when
            different floors already have different hardware fitted.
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
            Choosing 2-ply vs 3-ply sheet rolls and jumbo metre stock
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Sheet rolls and jumbo rolls solve different washroom jobs. The buying decision is holder
            type, ply and metre length:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>2-ply 180 sheet</strong> — more sheets per roll and the lower Satino Prestige
              sheet-roll case rate for everyday café toilets
            </li>
            <li>
              <strong>3-ply 150 sheet Eco</strong> — thicker feel when guest washrooms need a step up
              without changing the MT1 sheet-roll format
            </li>
            <li>
              <strong>100 m WEPA Comfort</strong> — metre-length stock in a 24-roll case for sites
              already on JT3-style continuous dispensers
            </li>
            <li>
              <strong>320 m Satino Jumbo</strong> — fewer rolls per case but much longer metre runs
              for twin jumbo cabinets on busy floors
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Measure the dispenser before you switch formats. A Dublin site that already runs standard
            sheet holders should stay on Satino Prestige rather than forcing a jumbo roll into the
            wrong housing. Cork and Galway multi-site groups often standardise one toilet-paper format
            across locations so spare cases transfer between sites without waste.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BULK_IMAGE}
                alt="Bulk pack toilet paper Ireland — WEPA 30×300 white sheets wholesale for Dublin washrooms"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={DISPENSER_IMAGE}
                alt="Twin jumbo toilet paper dispenser Ireland — black JT2 cabinet wholesale for Cork venues"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Twin jumbo dispensers, bulk pack sheets and companion Paper Hygiene stock
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain toilet paper is <strong>unprinted warehouse stock</strong> — ordered by the case,
            with no artwork proof and no custom-print minimum. That keeps washroom restocking fast
            when a festival weekend empties every holder.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Hardware and companion lines on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Black twin jumbo dispenser (JT2)</strong> —{' '}
              <Link href={DISPENSER_HREF} className="text-blue-600 hover:underline">
                one unit per case
              </Link>{' '}
              from <strong>€25.89</strong> ex VAT when you need a twin jumbo cabinet to match 320 m
              jumbo rolls
            </li>
            <li>
              <strong>Hand towels</strong> — Selpak Z-fold and optic / sensor rolls for the sink
              beside the toilet; see the{' '}
              <Link
                href="/blog/hand-towels-ireland-zfold-optic-roll-buying-guide"
                className="text-blue-600 hover:underline"
              >
                hand towels Ireland Z-fold vs optic guide
              </Link>{' '}
              and{' '}
              <Link href={HAND_TOWEL_HREF} className="text-blue-600 hover:underline">
                Selpak Z-fold towels
              </Link>
            </li>
            <li>
              <strong>Disposable gloves</strong> — nitrile or vinyl for cleaning and food handling;
              see the{' '}
              <Link
                href="/blog/disposable-gloves-ireland-nitrile-vs-vinyl-buying-guide"
                className="text-blue-600 hover:underline"
              >
                disposable gloves Ireland nitrile vs vinyl guide
              </Link>{' '}
              and{' '}
              <Link href={GLOVES_HUB} className="text-blue-600 hover:underline">
                Gloves
              </Link>
            </li>
            <li>
              <strong>Refuse sacks</strong> — black and clear case packs for washroom bins; see the{' '}
              <Link
                href="/blog/refuse-sacks-ireland-buying-guide"
                className="text-blue-600 hover:underline"
              >
                refuse sacks Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={REFUSE_HUB} className="text-blue-600 hover:underline">
                Refuse Sack
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock Satino sheet rolls for guest toilets, jumbo rolls for staff or
            corridor washrooms, and add hand towels plus refuse sacks on the same order — branding
            belongs on napkins and takeaway bags, not on the toilet paper itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of Satino Prestige 2-ply sheet rolls
            for the guest toilet, then adds WEPA bulk pack or jumbo metre rolls if a second dispenser
            type is fitted. Cork and Galway venues with heavier footfall may lean on 100 m or 320 m
            jumbo first. Multi-site groups consolidate toilet paper with{' '}
            <Link href={HAND_TOWEL_HREF} className="text-blue-600 hover:underline">
              hand towels
            </Link>
            , gloves and refuse sacks into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Paper Hygiene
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
            Toilet paper moves as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine sheet or jumbo cases with hand towels or refuse sacks on one
            Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where washroom stockouts show
            — improvising with the wrong roll format or a half-empty bulk pack slows cleaning rounds
            and leaves guests without paper. Plan case counts around your busiest trading days, not
            a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Paper Hygiene toilet paper.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order toilet paper in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Check which holder is fitted — sheet roll, jumbo metre roll or bulk-pack sheets</li>
            <li>Match ply and pack (2-ply 180, 3-ply 150, 100 m, 320 m jumbo or 30×300 bulk)</li>
            <li>Open Paper Hygiene and pick the plain Satino or WEPA SKUs you need</li>
            <li>Add a twin jumbo dispenser if you are switching to JT2 jumbo cabinets</li>
            <li>Add hand towels for the sink beside the toilet if needed</li>
            <li>Add gloves or refuse sacks if one delivery can cover washroom and kitchen</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock toilet paper?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain Satino sheet rolls, WEPA jumbo and bulk pack lines by the case — tiered wholesale
              pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Paper Hygiene →
              </Link>
              <Link
                href={SHEET_2PLY_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Satino 2-Ply Sheet Rolls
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
                q: 'Where can I buy toilet paper wholesale in Ireland?',
                a: 'PrintNPack stocks plain Paper Hygiene toilet paper — Satino Prestige sheet rolls, WEPA 100 m and Satino 320 m jumbo rolls, WEPA bulk pack sheets, and twin jumbo dispensers — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between sheet roll, jumbo and bulk pack toilet paper?',
                a: 'Sheet rolls such as Satino Prestige 2-ply 180 or 3-ply 150 suit standard guest holders. Jumbo metre rolls (WEPA 100 m or Satino 320 m) suit high-traffic jumbo dispensers. Bulk pack WEPA 30×300 sheets suit folded or bulk-pack dispensers.',
              },
              {
                q: 'Should I buy 2-ply or 3-ply toilet paper for Irish cafés?',
                a: 'Choose 2-ply 180 sheet rolls for a longer sheet count at a lower case rate. Choose 3-ply 150 sheet Eco when guest toilets need a thicker feel. Match the format to the holder already fitted.',
              },
              {
                q: 'How does toilet paper pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: Satino Prestige 2-ply from €23.84, 3-ply Eco from €26.95, WEPA 100 m from €49.23, Satino 320 m jumbo from €25.89, WEPA bulk pack from €30.23, twin jumbo dispenser from €25.89. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver toilet paper to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Paper Hygiene toilet paper to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/hand-towels-ireland-zfold-optic-roll-buying-guide',
              src: HAND_TOWEL_IMAGE,
              title: 'Hand Towels Ireland: Z-Fold vs Optic Roll Buying Guide',
            },
            {
              href: '/blog/disposable-gloves-ireland-nitrile-vs-vinyl-buying-guide',
              src: GLOVES_IMAGE,
              title: 'Disposable Gloves Ireland: Nitrile vs Vinyl Buying Guide',
            },
            {
              href: '/blog/refuse-sacks-ireland-buying-guide',
              src: REFUSE_IMAGE,
              title: 'Refuse Sacks Ireland: Wholesale Buying Guide',
            },
            {
              href: '/blog/plain-packaging-wholesale-ireland',
              src: '/images/plain-packaging/110026.webp',
              title: 'Plain Packaging Wholesale Ireland: Catering Supplies Guide',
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
