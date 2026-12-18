import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/spray-wipe-cleaners-ireland-hard-surface-glass-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Chemicals';
const HARD_SURFACE_HREF =
  '/plain-packaging/spray-wipe-hard-surface-cleaner-t001-6x750ml-120853';
const GLASS_HREF =
  '/plain-packaging/spray-wipe-glass-vdu-cleaner-t006-6x750ml-120854';
const STEEL_HREF =
  '/plain-packaging/stainless-steel-polish-t008-6x750ml-120856';
const BLEACH_HREF = '/plain-packaging/selden-standard-bleach-2x5l-121515';
const FLOOR_HREF =
  '/plain-packaging/floor-care-multi-purpose-cleaner-2x5l-210001';
const CLOTHS_HUB = '/plain-packaging?category=Wipes%2C+Cloths%2C+Pads';
const PPE_HUB = '/plain-packaging?category=PPE';
const PAPER_HYGIENE_HUB = '/plain-packaging?category=Paper+Hygiene';

const HERO_IMAGE = '/images/plain-packaging/120853.webp';
const GLASS_IMAGE = '/images/plain-packaging/120854.webp';
const STEEL_IMAGE = '/images/plain-packaging/120856.webp';
const BLEACH_IMAGE = '/images/plain-packaging/121515.webp';
const FLOOR_IMAGE = '/images/plain-packaging/210001.webp';
const CLOTHS_IMAGE = '/images/plain-packaging/12206.webp';
const APRONS_IMAGE = '/images/plain-packaging/2000642H.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Spray & Wipe Cleaners Ireland: Hard Surface vs Glass & Stainless Steel Buying Guide',
  description:
    'How to buy plain Spray & Wipe cleaners in Ireland — hard surface T001, glass & VDU T006 and stainless steel polish T008 in 6×750ml cases, plus bleach and floor care, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-18',
  dateModified: '2026-12-18',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy Spray & Wipe cleaners wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Chemicals warehouse lines including Spray & Wipe Hard Surface Cleaner (T001) 6×750ml, Spray & Wipe Glass & VDU Cleaner (T006) 6×750ml and Stainless Steel Polish (T008) 6×750ml, with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between hard surface, glass and stainless steel Spray & Wipe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hard surface T001 is the everyday counter and equipment spray in a 6×750ml case from €17.70 ex VAT at 1–3 cases. Glass & VDU T006 is formulated for glass and screens in the same 6×750ml pack from €18.98. Stainless steel polish T008 is the dedicated steel finish line from €23.32. Many Irish kitchens stock hard surface plus glass, and add steel polish where appliances and counters need a dedicated finish.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does Spray & Wipe cleaner pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: hard surface T001 from €17.70, glass & VDU T006 from €18.98, stainless steel polish T008 from €23.32, Selden bleach from €16.32 and Floor Care from €22.11. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I also buy bleach and floor cleaner with Spray & Wipe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes for many Irish sites. Selden Standard Bleach (2×5L) from €16.32 ex VAT covers washroom and heavy sanitising jobs, while Floor Care multi-purpose cleaner (2×5L) from €22.11 covers floors that spray bottles do not. Pair them with Envirolite cloths and hand towels on the same Ashbourne restock.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver Spray & Wipe cleaners to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Chemicals stock including Spray & Wipe, bleach and floor care to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Spray & Wipe Cleaners Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'Hard surface cleaner (T001)',
    pack: '6×750ml',
    fromPrice: '€17.70',
    use: 'Counters, prep tables and everyday hard surfaces',
  },
  {
    product: 'Glass & VDU cleaner (T006)',
    pack: '6×750ml',
    fromPrice: '€18.98',
    use: 'Windows, display glass and screen wipe-downs',
  },
  {
    product: 'Stainless steel polish (T008)',
    pack: '6×750ml',
    fromPrice: '€23.32',
    use: 'Steel appliances, counters and kitchen finishes',
  },
  {
    product: 'Selden Standard Bleach',
    pack: '2×5L',
    fromPrice: '€16.32',
    use: 'Washroom and heavy sanitising top-ups',
  },
  {
    product: 'Floor Care multi-purpose',
    pack: '2×5L',
    fromPrice: '€22.11',
    use: 'Floor mopping that spray bottles do not cover',
  },
];

