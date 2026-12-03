import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Wipes%2C+Cloths%2C+Pads';
const BLUE_HREF =
  '/plain-packaging/envirolite-folded-cleaning-cloths-blue-10x50-12206';
const RED_HREF =
  '/plain-packaging/envirolite-folded-cleaning-cloths-red-10x50-122061';
const YELLOW_HREF =
  '/plain-packaging/envirolite-folded-cleaning-cloths-yellow-10x50-1220611';
const GREEN_HREF =
  '/plain-packaging/envirolite-folded-cleaning-cloths-green-10x50-1220612';
const PLUS_BLUE_HREF =
  '/plain-packaging/envirolite-plus-folded-cleaning-cloths-blue-10x50-12207';
const ENVIROWIPE_BLUE_HREF =
  '/plain-packaging/envirowipe-plus-folded-cleaning-cloths-blue-6x25-12208';
const PAPER_HYGIENE_HUB = '/plain-packaging?category=Paper+Hygiene';
const GLOVES_HUB = '/plain-packaging?category=Gloves';
const REFUSE_HUB = '/plain-packaging?category=Refuse+Sack';

const HERO_IMAGE = '/images/plain-packaging/12206.webp';
const YELLOW_IMAGE = '/images/plain-packaging/1220611.webp';
const GREEN_IMAGE = '/images/plain-packaging/1220612.webp';
const ENVIROWIPE_IMAGE = '/images/plain-packaging/12208.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';
const TOILET_IMAGE = '/images/plain-packaging/130013.webp';
const GLOVES_IMAGE = '/images/plain-packaging/122090.webp';
const REFUSE_IMAGE = '/images/plain-packaging/150003.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Envirolite Cleaning Cloths Ireland: Blue, Red, Yellow & Green Colour Buying Guide',
  description:
    'A practical buying guide to plain Envirolite folded cleaning cloths in Ireland — blue, red, yellow and green colour-coded cases, Envirolite Plus and Envirowipe Plus tiers, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy Envirolite cleaning cloths wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Envirolite folded cleaning cloths in blue, red, yellow and green — plus Envirolite Plus and Envirowipe Plus lines — under Wipes, Cloths, Pads. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why buy colour-coded cleaning cloths for an Irish kitchen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Colour coding helps kitchens and washrooms keep cloths on the right job — for example blue for general surfaces, red for sanitary areas, yellow for wash-up and green for food prep — so staff can see at a glance which cloth belongs where and reduce cross-contamination risk.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between Envirolite, Envirolite Plus and Envirowipe Plus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard Envirolite folded cloths ship as 10×50 per case in blue, red, yellow and green from €44.05 ex VAT at 1–3 cases. Envirolite Plus is the same 10×50 case format at a higher tier from €54.41. Envirowipe Plus uses a smaller 6×25 case pack from €49.57 for sites that want fewer cloths per case.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does Envirolite cleaning cloth pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: Envirolite blue/red/yellow/green from €44.05, Envirolite Plus from €54.41, Envirowipe Plus from €49.57. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver cleaning cloths to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Wipes, Cloths, Pads stock to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Envirolite Cleaning Cloths Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const colourRows = [
  {
    colour: 'Blue Envirolite',
    pack: '10×50',
    fromPrice: '€44.05',
    use: 'General surfaces and front-of-house wipe-downs',
  },
  {
    colour: 'Red Envirolite',
    pack: '10×50',
    fromPrice: '€44.05',
    use: 'Sanitary and washroom zones kept separate from food areas',
  },
  {
    colour: 'Yellow Envirolite',
    pack: '10×50',
    fromPrice: '€44.05',
    use: 'Wash-up and secondary cleaning jobs on the colour chart',
  },
  {
    colour: 'Green Envirolite',
    pack: '10×50',
    fromPrice: '€44.05',
    use: 'Food-prep and kitchen surfaces on a colour-coded plan',
  },
];

