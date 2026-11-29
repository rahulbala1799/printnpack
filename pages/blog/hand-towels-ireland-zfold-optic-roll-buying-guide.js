import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/hand-towels-ireland-zfold-optic-roll-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Paper+Hygiene';
const ZFOLD_HREF =
  '/plain-packaging/2ply-selpak-zfold-white-hand-towels-215x24cm-12x200s-107067';
const OPTIC_25_HREF =
  '/plain-packaging/selpak-2ply-25cm-optic-towel-25cmx175m-6-107063';
const OPTIC_195_HREF =
  '/plain-packaging/selpak-2ply-195cm-optic-towel-195x150m-6-107065';
const SENSOR_HREF =
  '/plain-packaging/selpak-2ply-21cm-sensor-towel-21-x-135m-6s-130017';
const MULTI_TOWEL_HREF =
  '/plain-packaging/2ply-satino-22x21cm-multi-purpose-towel-box-15x200-130041';
const GLOVES_HUB = '/plain-packaging?category=Gloves';
const REFUSE_HUB = '/plain-packaging?category=Refuse+Sack';

const HERO_IMAGE = '/images/plain-packaging/107067.webp';
const OPTIC_IMAGE = '/images/plain-packaging/107063.webp';
const SENSOR_IMAGE = '/images/plain-packaging/130017.webp';
const MULTI_IMAGE = '/images/plain-packaging/130041.webp';
const GLOVES_IMAGE = '/images/plain-packaging/122090.webp';
const REFUSE_IMAGE = '/images/plain-packaging/150003.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
  description:
    'A practical buying guide to plain hand towels in Ireland — Selpak Z-fold 21.5×24 cm, 25 cm and 19.5 cm optic rolls, 21 cm sensor towels, case tiers, vs gloves and refuse sacks, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-11-29',
  dateModified: '2026-11-29',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy hand towels wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Paper Hygiene hand towels — Selpak Z-fold 21.5×24 cm sheets, 25 cm and 19.5 cm optic rolls, and 21 cm sensor towels — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between Z-fold and optic roll hand towels?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Z-fold towels are interleaved 21.5×24 cm sheets for a Z-fold dispenser — one sheet per pull, ideal for café and restaurant washrooms. Optic rolls are continuous 2-ply rolls (25 cm × 175 m or 19.5 cm × 150 m) for roll or sensor dispensers where you want metre-length stock rather than sheet packs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which Selpak optic towel width should I choose?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose the 25 cm × 175 m optic roll when the dispenser accepts a wider web and you want maximum metreage per case. Choose the 19.5 cm × 150 m optic roll for tighter dispenser housings. Match the roll width to the dispenser already fitted on site — do not force a wider roll into a narrow housing.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does hand towel pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT include Selpak Z-fold from €18.83, 19.5 cm optic rolls from €54.41, 21 cm sensor towels from €49.40 and 25 cm optic rolls from €78.42 per case. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver hand towels to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Paper Hygiene hand towels to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Hand Towels Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'Selpak Z-fold 21.5×24 cm',
    pack: '12×200 sheets',
    fromPrice: '€18.83',
    use: 'Café and restaurant washrooms with a Z-fold dispenser',
  },
  {
    size: 'Selpak optic 19.5 cm × 150 m',
    pack: '6 rolls',
    fromPrice: '€54.41',
    use: 'Narrower roll dispensers and compact washroom housings',
  },
  {
    size: 'Selpak sensor 21 cm × 135 m',
    pack: '6 rolls',
    fromPrice: '€49.40',
    use: 'Sensor / automatic towel dispensers on busy floors',
  },
  {
    size: 'Selpak optic 25 cm × 175 m',
    pack: '6 rolls',
    fromPrice: '€78.42',
    use: 'Wider optic dispensers needing longer metre runs',
  },
];

