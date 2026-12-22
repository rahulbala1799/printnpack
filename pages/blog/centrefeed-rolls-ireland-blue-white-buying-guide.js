import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/centrefeed-rolls-ireland-blue-white-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Paper+Hygiene';
const BLUE_120_HREF =
  '/plain-packaging/logic8-120m-blue-centrefeed-roll-lt16-l8cfb120';
const BLUE_150_HREF =
  '/plain-packaging/logic8-150m-blue-centrefeed-roll-lt16-l8cfb150';
const BLUE_400_HREF =
  '/plain-packaging/logic8-400-sheet-blue-centrefeed-roll-lt16-l8cfb400';
const WHITE_150_HREF =
  '/plain-packaging/logic8-150m-white-centrefeed-roll-lt16-l8cfw150';
const WHITE_400_HREF =
  '/plain-packaging/logic8-400-sheet-white-centrefeed-roll-lt16-l8cfw400';
const DISPENSER_HREF =
  '/plain-packaging/white-centrefeed-dispenser-lt11-210082';
const HAND_TOWELS_HUB =
  '/blog/hand-towels-ireland-zfold-optic-roll-buying-guide';
const TOILET_PAPER_HUB =
  '/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide';
const CLOTHS_HUB = '/plain-packaging?category=Wipes%2C+Cloths%2C+Pads';
const CHEMICALS_HUB = '/plain-packaging?category=Chemicals';

const HERO_IMAGE = '/images/plain-packaging/L8CFB150.webp';
const BLUE_120_IMAGE = '/images/plain-packaging/L8CFB120.webp';
const BLUE_400_IMAGE = '/images/plain-packaging/L8CFB400.webp';
const WHITE_150_IMAGE = '/images/plain-packaging/L8CFW150.webp';
const WHITE_400_IMAGE = '/images/plain-packaging/L8CFW400.webp';
const DISPENSER_IMAGE = '/images/plain-packaging/210082.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';
const TOILET_IMAGE = '/images/plain-packaging/130013.webp';
const CLOTHS_IMAGE = '/images/plain-packaging/12206.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Centrefeed Rolls Ireland: Blue vs White Metre & Sheet Wholesale Buying Guide',
  description:
    'How to buy plain Logic8 centrefeed rolls in Ireland — blue 120m and 150m, white 150m, 400-sheet blue and white packs, plus the white LT1 dispenser — with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy centrefeed rolls wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Paper Hygiene Logic8 centrefeed rolls — blue 120m and 150m, white 150m, 400-sheet blue and white packs, plus a white LT1 centrefeed dispenser — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between blue and white centrefeed rolls?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Blue Logic8 centrefeed rolls are the kitchen and prep standard — colour-coded for food areas so staff do not mix washroom stock with food wipe-downs. White Logic8 centrefeed rolls suit guest-facing washrooms and front-of-house wipe stations where a cleaner look matters. Both fit the same LT1 centrefeed dispenser family.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy metre-length or 400-sheet centrefeed rolls?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose metre-length rolls (120m blue, 150m blue or 150m white) when the dispenser feeds continuous centrefeed paper and you want longer runs between changes. Choose 400-sheet blue or white packs when your site prefers sheet-count stock for tighter cost control or lighter traffic. Match the pack type to the dispenser already fitted.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does centrefeed roll pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: Logic8 120m blue from €16.39, 150m blue from €18.86, 400-sheet blue from €12.40, 150m white from €20.21, 400-sheet white from €13.78 and the white LT1 dispenser from €26.77. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver centrefeed rolls to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Paper Hygiene centrefeed rolls and dispensers to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Centrefeed Rolls Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'Logic8 120m blue',
    pack: '6 rolls',
    fromPrice: '€16.39',
    use: 'Kitchen and prep wipe-downs needing shorter metre runs',
  },
  {
    size: 'Logic8 150m blue',
    pack: '6 rolls',
    fromPrice: '€18.86',
    use: 'Busy café and restaurant kitchens with LT1 centrefeed dispensers',
  },
  {
    size: 'Logic8 400-sheet blue',
    pack: '6 rolls',
    fromPrice: '€12.40',
    use: 'Sheet-count blue stock for lighter kitchen traffic',
  },
  {
    size: 'Logic8 150m white',
    pack: '6 rolls',
    fromPrice: '€20.21',
    use: 'Guest washrooms and front-of-house wipe stations',
  },
  {
    size: 'Logic8 400-sheet white',
    pack: '6 rolls',
    fromPrice: '€13.78',
    use: 'Sheet-count white stock for lower-traffic guest areas',
  },
  {
    size: 'White centrefeed dispenser LT1',
    pack: '1 unit',
    fromPrice: '€26.77',
    use: 'Wall or counter housing for Logic8 centrefeed rolls',
  },
];