export default function EnviroliteCleaningClothsIrelandColoursBuyingGuide() {
  const title =
    'Envirolite Cleaning Cloths Ireland: Blue, Red, Yellow & Green Colour Buying Guide';
  const description =
    'Buy Envirolite cleaning cloths in Ireland with confidence — plain blue, red, yellow and green folded cloths, 10×50 cases from €44.05 ex VAT, Plus and Envirowipe tiers for cafés and kitchens, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="envirolite cleaning cloths ireland, colour coded cleaning cloths dublin, blue red yellow green cloths wholesale, kitchen cleaning cloths cork, hygiene cloths galway, folded cleaning cloths ashbourne, envirolite plus ireland, envirowipe plus wholesale, café cleaning cloths ireland, wipes cloths pads ireland"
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
          content="Envirolite cleaning cloths Ireland — colour-coded blue red yellow green wholesale for Dublin kitchens"
        />
        <meta property="article:published_time" content="2026-12-03" />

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
          <span className="text-slate-900">Envirolite Cleaning Cloths Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">3 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Envirolite Cleaning Cloths Ireland: Blue, Red, Yellow &amp; Green Colour Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Envirolite cleaning cloths Ireland — colour-coded blue red yellow green wholesale for Dublin kitchens"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={YELLOW_IMAGE}
                alt="Yellow Envirolite cleaning cloths Ireland — folded pack wholesale for Cork café wash-up"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={GREEN_IMAGE}
                alt="Green Envirolite cleaning cloths Ireland — food-prep hygiene cloths for Galway kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés and kitchens need wipe-downs that stay on the right job. PrintNPack stocks
            plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Wipes, Cloths, Pads
            </Link>{' '}
            — starting with <strong>Envirolite folded cleaning cloths</strong> in{' '}
            <strong>blue, red, yellow and green</strong> — with tiered case pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers how colour coding works on a busy floor, when to step up to Envirolite
            Plus or Envirowipe Plus, how case packs and volume tiers land for Dublin, Cork and Galway
            buyers, and how cloths sit beside hand towels, gloves and refuse sacks on one wholesale
            order. Facts and list rates come from the live plain-packaging catalogue — always confirm
            the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys Envirolite cleaning cloths wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Colour-coded cloths are warehouse stock for sites that need a clear hygiene system without
            a print proof:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and coffee shops wiping counters, tables and washroom surfaces between rushes</li>
            <li>Cork and Galway restaurants running a colour chart so kitchen and sanitary cloths never mix</li>
            <li>Hotel, office and clinic cleaners who restock folded cloths by the case, not the handful</li>
            <li>Multi-site groups standardising one Envirolite colour set across Ashbourne-supplied locations</li>
            <li>Meath buyers who collect cloths with hand towels, gloves and refuse sacks on one pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Blue, red, yellow and green Envirolite cloths Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match each colour to a zone on your hygiene chart. All four standard Envirolite lines below
            are plain folded warehouse stock at the same case format and list rate:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Blue</strong> —{' '}
              <Link href={BLUE_HREF} className="text-blue-600 hover:underline">
                Envirolite Folded Cleaning Cloths Blue (10×50)
              </Link>{' '}
              from <strong>€44.05</strong> ex VAT at 1–3 cases for general surfaces and front-of-house
            </li>
            <li>
              <strong>Red</strong> —{' '}
              <Link href={RED_HREF} className="text-blue-600 hover:underline">
                Envirolite Folded Cleaning Cloths Red (10×50)
              </Link>{' '}
              from <strong>€44.05</strong> ex VAT for sanitary and washroom zones kept away from food
              areas
            </li>
            <li>
              <strong>Yellow</strong> —{' '}
              <Link href={YELLOW_HREF} className="text-blue-600 hover:underline">
                Envirolite Folded Cleaning Cloths Yellow (10×50)
              </Link>{' '}
              from <strong>€44.05</strong> ex VAT for wash-up and secondary cleaning jobs
            </li>
            <li>
              <strong>Green</strong> —{' '}
              <Link href={GREEN_HREF} className="text-blue-600 hover:underline">
                Envirolite Folded Cleaning Cloths Green (10×50)
              </Link>{' '}
              from <strong>€44.05</strong> ex VAT for food-prep and kitchen surfaces on a colour-coded
              plan
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Your site can map colours differently — what matters is training staff once and sticking to
            the chart. Most Irish hospitality kitchens stock at least two colours (for example green for
            food prep and red for sanitary) and add blue or yellow as the floor plan grows.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Colour</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Case pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3 cases, ex VAT)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {colourRows.map((row) => (
                  <tr key={row.colour}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.colour}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Envirolite vs Envirolite Plus vs Envirowipe Plus
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Once the colour plan is set, choose the case tier that matches how fast you burn through
            cloths:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Standard Envirolite (10×50)</strong> — the everyday four-colour line from{' '}
              <strong>€44.05</strong> ex VAT at 1–3 cases; drops to <strong>€34.00</strong> at 10+
              cases
            </li>
            <li>
              <strong>Envirolite Plus (10×50)</strong> —{' '}
              <Link href={PLUS_BLUE_HREF} className="text-blue-600 hover:underline">
                Plus blue
              </Link>{' '}
              and red at the same 10×50 format from <strong>€54.41</strong> ex VAT (10+ cases{' '}
              <strong>€42.00</strong>) when you want the Plus grade on the same colour system
            </li>
            <li>
              <strong>Envirowipe Plus (6×25)</strong> —{' '}
              <Link href={ENVIROWIPE_BLUE_HREF} className="text-blue-600 hover:underline">
                Envirowipe Plus blue
              </Link>{' '}
              plus red, yellow and green in a smaller 6×25 case from <strong>€49.57</strong> ex VAT
              (10+ cases <strong>€38.27</strong>) for sites that prefer fewer cloths per delivery
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A single-site Dublin café often starts on standard Envirolite in two colours. Cork and
            Galway kitchens with heavier service may step selected colours to Plus, or use Envirowipe
            Plus when storage space is tight and a 6×25 case turns faster than a 10×50.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={ENVIROWIPE_IMAGE}
                alt="Envirowipe Plus cleaning cloths Ireland — 6×25 case wholesale for Dublin cafés"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={HAND_TOWEL_IMAGE}
                alt="Hand towels Ireland — Selpak Z-fold wholesale for Cork washrooms beside cleaning cloths"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Cleaning cloths vs hand towels, gloves and refuse sacks
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain Envirolite cloths are <strong>unprinted warehouse stock</strong> — ordered by the
            case, with no artwork proof and no custom-print minimum. That keeps hygiene restocking fast
            when a busy weekend empties every colour bucket.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other formats cover different jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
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
            <li>
              <strong>Toilet paper</strong> — sheet rolls, jumbo and bulk packs for the same washroom
              restock; see the{' '}
              <Link
                href="/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide"
                className="text-blue-600 hover:underline"
              >
                toilet paper Ireland sheet vs jumbo guide
              </Link>
            </li>
            <li>
              <strong>Disposable gloves</strong> — nitrile or vinyl for food handling; see the{' '}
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
              <strong>Refuse sacks</strong> — black and clear case packs for kitchen and washroom bins;
              see the{' '}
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
            Many Irish sites stock colour-coded cloths for kitchen wipe-downs, hand towels for guest
            toilets, and gloves plus refuse sacks for prep and bin runs — branding belongs on napkins
            and takeaway bags, not on the cleaning cloth itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of two Envirolite colours, then adds a
            third colour or steps to Plus when footfall rises. Cork and Galway venues with heavier
            service may lean on higher case tiers sooner. Multi-site groups consolidate cloths with{' '}
            <Link href={PAPER_HYGIENE_HUB} className="text-blue-600 hover:underline">
              hand towels
            </Link>
            , gloves and refuse sacks into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Wipes, Cloths, Pads
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Cleaning cloths
            move as warehouse stock, not made-to-print jobs. Local buyers who can collect often combine
            Envirolite cases with hand towels, gloves or refuse sacks on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where colour buckets run dry —
            improvising with the wrong colour or a half-empty pack slows service and breaks the hygiene
            chart. Plan case counts around your busiest trading days, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Wipes, Cloths, Pads stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order Envirolite cleaning cloths in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Write a simple colour chart for your kitchen and washroom zones</li>
            <li>Pick blue, red, yellow and/or green Envirolite folded cloths to match that chart</li>
            <li>Choose standard Envirolite, Envirolite Plus or Envirowipe Plus by case size and grade</li>
            <li>Open Wipes, Cloths, Pads and add the plain SKUs you need</li>
            <li>Match case packs — 10×50 for Envirolite / Plus, 6×25 for Envirowipe Plus</li>
            <li>Add hand towels, gloves or refuse sacks if one delivery can cover hygiene and washrooms</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock cleaning cloths?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain Envirolite blue, red, yellow and green by the case — tiered wholesale pricing,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Wipes, Cloths, Pads →
              </Link>
              <Link
                href={BLUE_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Blue Envirolite Cloths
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
                q: 'Where can I buy Envirolite cleaning cloths wholesale in Ireland?',
                a: 'PrintNPack stocks plain Envirolite folded cleaning cloths in blue, red, yellow and green — plus Envirolite Plus and Envirowipe Plus — under Wipes, Cloths, Pads, with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'Why buy colour-coded cleaning cloths for an Irish kitchen?',
                a: 'Colour coding keeps cloths on the right job — for example blue for general surfaces, red for sanitary areas, yellow for wash-up and green for food prep — so staff can see which cloth belongs where and reduce cross-contamination risk.',
              },
              {
                q: 'What is the difference between Envirolite, Envirolite Plus and Envirowipe Plus?',
                a: 'Standard Envirolite is 10×50 per case from €44.05 ex VAT at 1–3 cases. Envirolite Plus keeps the 10×50 format from €54.41. Envirowipe Plus uses a 6×25 case from €49.57 for smaller restocks.',
              },
              {
                q: 'How does Envirolite cleaning cloth pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: Envirolite colours from €44.05, Envirolite Plus from €54.41, Envirowipe Plus from €49.57. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver cleaning cloths to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Wipes, Cloths, Pads stock to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              title: 'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
            },
            {
              href: '/blog/toilet-paper-ireland-sheet-jumbo-bulk-buying-guide',
              src: TOILET_IMAGE,
              title: 'Toilet Paper Ireland: Sheet Roll vs Jumbo vs Bulk Pack Buying Guide',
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
