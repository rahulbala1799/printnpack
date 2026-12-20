import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/hand-wash-washing-up-liquid-ireland-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Chemicals';
const HAND_WASH_HREF =
  '/plain-packaging/dymapink-hand-wash-soap-2x5l-121533';
const WASHING_UP_HREF =
  '/plain-packaging/kind-active-washing-up-liquid-2x5lt-120859941';
const GEL_HREF =
  '/plain-packaging/wepa-disinfectant-gel-6-x-700-ml-210034';
const DISPENSER_HREF =
  '/plain-packaging/clear-vu-soap-dispenser-small-900ml-210004';
const BLEACH_HREF = '/plain-packaging/selden-standard-bleach-2x5l-121515';
const SPRAY_HUB =
  '/blog/spray-wipe-cleaners-ireland-hard-surface-glass-buying-guide';
const CLOTHS_HUB = '/plain-packaging?category=Wipes%2C+Cloths%2C+Pads';
const PPE_HUB = '/plain-packaging?category=PPE';
const PAPER_HYGIENE_HUB = '/plain-packaging?category=Paper+Hygiene';

const HERO_IMAGE = '/images/plain-packaging/121533.webp';
const WASHING_UP_IMAGE = '/images/plain-packaging/120859941.webp';
const GEL_IMAGE = '/images/plain-packaging/210034.webp';
const DISPENSER_IMAGE = '/images/plain-packaging/210004.webp';
const BLEACH_IMAGE = '/images/plain-packaging/121515.webp';
const SPRAY_IMAGE = '/images/plain-packaging/120853.webp';
const CLOTHS_IMAGE = '/images/plain-packaging/12206.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';
const APRONS_IMAGE = '/images/plain-packaging/2000642H.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Hand Wash & Washing-Up Liquid Ireland: Bulk Soap vs Disinfectant Gel Buying Guide',
  description:
    'How to buy plain hand wash soap, washing-up liquid, disinfectant gel and soap dispensers in Ireland — DYMAPINK 2×5L, Kind Active 2×5L, WEPA 6×700ml and CLEAR VU 900ml — with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-20',
  dateModified: '2026-12-20',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy hand wash and washing-up liquid wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Chemicals warehouse lines including DYMAPINK Hand Wash Soap (2×5L), Kind Active Washing Up Liquid (2×5L), WEPA Disinfectant gel (6×700ml) and CLEAR VU Soap Dispenser (900ml), with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between hand wash soap, washing-up liquid and disinfectant gel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'DYMAPINK Hand Wash Soap (2×5L) from €24.13 ex VAT at 1–3 cases is bulk refill soap for staff and guest sinks. Kind Active Washing Up Liquid (2×5L) from €25.74 is for sinks and ware washing, not hand basins. WEPA Disinfectant gel (6×700ml) from €53.37 sits at till points and entrances where a quick gel top-up is needed between proper hand washes. Pair DYMAPINK with a CLEAR VU 900ml dispenser from €31.09 when you want a clear refill unit on the wall.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does hand wash and washing-up liquid pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: DYMAPINK hand wash from €24.13, Kind Active washing-up liquid from €25.74, WEPA disinfectant gel from €53.37 and CLEAR VU soap dispenser from €31.09. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I also buy bleach or Spray & Wipe with hand hygiene chemicals?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes for many Irish sites. Selden Standard Bleach (2×5L) from €16.32 covers washroom sanitising that soap alone does not, while Spray & Wipe hard surface, glass and steel sprays cover counters and appliances. Restock hand wash, washing-up liquid, gel, bleach and sprays on the same Ashbourne Chemicals order.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver hand wash and washing-up liquid to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Chemicals stock including hand wash, washing-up liquid, disinfectant gel and soap dispensers to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Hand Wash & Washing-Up Liquid Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'DYMAPINK Hand Wash Soap',
    pack: '2×5L',
    fromPrice: '€24.13',
    use: 'Staff and guest sink refill soap',
  },
  {
    product: 'Kind Active Washing Up Liquid',
    pack: '2×5L',
    fromPrice: '€25.74',
    use: 'Sink and ware-washing detergent',
  },
  {
    product: 'WEPA Disinfectant gel',
    pack: '6×700ml',
    fromPrice: '€53.37',
    use: 'Till, entrance and quick gel top-ups',
  },
  {
    product: 'CLEAR VU Soap Dispenser',
    pack: '900ml',
    fromPrice: '€31.09',
    use: 'Clear wall dispenser for bulk soap',
  },
  {
    product: 'Selden Standard Bleach',
    pack: '2×5L',
    fromPrice: '€16.32',
    use: 'Washroom sanitising beside soap',
  },
];

