import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/paper-watercones-ireland-compostable-vs-cold-cups-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Cold+Cups+%26+Lids';
const WATERCONE_HREF =
  '/plain-packaging/45oz-paper-watercones-compostable-25x200-10443';
const CREPE_CONE_HREF =
  '/plain-packaging/white-crepe-cone-33146-x-151mm-1000-120156';
const CHILL_12_HREF = '/plain-packaging/12oz-chill-cold-paper-cup-pe-355ml-20x50-10427';
const PP_CLEAR_HREF =
  '/plain-packaging/200ml-cater-pp-clear-plastic-cups-20x100-100420';
const FLEXI_HALF_HREF =
  '/plain-packaging/white-hat-flexi-half-pint-glass-to-rim-25x50s-120117wh';
const FLEXI_PINT_HREF =
  '/plain-packaging/pint-flexi-glass-to-rim-16-x-50-e300492-12012';

const HERO_IMAGE = '/images/plain-packaging/10443.webp';
const CREPE_IMAGE = '/images/plain-packaging/120156.webp';
const CHILL_IMAGE = '/images/plain-packaging/10427.webp';
const PP_IMAGE = '/images/plain-packaging/100420.webp';
const FLEXI_HALF_IMAGE = '/images/plain-packaging/120117WH.webp';
const FLEXI_PINT_IMAGE = '/images/plain-packaging/12012.webp';
const ICE_CREAM_IMAGE = '/images/plain-packaging/109549.webp';
const STRAW_IMAGE = '/images/plain-packaging/140044.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Paper Watercones Ireland: Compostable 4.5oz vs Cold Cups Buying Guide',
  description:
    'How to buy plain compostable paper watercones in Ireland — 4.5oz (25×200) from €103.98 ex VAT, vs crepe food cones, Chill cold cups, PP plastic cups and flexi glasses, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy paper watercones wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Cold Cups & Lids compostable 4.5oz paper watercones (25×200 per case) with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are paper watercones the same as crepe food cones?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. 4.5oz paper watercones are pointed drinking cups under Cold Cups & Lids. White crepe food cones are flat sleeves under Food Cones for hand-held food such as crepes and waffles — different formats for different serves.',
      },
    },
    {
      '@type': 'Question',
      name: 'When should I choose watercones instead of Chill cold cups or flexi glasses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose watercones for water stations, gyms, festivals and cooler refill points where a small pointed paper cup is enough. Choose Chill PE paper cold cups for iced coffee and soft drinks that need a flat base and larger capacity. Choose flexi half-pint or pint glasses when guests expect a glass-shaped drink for beer, soft drinks or bar service.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does watercone pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 4.5oz compostable paper watercone uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). The published 1–3 case list price is from €103.98 ex VAT for a 25×200 case (5,000 cones). Always check the live tier table on the product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver paper watercones to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Cold Cups & Lids paper watercones to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Paper Watercones Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '4.5oz paper watercones (compostable)',
    pack: '25 × 200',
    fromPrice: '€103.98',
    use: 'Water coolers, gyms, festivals and short drinks',
  },
  {
    size: '12oz Chill cold paper cup PE (355ml)',
    pack: '20 × 50',
    fromPrice: '€58.71',
    use: 'Iced coffee, soft drinks and flat-base cold cups',
  },
  {
    size: '200ml Cater PP clear plastic cups',
    pack: '20 × 100',
    fromPrice: '€28.72',
    use: 'Budget water and soft-drink service where plastic is acceptable',
  },
  {
    size: 'White Hat flexi half pint (to rim)',
    pack: '25 × 50',
    fromPrice: '€62.94',
    use: 'Bar and event half-pint soft drinks in a glass shape',
  },
];