export default function SprayWipeCleanersIrelandHardSurfaceGlassBuyingGuide() {
  const title =
    'Spray & Wipe Cleaners Ireland: Hard Surface vs Glass & Stainless Steel Buying Guide';
  const description =
    'Buy Spray & Wipe cleaners in Ireland with confidence — hard surface T001 from €17.70 ex VAT, glass & VDU T006 from €18.98, stainless steel polish T008 from €23.32, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="spray and wipe cleaners ireland, hard surface cleaner wholesale dublin, glass cleaner cork, stainless steel polish galway, catering chemicals ashbourne, spray wipe T001 ireland, kitchen cleaner wholesale ireland, bleach floor care ireland, café cleaning chemicals ireland, plain chemicals wholesale ireland"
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
          content="Spray & Wipe hard surface cleaner Ireland — 6×750ml wholesale for Dublin cafés"
        />
        <meta property="article:published_time" content="2026-12-18" />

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
          <span className="text-slate-900">Spray &amp; Wipe Cleaners Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">18 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Spray &amp; Wipe Cleaners Ireland: Hard Surface vs Glass &amp; Stainless Steel Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Spray & Wipe hard surface cleaner Ireland — T001 6×750ml wholesale for Dublin cafés"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={GLASS_IMAGE}
                alt="Spray & Wipe glass cleaner Ireland — T006 6×750ml wholesale for Cork kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={STEEL_IMAGE}
                alt="Stainless steel polish Ireland — T008 6×750ml wholesale for Galway restaurants"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés and kitchens need ready-to-use sprays that match the surface — not one
            mystery bottle for every job. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Chemicals
            </Link>{' '}
            warehouse lines, including <strong>Spray &amp; Wipe Hard Surface Cleaner (T001)</strong>,{' '}
            <strong>Glass &amp; VDU Cleaner (T006)</strong> and{' '}
            <strong>Stainless Steel Polish (T008)</strong> in <strong>6×750ml</strong> cases, with
            tiered pricing and delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers which Spray &amp; Wipe SKU to put on counters, glass and steel, how
            bleach and floor care sit beside the spray bottles, how case packs and volume tiers land
            for Dublin, Cork and Galway buyers, and how chemicals restock with cloths, aprons and
            hand towels on one wholesale order. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys Spray &amp; Wipe cleaners wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Ready-to-use spray bottles are warehouse stock for sites that wipe down between services
            without mixing concentrates on the floor:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin cafés and coffee shops clearing counters, pastry cases and till glass between
              rushes
            </li>
            <li>
              Cork and Galway restaurants keeping steel appliances and glass partitions streak-free
              through evening service
            </li>
            <li>
              Hotel, office and clinic cleaners who restock 750ml sprays by the case, not the single
              bottle from a supermarket aisle
            </li>
            <li>
              Multi-site groups standardising hard surface, glass and steel SKUs across
              Ashbourne-supplied locations
            </li>
            <li>
              Meath buyers who collect Spray &amp; Wipe with bleach, floor care, cloths and PPE on
              one pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Hard surface vs glass vs stainless steel Spray &amp; Wipe Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match each spray to the surface you wipe most. All three Spray &amp; Wipe lines below are
            plain Chemicals warehouse stock in the same <strong>6×750ml</strong> case format:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Hard surface (T001)</strong> —{' '}
              <Link href={HARD_SURFACE_HREF} className="text-blue-600 hover:underline">
                Spray &amp; Wipe Hard Surface Cleaner (T001) 6×750ml
              </Link>{' '}
              from <strong>€17.70</strong> ex VAT at 1–3 cases for counters, prep tables and everyday
              hard surfaces
            </li>
            <li>
              <strong>Glass &amp; VDU (T006)</strong> —{' '}
              <Link href={GLASS_HREF} className="text-blue-600 hover:underline">
                Spray &amp; Wipe Glass &amp; VDU Cleaner (T006) 6×750ml
              </Link>{' '}
              from <strong>€18.98</strong> ex VAT for windows, display glass and screen wipe-downs
            </li>
            <li>
              <strong>Stainless steel polish (T008)</strong> —{' '}
              <Link href={STEEL_HREF} className="text-blue-600 hover:underline">
                Stainless Steel Polish (T008) 6×750ml
              </Link>{' '}
              from <strong>€23.32</strong> ex VAT for steel appliances, counters and kitchen finishes
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A single-site Dublin café often starts on hard surface plus glass. Cork and Galway kitchens
            with steel passthroughs, fridge doors and prep benches usually add T008 so staff stop using
            the general spray on polished steel. Label the bottles clearly so the wrong cleaner never
            lands on glass or food-contact steel mid-service.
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
            Bleach and floor care beside the spray bottles
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Spray &amp; Wipe covers the surfaces you wipe by hand. Two bulk Chemicals lines cover the
            jobs that need a larger pack:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Selden Standard Bleach (2×5L)</strong> —{' '}
              <Link href={BLEACH_HREF} className="text-blue-600 hover:underline">
                Selden Standard Bleach
              </Link>{' '}
              from <strong>€16.32</strong> ex VAT at 1–3 cases for washroom and heavy sanitising
              top-ups that a 750ml spray cannot replace
            </li>
            <li>
              <strong>Floor Care multi-purpose cleaner (2×5L)</strong> —{' '}
              <Link href={FLOOR_HREF} className="text-blue-600 hover:underline">
                Floor Care multi-purpose cleaner
              </Link>{' '}
              from <strong>€22.11</strong> ex VAT for mopping floors after service — keep it off the
              Spray &amp; Wipe shelf so staff do not confuse bottles
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites put hard surface and glass sprays on the front-of-house cleaning trolley,
            steel polish by the kitchen appliances, and bleach plus floor care in the back store —
            then restock all five SKUs from Ashbourne on the same Chemicals order.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BLEACH_IMAGE}
                alt="Selden Standard Bleach Ireland — 2×5L wholesale for Dublin washrooms"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FLOOR_IMAGE}
                alt="Floor Care multi-purpose cleaner Ireland — 2×5L wholesale for Cork kitchens"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Spray cleaners vs cloths, PPE and hand towels
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain Spray &amp; Wipe chemicals are <strong>unprinted warehouse stock</strong> — ordered
            by the case, with no artwork proof and no custom-print minimum. That keeps hygiene
            restocking fast when a busy weekend empties every spray bottle.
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
            Many Irish sites stock Spray &amp; Wipe for surfaces, Envirolite cloths for the wipe
            itself, aprons for prep, and hand towels for guest toilets — branding belongs on napkins
            and takeaway bags, not on the cleaning chemical.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of hard surface and glass, then adds
            stainless steel polish when appliances show finger marks. Cork and Galway venues with
            heavier service may lean on higher case tiers sooner, or consolidate Spray &amp; Wipe with{' '}
            <Link href={BLEACH_HREF} className="text-blue-600 hover:underline">
              bleach
            </Link>
            ,{' '}
            <Link href={FLOOR_HREF} className="text-blue-600 hover:underline">
              floor care
            </Link>
            , cloths and PPE into higher tiers on one Ashbourne order. Published 10+ case list rates
            step hard surface to <strong>€13.67</strong>, glass to <strong>€14.65</strong> and
            stainless steel polish to <strong>€18.00</strong> ex VAT.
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
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Spray &amp;
            Wipe chemicals move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine hard surface, glass and steel cases with bleach, floor care or
            Envirolite cloths on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where spray bottles run dry —
            improvising with the wrong cleaner on glass or steel slows service and leaves streaks
            customers notice. Plan case counts around your busiest trading days, not a quiet midweek
            average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Chemicals stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order Spray &amp; Wipe cleaners in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>List the surfaces you wipe most — counters, glass, steel, floors and washrooms</li>
            <li>Pick hard surface T001, glass &amp; VDU T006 and/or stainless steel polish T008</li>
            <li>Add Selden bleach and Floor Care if washrooms and floors need bulk packs</li>
            <li>Open Chemicals and add the plain SKUs you need</li>
            <li>Match case packs — 6×750ml for Spray &amp; Wipe lines, 2×5L for bleach and floor care</li>
            <li>Add Envirolite cloths, PPE or hand towels if one delivery can cover hygiene</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock Spray &amp; Wipe cleaners?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain hard surface, glass and stainless steel sprays by the case — tiered wholesale
              pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Chemicals →
              </Link>
              <Link
                href={HARD_SURFACE_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Hard Surface T001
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
                q: 'Where can I buy Spray & Wipe cleaners wholesale in Ireland?',
                a: 'PrintNPack stocks plain Spray & Wipe Hard Surface Cleaner (T001), Glass & VDU Cleaner (T006) and Stainless Steel Polish (T008) under Chemicals, with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between hard surface, glass and stainless steel Spray & Wipe?',
                a: 'Hard surface T001 is the everyday counter spray from €17.70 ex VAT at 1–3 cases. Glass & VDU T006 is for glass and screens from €18.98. Stainless steel polish T008 is the dedicated steel finish line from €23.32. Many Irish kitchens stock hard surface plus glass, and add steel polish where appliances need a dedicated finish.',
              },
              {
                q: 'Should I also buy bleach and floor cleaner with Spray & Wipe?',
                a: 'Yes for many Irish sites. Selden Standard Bleach (2×5L) from €16.32 covers washroom and heavy sanitising jobs, while Floor Care multi-purpose cleaner (2×5L) from €22.11 covers floors that spray bottles do not.',
              },
              {
                q: 'How does Spray & Wipe cleaner pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: hard surface from €17.70, glass from €18.98, stainless steel polish from €23.32, bleach from €16.32 and Floor Care from €22.11. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver Spray & Wipe cleaners to Dublin, Cork and Galway?',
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
              href: '/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide',
              src: CLOTHS_IMAGE,
              title: 'Envirolite Cleaning Cloths Ireland: Colour Buying Guide',
            },
            {
              href: '/blog/disposable-aprons-hairnets-ireland-blue-white-buying-guide',
              src: APRONS_IMAGE,
              title: 'Disposable Aprons & Hairnets Ireland: Blue vs White Buying Guide',
            },
            {
              href: '/blog/hand-towels-ireland-zfold-optic-roll-buying-guide',
              src: HAND_TOWEL_IMAGE,
              title: 'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
            },
            {
              href: '/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide',
              src: '/images/plain-packaging/130013.webp',
              title: 'Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Buying Guide',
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