export default function CentrefeedRollsIrelandBlueWhiteBuyingGuide() {
  const title =
    'Centrefeed Rolls Ireland: Blue vs White Metre & Sheet Wholesale Buying Guide';
  const description =
    'Buy centrefeed rolls in Ireland with confidence — plain Logic8 blue 120m and 150m, white 150m, 400-sheet packs and the white LT1 dispenser, with case tiers for cafés and kitchens and delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="centrefeed rolls ireland, blue centrefeed dublin, white centrefeed cork, logic8 centrefeed wholesale, centrefeed dispenser ireland, kitchen wipe rolls galway, paper hygiene ashbourne, plain centrefeed rolls wholesale, blue vs white centrefeed ireland, café centrefeed rolls ireland"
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
          content="Centrefeed rolls Ireland — Logic8 blue 150m wholesale for Dublin café kitchens"
        />
        <meta property="article:published_time" content="2026-12-22" />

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
          <span className="text-slate-900">Centrefeed Rolls Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">22 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Centrefeed Rolls Ireland: Blue vs White Metre &amp; Sheet Wholesale Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Centrefeed rolls Ireland — Logic8 blue 150m wholesale for Dublin café kitchens"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WHITE_150_IMAGE}
                alt="White centrefeed rolls Ireland — Logic8 150m wholesale for Cork guest washrooms"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={DISPENSER_IMAGE}
                alt="Centrefeed dispenser Ireland — white LT1 housing for Galway hospitality kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés and kitchens need wipe paper that survives a busy service without mixing
            food-area stock with guest washrooms. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Paper Hygiene
            </Link>{' '}
            <strong>Logic8 centrefeed rolls</strong> — <strong>blue 120m and 150m</strong>,{' '}
            <strong>white 150m</strong>, <strong>400-sheet blue and white packs</strong>, plus a{' '}
            <strong>white LT1 centrefeed dispenser</strong> — with tiered case pricing and delivery
            from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when blue beats white, when metre-length rolls beat 400-sheet packs,
            how the LT1 dispenser fits the range, and how Dublin, Cork and Galway buyers restock
            without inventing prices. Facts and list rates come from the live plain-packaging
            catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys centrefeed rolls wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Centrefeed rolls are warehouse stock for sites that wipe counters, prep benches and
            spill points from a pull-through dispenser:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés keeping a blue LT1 unit beside the espresso machine and prep sink</li>
            <li>
              Cork and Galway restaurants colour-coding blue kitchen rolls away from white guest
              washroom stock
            </li>
            <li>Delis and takeaways that prefer centrefeed wipe paper over boxed multi-purpose towels</li>
            <li>Multi-site groups standardising one Logic8 format across Ashbourne-supplied locations</li>
            <li>
              Meath buyers who collect centrefeed rolls with hand towels, toilet paper and cloths on
              one pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Blue vs white Logic8 centrefeed rolls Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match colour to the room, then pick metre or sheet packs for the dispenser already on
            site. All lines below are plain Logic8 warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Logic8 120m blue</strong> —{' '}
              <Link href={BLUE_120_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€16.39</strong> ex VAT at 1–3 cases. Shorter metre run for kitchens that
              change rolls often or run lighter traffic
            </li>
            <li>
              <strong>Logic8 150m blue</strong> —{' '}
              <Link href={BLUE_150_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€18.86</strong> ex VAT for busy café and restaurant kitchens that want
              longer centrefeed runs
            </li>
            <li>
              <strong>Logic8 400-sheet blue</strong> —{' '}
              <Link href={BLUE_400_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€12.40</strong> ex VAT when sheet-count stock suits lighter prep areas
            </li>
            <li>
              <strong>Logic8 150m white</strong> —{' '}
              <Link href={WHITE_150_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€20.21</strong> ex VAT for guest washrooms and front-of-house wipe
              stations
            </li>
            <li>
              <strong>Logic8 400-sheet white</strong> —{' '}
              <Link href={WHITE_400_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€13.78</strong> ex VAT for lower-traffic white dispenser points
            </li>
            <li>
              <strong>White centrefeed dispenser LT1</strong> —{' '}
              <Link href={DISPENSER_HREF} className="text-blue-600 hover:underline">
                1 unit per case
              </Link>{' '}
              from <strong>€26.77</strong> ex VAT when you need a housing for Logic8 centrefeed
              rolls
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Most Irish hospitality sites run blue in the kitchen and white only where guests see the
            dispenser. Mixing colours in the same room confuses HACCP colour coding — keep blue for
            food areas and white for washrooms or front counter wipe points.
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
            Metre-length vs 400-sheet centrefeed packs
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Logic8 centrefeed comes as continuous metre rolls or as 400-sheet packs. The buying
            decision is dispenser type and how often staff change rolls:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>120m blue</strong> — shorter continuous run for sites that prefer frequent
              changeovers or lighter wipe demand
            </li>
            <li>
              <strong>150m blue or white</strong> — longer continuous run for busy kitchens and
              guest washrooms with steady pull-through use
            </li>
            <li>
              <strong>400-sheet blue or white</strong> — sheet-count packs when you want a clearer
              unit cost per wipe and lighter traffic than a full 150m roll
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Confirm the dispenser accepts the pack type before you switch. A Dublin site already
            running 150m blue should stay on metre stock rather than forcing a sheet pack into the
            wrong spindle. Cork and Galway multi-site groups often standardise one colour and one
            pack type so spare rolls transfer between sites without waste.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BLUE_400_IMAGE}
                alt="Blue 400-sheet centrefeed Ireland — Logic8 wholesale for Dublin prep counters"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WHITE_400_IMAGE}
                alt="White 400-sheet centrefeed Ireland — Logic8 wholesale for Cork guest washrooms"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Centrefeed vs hand towels, toilet paper and cloths
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain centrefeed rolls are <strong>unprinted warehouse stock</strong> — ordered by the
            case, with no artwork proof and no custom-print minimum. That keeps kitchen wipe
            restocking fast when a festival weekend empties every dispenser.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other Paper Hygiene and cleaning lines cover different jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Hand towels</strong> — Z-fold sheets and optic / sensor rolls for guest hand
              drying, not food-area wipe-downs; see the{' '}
              <Link href={HAND_TOWELS_HUB} className="text-blue-600 hover:underline">
                hand towels Ireland Z-fold vs optic guide
              </Link>
            </li>
            <li>
              <strong>Toilet paper</strong> — sheet, jumbo and bulk washroom rolls; see the{' '}
              <Link href={TOILET_PAPER_HUB} className="text-blue-600 hover:underline">
                toilet paper Ireland sheet vs jumbo guide
              </Link>
            </li>
            <li>
              <strong>Envirolite cleaning cloths</strong> — colour-coded reusable cloths for sinks
              and surfaces; see the{' '}
              <Link
                href="/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide"
                className="text-blue-600 hover:underline"
              >
                Envirolite cleaning cloths Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={CLOTHS_HUB} className="text-blue-600 hover:underline">
                Wipes, Cloths, Pads
              </Link>
            </li>
            <li>
              <strong>Hand wash and washing-up liquid</strong> — sink soap and ware-wash beside the
              centrefeed dispenser; see the{' '}
              <Link
                href="/blog/hand-wash-washing-up-liquid-ireland-buying-guide"
                className="text-blue-600 hover:underline"
              >
                hand wash and washing-up liquid Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={CHEMICALS_HUB} className="text-blue-600 hover:underline">
                Chemicals
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock blue centrefeed for the kitchen, white Z-fold or optic towels for
            guest washrooms, and cloths for wet cleaning — branding belongs on napkins and takeaway
            bags, not on the wipe roll itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of Logic8 150m blue for the kitchen
            LT1, then adds white 150m or 400-sheet white if a guest wipe point needs a cleaner look.
            Cork and Galway venues with heavier prep traffic may lean on 150m blue first and keep a
            spare dispenser case for a second station. Multi-site groups consolidate centrefeed with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Paper Hygiene
            </Link>{' '}
            hand towels and toilet paper into higher tiers on one Ashbourne order.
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
            Centrefeed rolls move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine Logic8 cases with hand towels, toilet paper or Envirolite cloths on
            one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where kitchen wipe stockouts
            show — improvising with toilet paper or the wrong colour roll slows prep and breaks
            colour coding. Plan case counts around your busiest trading days, not a quiet midweek
            average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Paper Hygiene centrefeed rolls.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order centrefeed rolls in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide blue (kitchen) vs white (guest / front-of-house) colour coding</li>
            <li>Check whether the dispenser needs metre-length or 400-sheet packs</li>
            <li>Open Paper Hygiene and pick the plain Logic8 SKUs you need</li>
            <li>Add a white LT1 centrefeed dispenser if a station has no housing yet</li>
            <li>Match case packs — 6 rolls for Logic8 lines, 1 unit for the dispenser</li>
            <li>Add hand towels, toilet paper or cloths if one delivery can cover washroom and kitchen</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock centrefeed rolls?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain Logic8 blue and white centrefeed by the case — tiered wholesale pricing,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Paper Hygiene →
              </Link>
              <Link
                href={BLUE_150_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Logic8 150m Blue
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
                q: 'Where can I buy centrefeed rolls wholesale in Ireland?',
                a: 'PrintNPack stocks plain Paper Hygiene Logic8 centrefeed rolls — blue 120m and 150m, white 150m, 400-sheet blue and white packs, plus a white LT1 dispenser — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between blue and white centrefeed rolls?',
                a: 'Blue Logic8 centrefeed is the kitchen and prep standard for colour-coded food areas. White Logic8 centrefeed suits guest washrooms and front-of-house wipe stations. Both fit the LT1 centrefeed dispenser family.',
              },
              {
                q: 'Should I buy metre-length or 400-sheet centrefeed rolls?',
                a: 'Choose 120m or 150m metre rolls for continuous pull-through and longer runs. Choose 400-sheet blue or white packs for lighter traffic and clearer sheet-count stock. Match the pack to the dispenser already fitted.',
              },
              {
                q: 'How does centrefeed roll pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: 120m blue from €16.39, 150m blue from €18.86, 400-sheet blue from €12.40, 150m white from €20.21, 400-sheet white from €13.78 and the LT1 dispenser from €26.77. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver centrefeed rolls to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Paper Hygiene centrefeed rolls and dispensers to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide',
              src: TOILET_IMAGE,
              title: 'Toilet Paper Ireland: Sheet vs Jumbo Wholesale Buying Guide',
            },
            {
              href: '/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide',
              src: CLOTHS_IMAGE,
              title: 'Envirolite Cleaning Cloths Ireland: Colours Buying Guide',
            },
            {
              href: '/blog/hand-wash-washing-up-liquid-ireland-buying-guide',
              src: '/images/plain-packaging/121533.webp',
              title: 'Hand Wash & Washing-Up Liquid Ireland Buying Guide',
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