export default function PaperWaterconesIrelandCompostableVsColdCupsBuyingGuide() {
  const title =
    'Paper Watercones Ireland: Compostable 4.5oz vs Cold Cups Buying Guide';
  const description =
    'Buy compostable paper watercones in Ireland with confidence — 4.5oz (25×200) from €103.98 ex VAT, vs crepe food cones, Chill cold cups, PP plastic cups and flexi glasses, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="paper watercones ireland, compostable watercones dublin, 4.5oz water cones wholesale ireland, water cooler cups cork, disposable water cones galway, cold cups ashbourne, plain watercones ireland, festival water cups ireland, gym water cones wholesale, paper cone cups ireland"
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
          content="Paper watercones Ireland — compostable 4.5oz drinking cones wholesale for Dublin venues"
        />
        <meta property="article:published_time" content="2026-12-30" />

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
          <span className="text-slate-900">Paper Watercones Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">30 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Paper Watercones Ireland: Compostable 4.5oz vs Cold Cups Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Paper watercones Ireland — compostable 4.5oz drinking cones wholesale for Dublin gyms and festivals"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={CHILL_IMAGE}
                alt="Chill cold cups Ireland — 12oz PE paper cold cup wholesale for Cork cafés"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={PP_IMAGE}
                alt="PP plastic cups Ireland — 200ml clear catering cups wholesale for Galway events"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish gyms, festivals, hotels and offices often need a small disposable cup at the water
            cooler — not a 12oz iced-coffee cup and not a crepe food sleeve. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cold Cups &amp; Lids
            </Link>{' '}
            <strong>compostable 4.5oz paper watercones</strong> — pointed drinking cones packed{' '}
            <strong>25 × 200</strong> per case — with tiered wholesale pricing and delivery from
            Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when a watercone beats a Chill cold cup, a PP plastic cup or a flexi
            glass, how watercones differ from crepe food cones, and how Dublin, Cork and Galway
            buyers restock water-station lines beside cold cups and straws. Facts and list rates come
            from the live plain-packaging catalogue — always confirm the tier table on each product
            page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys paper watercones wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Watercones are warehouse stock for sites that serve short drinks of water or squash at
            volume:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin gyms and leisure centres stocking pointed paper cones beside water coolers and
              bottle-fill stations
            </li>
            <li>
              Cork and Galway festivals, races and outdoor events that need thousands of small
              disposable cups without managing glass or large cold-cup cases
            </li>
            <li>
              Hotels, offices and schools placing compostable paper cones at lobby and corridor water
              stations
            </li>
            <li>
              Multi-site groups standardising one Ashbourne order for watercones, Chill cold cups and
              paper straws
            </li>
            <li>
              Meath buyers who collect Cold Cups &amp; Lids with Food Cones or ice cream cups on one
              pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            4.5oz compostable paper watercones Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The core SKU is a pointed paper drinking cone — not a flat-base cup and not a food
            sleeve:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>4.5oz Paper Watercones — Compostable</strong> —{' '}
              <Link href={WATERCONE_HREF} className="text-blue-600 hover:underline">
                25 × 200 per case
              </Link>{' '}
              from <strong>€103.98</strong> ex VAT at 1–3 cases. Pointed paper cones for water
              coolers, short soft drinks and high-volume event water stations where a small
              compostable cup is enough
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Case maths matters. A <strong>25 × 200</strong> pack is <strong>5,000 cones</strong> per
            case — enough for a busy Dublin gym month or a Cork festival weekend without constant
            reordering. Four-tier volume pricing applies (1–3, 4–6, 7–9 and 10+ cases); there is no
            custom-print MOQ because this is plain warehouse stock.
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
            Watercones vs crepe food cones vs ice cream cups
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These three lines look vaguely “cone-shaped” in a warehouse photo but solve different
            jobs — mixing them up empties the wrong case on a busy Saturday:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>4.5oz paper watercones</strong> — pointed drinking cups under Cold Cups &amp;
              Lids for water and short drinks; see{' '}
              <Link href={WATERCONE_HREF} className="text-blue-600 hover:underline">
                compostable watercones
              </Link>
            </li>
            <li>
              <strong>White crepe food cones</strong> — flat sleeves under Food Cones for crepes,
              waffles and hand-held food; see the{' '}
              <Link
                href="/blog/white-crepe-food-cones-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                white crepe food cones Ireland buying guide
              </Link>{' '}
              (
              <Link href={CREPE_CONE_HREF} className="text-blue-600 hover:underline">
                33/146 × 151 mm, 1,000 per case
              </Link>{' '}
              from €187.58 ex VAT)
            </li>
            <li>
              <strong>Ice cream cups</strong> — stable scoop cups under Ice Cream Cups for gelato and
              soft-serve; see the{' '}
              <Link
                href="/blog/ice-cream-cups-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                ice cream cups Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Galway festival often keeps watercones at the free-water stand, crepe cones on the food
            stall, and ice cream cups on the scoop van — three different SKUs, three different
            waste streams if you label the shelves clearly.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={CREPE_IMAGE}
                alt="White crepe food cones Ireland — hand-held food sleeves wholesale for Dublin festivals"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={ICE_CREAM_IMAGE}
                alt="Ice cream cups Ireland — Chill scoop cups wholesale for Cork gelato vans"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Watercones vs Chill cold cups, PP plastic cups and flexi glasses
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match the cup to the drink first, then to the venue rules on paper vs plastic:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Watercones</strong> — small pointed paper cups for water stations; compostable
              catalogue line, no lid family, no flat base for a counter stack of iced coffee
            </li>
            <li>
              <strong>Chill PE paper cold cups</strong> — flat-base cups from 9oz to 22oz for iced
              coffee and soft drinks;{' '}
              <Link href={CHILL_12_HREF} className="text-blue-600 hover:underline">
                12oz Chill (355ml, 20×50)
              </Link>{' '}
              from <strong>€58.71</strong> ex VAT — see the{' '}
              <Link
                href="/blog/cold-cups-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cold cups Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>200ml Cater PP plastic cups</strong> —{' '}
              <Link href={PP_CLEAR_HREF} className="text-blue-600 hover:underline">
                clear 20×100
              </Link>{' '}
              from <strong>€28.72</strong> ex VAT when a budget plastic cup is acceptable for water
              or squash (white Cater PP and EU PP lines are also stocked)
            </li>
            <li>
              <strong>Flexi glasses</strong> —{' '}
              <Link href={FLEXI_HALF_HREF} className="text-blue-600 hover:underline">
                White Hat flexi half pint
              </Link>{' '}
              from <strong>€62.94</strong> and{' '}
              <Link href={FLEXI_PINT_HREF} className="text-blue-600 hover:underline">
                pint flexi glass to rim
              </Link>{' '}
              from <strong>€65.81</strong> ex VAT when guests expect a glass-shaped drink at bars and
              outdoor events
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Dublin office lobby usually leads with watercones. A Cork café counter leads with Chill
            cold cups. A Galway race bar leads with flexi half-pints. Keep paper straws beside the
            cold-drink lines — see the{' '}
            <Link
              href="/blog/paper-straws-ireland-sizes-wrapped-buying-guide"
              className="text-blue-600 hover:underline"
            >
              paper straws Ireland sizes guide
            </Link>
            .
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FLEXI_HALF_IMAGE}
                alt="Flexi half pint glasses Ireland — White Hat wholesale for Dublin outdoor bars"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FLEXI_PINT_IMAGE}
                alt="Pint flexi glasses Ireland — to-rim event glasses wholesale for Cork festivals"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin gym often starts on 1–3 cases of 4.5oz watercones (5,000 cones per
            case), then adds Chill 12oz if the café counter needs iced drinks. Cork and Galway
            festival organisers may lead with watercones for free-water points and flexi glasses for
            paid bar service. Multi-site groups consolidate watercones with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cold Cups &amp; Lids
            </Link>{' '}
            into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={WATERCONE_HREF} className="text-blue-600 hover:underline">
              4.5oz paper watercones
            </Link>{' '}
            and related Cold Cups &amp; Lids pages. Do not invent mid-tier rates from memory; the
            product page is the source of truth when you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath
            collections, with nationwide dispatch for Cork, Galway, Limerick and every other county.
            Paper watercones move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine watercone cases with Chill cold cups, crepe food cones or paper
            straws on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Race season, summer festivals and January gym membership peaks are where water-station
            stockouts show — improvising with oversized cold cups or plastic pint glasses wastes
            money and confuses guests. Plan case counts around your busiest water-cooler calendar,
            not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Cold Cups &amp; Lids watercones.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order paper watercones in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>List where cups are used — water coolers, gyms, festivals or café iced drinks</li>
            <li>Choose 4.5oz watercones for short water serves, not for iced coffee</li>
            <li>Do not order crepe food cones when you need drinking watercones — different SKUs</li>
            <li>Add Chill cold cups, PP 200ml cups or flexi glasses only if the drink needs them</li>
            <li>Open Cold Cups &amp; Lids and pick the plain watercone line</li>
            <li>Match the case pack — 25 × 200 (5,000 cones) per case</li>
            <li>Watch the four-tier volume pricing on the product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock paper watercones?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain compostable 4.5oz paper watercones by the case — tiered wholesale pricing,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={WATERCONE_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View 4.5oz Watercones →
              </Link>
              <Link
                href={HUB_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Cold Cups &amp; Lids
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
                q: 'Where can I buy paper watercones wholesale in Ireland?',
                a: 'PrintNPack stocks plain Cold Cups & Lids compostable 4.5oz paper watercones (25×200 per case) with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'Are paper watercones the same as crepe food cones?',
                a: 'No. 4.5oz paper watercones are pointed drinking cups. White crepe food cones are flat sleeves for hand-held food — different formats for different serves.',
              },
              {
                q: 'When should I choose watercones instead of Chill cold cups or flexi glasses?',
                a: 'Choose watercones for water stations and short drinks. Choose Chill PE paper cold cups for iced coffee and soft drinks that need a flat base. Choose flexi half-pint or pint glasses when guests expect a glass-shaped drink.',
              },
              {
                q: 'How does watercone pricing work?',
                a: 'Four-tier volume pricing applies by case count. The published 1–3 case list price for 4.5oz compostable paper watercones is from €103.98 ex VAT for a 25×200 case (5,000 cones). Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver paper watercones to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Cold Cups & Lids paper watercones to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/white-crepe-food-cones-ireland-sizes-buying-guide',
              src: CREPE_IMAGE,
              title: 'White Crepe Food Cones Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/cold-cups-ireland-sizes-buying-guide',
              src: CHILL_IMAGE,
              title: 'Cold Cups Ireland: Chill Paper & rPET Juice Sizes',
            },
            {
              href: '/blog/ice-cream-cups-ireland-sizes-buying-guide',
              src: ICE_CREAM_IMAGE,
              title: 'Ice Cream Cups Ireland: Sizes Buying Guide',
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