export default function HandWashWashingUpLiquidIrelandBuyingGuide() {
  const title =
    'Hand Wash & Washing-Up Liquid Ireland: Bulk Soap vs Disinfectant Gel Buying Guide';
  const description =
    'Buy hand wash and washing-up liquid in Ireland with confidence — DYMAPINK 2×5L from €24.13 ex VAT, Kind Active 2×5L from €25.74, WEPA gel 6×700ml from €53.37, CLEAR VU 900ml dispenser from €31.09, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="hand wash soap wholesale ireland, washing up liquid dublin, disinfectant gel cork, soap dispenser galway, catering chemicals ashbourne, DYMAPINK hand wash ireland, Kind Active washing up liquid, WEPA disinfectant gel ireland, café hand hygiene wholesale ireland, plain chemicals wholesale ireland"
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
          content="DYMAPINK hand wash soap Ireland — 2×5L wholesale for Dublin café sinks"
        />
        <meta property="article:published_time" content="2026-12-20" />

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
          <span className="text-slate-900">Hand Wash &amp; Washing-Up Liquid Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">20 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Hand Wash &amp; Washing-Up Liquid Ireland: Bulk Soap vs Disinfectant Gel Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="DYMAPINK hand wash soap Ireland — 2×5L wholesale for Dublin café sinks"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WASHING_UP_IMAGE}
                alt="Kind Active washing-up liquid Ireland — 2×5L wholesale for Cork kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={GEL_IMAGE}
                alt="WEPA disinfectant gel Ireland — 6×700ml wholesale for Galway till points"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés and kitchens run through hand soap and sink detergent every service — and
            the till gel bottle empties just as fast on a busy Saturday. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Chemicals
            </Link>{' '}
            warehouse lines, including <strong>DYMAPINK Hand Wash Soap (2×5L)</strong>,{' '}
            <strong>Kind Active Washing Up Liquid (2×5L)</strong>,{' '}
            <strong>WEPA Disinfectant gel (6×700ml)</strong> and a{' '}
            <strong>CLEAR VU Soap Dispenser (900ml)</strong>, with tiered pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers which SKU belongs on the hand basin, which belongs at the washing-up
            sink, when gel sits beside soap rather than replacing it, how the 900ml dispenser pairs
            with bulk soap, and how hand hygiene restocks with bleach, Spray &amp; Wipe, cloths and
            hand towels on one wholesale order. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys hand wash and washing-up liquid wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Bulk soap and detergent are warehouse stock for sites that refill dispensers and sinks by
            the litre, not the supermarket bottle:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin cafés and coffee shops keeping staff sinks and guest washrooms topped up between
              rushes
            </li>
            <li>
              Cork and Galway restaurants running hand basins beside the pass and a dedicated
              washing-up sink after service
            </li>
            <li>
              Hotel, office and clinic cleaners who restock 5L soap and detergent by the case, not
              single bottles from a retail aisle
            </li>
            <li>
              Multi-site groups standardising hand wash, washing-up liquid and gel SKUs across
              Ashbourne-supplied locations
            </li>
            <li>
              Meath buyers who collect hand hygiene chemicals with bleach, cloths, PPE and hand towels
              on one pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Hand wash vs washing-up liquid vs disinfectant gel Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match each chemical to the job. The core plain Chemicals lines below are warehouse stock
            with clear pack formats:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Hand wash soap (2×5L)</strong> —{' '}
              <Link href={HAND_WASH_HREF} className="text-blue-600 hover:underline">
                DYMAPINK Hand Wash Soap (2×5L)
              </Link>{' '}
              from <strong>€24.13</strong> ex VAT at 1–3 cases for staff and guest sink refill soap
            </li>
            <li>
              <strong>Washing-up liquid (2×5L)</strong> —{' '}
              <Link href={WASHING_UP_HREF} className="text-blue-600 hover:underline">
                Kind Active Washing Up Liquid (2×5L)
              </Link>{' '}
              from <strong>€25.74</strong> ex VAT for sinks and ware washing — keep it off the hand
              basin
            </li>
            <li>
              <strong>Disinfectant gel (6×700ml)</strong> —{' '}
              <Link href={GEL_HREF} className="text-blue-600 hover:underline">
                WEPA Disinfectant gel 6×700ml
              </Link>{' '}
              from <strong>€53.37</strong> ex VAT for till points, entrances and quick top-ups between
              proper hand washes
            </li>
            <li>
              <strong>Soap dispenser (900ml)</strong> —{' '}
              <Link href={DISPENSER_HREF} className="text-blue-600 hover:underline">
                CLEAR VU Soap Dispenser Small 900ml
              </Link>{' '}
              from <strong>€31.09</strong> ex VAT when you want a clear wall unit fed from bulk soap
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A single-site Dublin café often starts on DYMAPINK plus Kind Active, then adds WEPA gel at
            the till and a CLEAR VU dispenser on the guest washroom wall. Cork and Galway kitchens with
            heavier dish loads lean harder on the 2×5L washing-up cases; front-of-house still needs the
            hand wash line so staff never tip detergent into a hand basin mid-service. Label the store
            shelf clearly — pink hand wash, washing-up liquid and gel are not interchangeable.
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
            Pairing bulk soap with a CLEAR VU dispenser
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Bulk 5L soap only helps if staff can refill a dispenser without mess. The{' '}
            <Link href={DISPENSER_HREF} className="text-blue-600 hover:underline">
              CLEAR VU Soap Dispenser Small 900ml
            </Link>{' '}
            from <strong>€31.09</strong> ex VAT at 1–3 cases is the clear wall unit many Irish sites
            put beside the basin:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              Mount one CLEAR VU unit per staff sink and guest washroom, then refill from DYMAPINK
              2×5L cases
            </li>
            <li>
              Keep Kind Active washing-up liquid on the sink ledge or under-sink store — not in the
              hand-soap dispenser
            </li>
            <li>
              Put WEPA gel bottles at the till, entrance or pass where a quick gel top-up is faster
              than a full wash
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites order one or two dispensers with the first hand-wash case, then reorder
            soap and gel by the case while the CLEAR VU hardware stays on the wall for years.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={DISPENSER_IMAGE}
                alt="CLEAR VU soap dispenser Ireland — 900ml wholesale for Dublin washrooms"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BLEACH_IMAGE}
                alt="Selden Standard Bleach Ireland — 2×5L wholesale beside hand wash for Cork kitchens"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Bleach and Spray &amp; Wipe beside the soap shelf
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Hand wash and washing-up liquid cover sinks. Two neighbouring Chemicals lanes cover the
            jobs soap does not:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Selden Standard Bleach (2×5L)</strong> —{' '}
              <Link href={BLEACH_HREF} className="text-blue-600 hover:underline">
                Selden Standard Bleach
              </Link>{' '}
              from <strong>€16.32</strong> ex VAT at 1–3 cases for washroom and heavy sanitising
              top-ups that soap alone cannot replace
            </li>
            <li>
              <strong>Spray &amp; Wipe cleaners</strong> — hard surface, glass and stainless steel
              sprays for counters and appliances; see the{' '}
              <Link href={SPRAY_HUB} className="text-blue-600 hover:underline">
                Spray &amp; Wipe cleaners Ireland buying guide
              </Link>{' '}
              so staff never use washing-up liquid as a surface spray
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites put hand wash and gel on the washroom trolley, washing-up liquid under
            the sink, bleach in the back store, and Spray &amp; Wipe on the front-of-house cleaning
            trolley — then restock every Chemicals SKU from Ashbourne on the same order.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Hand hygiene vs cloths, PPE and hand towels
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain hand wash, washing-up liquid and gel are <strong>unprinted warehouse stock</strong>{' '}
            — ordered by the case, with no artwork proof and no custom-print minimum. That keeps
            hygiene restocking fast when a busy weekend empties every dispenser.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other formats cover the wipe and washroom jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Cleaning cloths</strong> — colour-coded Envirolite folds for wipe-downs; see
              the{' '}
              <Link
                href="/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide"
                className="text-blue-600 hover:underline"
              >
                Envirolite cleaning cloths Ireland colour guide
              </Link>{' '}
              and{' '}
              <Link href={CLOTHS_HUB} className="text-blue-600 hover:underline">
                Wipes, Cloths, Pads
              </Link>
            </li>
            <li>
              <strong>Disposable aprons &amp; hairnets</strong> — blue or white PPE for prep floors;
              see the{' '}
              <Link
                href="/blog/disposable-aprons-hairnets-ireland-blue-white-buying-guide"
                className="text-blue-600 hover:underline"
              >
                disposable aprons &amp; hairnets Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={PPE_HUB} className="text-blue-600 hover:underline">
                PPE
              </Link>
            </li>
            <li>
              <strong>Hand towels</strong> — Z-fold sheets and optic / sensor rolls for guest
              washrooms; see the{' '}
              <Link
                href="/blog/hand-towels-ireland-zfold-optic-roll-buying-guide"
                className="text-blue-600 hover:underline"
              >
                hand towels Ireland Z-fold vs optic guide
              </Link>{' '}
              and{' '}
              <Link href={PAPER_HYGIENE_HUB} className="text-blue-600 hover:underline">
                Paper Hygiene
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock DYMAPINK and Kind Active for sinks, WEPA gel for till points,
            Envirolite cloths for the wipe itself, aprons for prep, and hand towels for guest toilets
            — branding belongs on napkins and takeaway bags, not on the cleaning chemical.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of DYMAPINK and Kind Active, then adds
            WEPA gel and a CLEAR VU dispenser when guest washrooms and till points need a fixed
            setup. Cork and Galway venues with heavier service may lean on higher case tiers sooner,
            or consolidate hand hygiene with{' '}
            <Link href={BLEACH_HREF} className="text-blue-600 hover:underline">
              bleach
            </Link>
            , Spray &amp; Wipe, cloths and PPE into higher tiers on one Ashbourne order. Published
            10+ case list rates step hand wash to <strong>€18.63</strong>, washing-up liquid to{' '}
            <strong>€19.87</strong>, disinfectant gel to <strong>€41.20</strong> and the CLEAR VU
            dispenser to <strong>€24.00</strong> ex VAT.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Chemicals
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Hand wash,
            washing-up liquid, gel and dispensers move as warehouse stock, not made-to-print jobs.
            Local buyers who can collect often combine soap and detergent cases with bleach, Spray
            &amp; Wipe or Envirolite cloths on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where dispensers run dry —
            improvising with washing-up liquid in a hand basin or an empty till gel bottle slows
            service and looks unprofessional. Plan case counts around your busiest trading days, not
            a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Chemicals stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order hand wash and washing-up liquid in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>List every hand basin, washing-up sink, till and entrance that needs soap or gel</li>
            <li>Pick DYMAPINK hand wash for basins and Kind Active for the washing-up sink</li>
            <li>Add WEPA disinfectant gel where quick top-ups matter more than a full wash</li>
            <li>Add a CLEAR VU 900ml dispenser if guest or staff washrooms need a wall unit</li>
            <li>Open Chemicals and add the plain SKUs you need</li>
            <li>Match case packs — 2×5L for soap and detergent, 6×700ml for gel, 900ml for dispensers</li>
            <li>Add bleach, Spray &amp; Wipe, cloths, PPE or hand towels if one delivery can cover hygiene</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock hand wash and washing-up liquid?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain bulk soap, detergent, disinfectant gel and dispensers by the case — tiered
              wholesale pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Chemicals →
              </Link>
              <Link
                href={HAND_WASH_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View DYMAPINK Hand Wash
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
                q: 'Where can I buy hand wash and washing-up liquid wholesale in Ireland?',
                a: 'PrintNPack stocks plain DYMAPINK Hand Wash Soap (2×5L), Kind Active Washing Up Liquid (2×5L), WEPA Disinfectant gel (6×700ml) and CLEAR VU Soap Dispenser (900ml) under Chemicals, with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between hand wash soap, washing-up liquid and disinfectant gel?',
                a: 'DYMAPINK hand wash from €24.13 ex VAT at 1–3 cases is bulk refill soap for sinks. Kind Active washing-up liquid from €25.74 is for ware washing, not hand basins. WEPA gel from €53.37 is for till and entrance top-ups between proper hand washes. Pair DYMAPINK with a CLEAR VU 900ml dispenser from €31.09 when you want a clear wall unit.',
              },
              {
                q: 'Should I also buy bleach or Spray & Wipe with hand hygiene chemicals?',
                a: 'Yes for many Irish sites. Selden Standard Bleach (2×5L) from €16.32 covers washroom sanitising that soap alone does not, while Spray & Wipe lines cover counters and appliances. Restock them on the same Ashbourne Chemicals order.',
              },
              {
                q: 'How does hand wash and washing-up liquid pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: DYMAPINK from €24.13, Kind Active from €25.74, WEPA gel from €53.37 and CLEAR VU dispenser from €31.09. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver hand wash and washing-up liquid to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Chemicals stock to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: SPRAY_HUB,
              src: SPRAY_IMAGE,
              title:
                'Spray & Wipe Cleaners Ireland: Hard Surface vs Glass & Stainless Steel Buying Guide',
            },
            {
              href: '/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide',
              src: CLOTHS_IMAGE,
              title: 'Envirolite Cleaning Cloths Ireland: Colour Buying Guide',
            },
            {
              href: '/blog/hand-towels-ireland-zfold-optic-roll-buying-guide',
              src: HAND_TOWEL_IMAGE,
              title: 'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
            },
            {
              href: '/blog/disposable-aprons-hairnets-ireland-blue-white-buying-guide',
              src: APRONS_IMAGE,
              title: 'Disposable Aprons & Hairnets Ireland: Blue vs White Buying Guide',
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