export default function HandTowelsIrelandZfoldOpticRollBuyingGuide() {
  const title =
    'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide';
  const description =
    'Buy hand towels in Ireland with confidence — plain Selpak Z-fold 21.5×24 cm, 25 cm and 19.5 cm optic rolls, 21 cm sensor towels, case tiers for cafés and washrooms, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="hand towels ireland, z fold hand towels dublin, selpak optic towel ireland, paper hand towels wholesale cork, sensor hand towels galway, washroom towels ashbourne, plain hand towels wholesale, café hand towels ireland, optic roll towels ireland, paper hygiene ireland"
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
          content="Hand towels Ireland — Selpak Z-fold white sheets wholesale for Dublin café washrooms"
        />
        <meta property="article:published_time" content="2026-11-29" />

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
          <span className="text-slate-900">Hand Towels Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">29 Nov 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Hand towels Ireland — Selpak Z-fold white sheets wholesale for Dublin café washrooms"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={OPTIC_IMAGE}
                alt="Optic hand towel rolls Ireland — Selpak 25 cm wholesale for Cork restaurant washrooms"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={SENSOR_IMAGE}
                alt="Sensor hand towels Ireland — Selpak 21 cm rolls for Galway hospitality floors"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés, restaurants and washrooms need dry hands without running out mid-service.
            PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Paper Hygiene
            </Link>{' '}
            hand towels — <strong>Selpak Z-fold 21.5×24 cm</strong> sheets,{' '}
            <strong>25 cm and 19.5 cm optic rolls</strong>, and <strong>21 cm sensor towels</strong>{' '}
            — with tiered case pricing and delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when Z-fold sheets beat continuous optic rolls, which roll width fits
            which dispenser, how sensor towels sit beside optic stock, and how Dublin, Cork and Galway
            buyers restock washrooms without inventing prices. Facts and list rates come from the live
            plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys hand towels wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Paper Hygiene hand towels are warehouse stock for sites that need reliable washroom and
            prep-area drying without a print proof:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and coffee shops restocking guest toilets beside the till</li>
            <li>Cork and Galway restaurants keeping Z-fold or optic dispensers filled through weekend service</li>
            <li>Hotel, office and clinic washrooms that prefer metre-length optic or sensor rolls</li>
            <li>Multi-site groups standardising one towel format across Ashbourne-supplied locations</li>
            <li>Meath buyers who collect hand towels with gloves and refuse sacks on one pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Z-fold vs optic roll hand towels Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match the towel format to the dispenser already on the wall. All lines below are plain
            2-ply Selpak warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Selpak Z-fold 21.5×24 cm</strong> —{' '}
              <Link href={ZFOLD_HREF} className="text-blue-600 hover:underline">
                12×200 sheets per case
              </Link>{' '}
              from <strong>€18.83</strong> ex VAT at 1–3 cases. Interleaved sheets for a Z-fold
              dispenser — one pull, one towel, less waste in busy café washrooms
            </li>
            <li>
              <strong>Selpak optic 19.5 cm × 150 m</strong> —{' '}
              <Link href={OPTIC_195_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€54.41</strong> ex VAT for narrower roll housings
            </li>
            <li>
              <strong>Selpak sensor 21 cm × 135 m</strong> —{' '}
              <Link href={SENSOR_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€49.40</strong> ex VAT for automatic / sensor towel dispensers
            </li>
            <li>
              <strong>Selpak optic 25 cm × 175 m</strong> —{' '}
              <Link href={OPTIC_25_HREF} className="text-blue-600 hover:underline">
                6 rolls per case
              </Link>{' '}
              from <strong>€78.42</strong> ex VAT when the dispenser accepts a wider web and longer
              metre run
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Most Irish hospitality sites pick one primary format per building: Z-fold for compact
            guest toilets, optic or sensor rolls for high-traffic corridors. Mixing formats only
            makes sense when different floors already have different dispensers fitted.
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
            Choosing optic width and sensor towels
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Optic and sensor lines are continuous rolls, not interleaved sheets. The buying decision
            is width and dispenser type:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>19.5 cm optic</strong> — shorter width and 150 m per roll for tighter housings
            </li>
            <li>
              <strong>25 cm optic</strong> — wider web and 175 m per roll when the cabinet allows it
            </li>
            <li>
              <strong>21 cm sensor</strong> — 135 m rolls sized for sensor / auto-cut dispensers on
              busy floors where touch-free drying matters
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Measure the dispenser opening before you switch widths. A Dublin site that already runs
            19.5 cm housings should stay on that optic line rather than forcing a 25 cm roll. Cork
            and Galway multi-site groups often standardise one optic width across locations so spare
            rolls transfer between sites without waste.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={MULTI_IMAGE}
                alt="Multi-purpose towel box Ireland — Satino 22×21 cm sheets wholesale for Dublin prep areas"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={GLOVES_IMAGE}
                alt="Disposable gloves Ireland — Spirit LP vinyl wholesale for Cork kitchen hygiene"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Hand towels vs multi-purpose towel boxes, gloves and refuse sacks
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain hand towels are <strong>unprinted warehouse stock</strong> — ordered by the case,
            with no artwork proof and no custom-print minimum. That keeps washroom restocking fast
            when a festival weekend empties every dispenser.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other formats cover different hygiene jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Multi-purpose towel boxes</strong> —{' '}
              <Link href={MULTI_TOWEL_HREF} className="text-blue-600 hover:underline">
                Satino 22×21 cm, 15×200 per case
              </Link>{' '}
              from <strong>€30.23</strong> ex VAT for prep counters and spill wipe-downs rather than
              wall dispensers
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
              <strong>Refuse sacks</strong> — black and clear case packs for washroom and kitchen
              bins; see the{' '}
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
            <li>
              <strong>Plain packaging overview</strong> — how towels sit beside napkins, bags and
              containers on one wholesale order; see{' '}
              <Link
                href="/blog/plain-packaging-wholesale-ireland"
                className="text-blue-600 hover:underline"
              >
                plain packaging wholesale Ireland
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock Z-fold or optic towels for guest washrooms and add gloves plus
            refuse sacks for the kitchen — branding belongs on napkins and takeaway bags, not on the
            hand towel itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of Selpak Z-fold for the guest toilet,
            then adds optic or sensor rolls if a corridor dispenser is fitted. Cork and Galway venues
            with heavier footfall may lean on 25 cm optic or 21 cm sensor first. Multi-site groups
            consolidate hand towels with{' '}
            <Link href={GLOVES_HUB} className="text-blue-600 hover:underline">
              gloves
            </Link>{' '}
            and refuse sacks into higher tiers on one Ashbourne order.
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
            Hand towels move as warehouse stock, not made-to-print jobs. Local buyers who can collect
            often combine Z-fold or optic cases with gloves or refuse sacks on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where washroom stockouts show
            — improvising with the wrong roll width or a half-empty Z-fold pack slows service and
            leaves guests without a dry towel. Plan case counts around your busiest trading days, not
            a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Paper Hygiene hand towels.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order hand towels in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Check which dispenser is fitted — Z-fold sheet, optic roll or sensor roll</li>
            <li>Match sheet size or roll width (21.5×24 cm, 19.5 cm, 21 cm or 25 cm)</li>
            <li>Open Paper Hygiene and pick the plain Selpak SKUs you need</li>
            <li>Match case packs — 12×200 sheets or 6 rolls depending on the line</li>
            <li>Add multi-purpose towel boxes for prep counters if needed</li>
            <li>Add gloves or refuse sacks if one delivery can cover washroom and kitchen</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock hand towels?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain Selpak Z-fold sheets and optic / sensor rolls by the case — tiered wholesale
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
                href={ZFOLD_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Selpak Z-Fold Towels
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
                q: 'Where can I buy hand towels wholesale in Ireland?',
                a: 'PrintNPack stocks plain Paper Hygiene hand towels — Selpak Z-fold 21.5×24 cm, 25 cm and 19.5 cm optic rolls, and 21 cm sensor towels — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between Z-fold and optic roll hand towels?',
                a: 'Z-fold towels are interleaved 21.5×24 cm sheets for a Z-fold dispenser. Optic rolls are continuous 2-ply rolls (25 cm × 175 m or 19.5 cm × 150 m) for roll dispensers. Sensor towels are 21 cm × 135 m rolls for automatic dispensers.',
              },
              {
                q: 'Which Selpak optic towel width should I choose?',
                a: 'Choose 25 cm × 175 m when the dispenser accepts a wider web; choose 19.5 cm × 150 m for tighter housings. Match the roll to the dispenser already fitted.',
              },
              {
                q: 'How does hand towel pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: Z-fold from €18.83, 19.5 cm optic from €54.41, 21 cm sensor from €49.40, 25 cm optic from €78.42. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver hand towels to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Paper Hygiene hand towels to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
            {
              href: '/blog/paper-plates-ireland-sizes-greenspirit-buying-guide',
              src: '/images/plain-packaging/110026.webp',
              title: 'Paper Plates Ireland: Greenspirit Sizes Wholesale Buying Guide',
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
