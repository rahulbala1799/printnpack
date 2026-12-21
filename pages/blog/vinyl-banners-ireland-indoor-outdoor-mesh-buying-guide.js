import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/vinyl-banners-ireland-indoor-outdoor-mesh-buying-guide`;
const HUB_HREF = '/vinyl-banners';
const ROLLUP_HREF = '/roll-up-banners-ireland';
const POSTERS_HREF = '/posters';
const SHOP_SIGNS_HREF = '/signboards-shop-signs-ireland';
const BANNERS_HUB = '/banners-ireland';

const HERO_IMAGE = '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp';
const REAL_ESTATE_IMAGE = '/ifa/product/banner/20221019_184310980133_d01bb8_Real-Estate.webp';
const AUTO_IMAGE = '/ifa/product/banner/20221019_184301869688_fcc9a6_Automobiles.webp';
const MEDIA_IMAGE = '/ifa/product/banner/pvc-banner-media-500x500.webp';
const EXTRA_IMAGE = '/ifa/product/banner/1666183881.webp';
const ROLLUP_IMAGE = '/ifa/product/rollup/1.png';
const SHOP_SIGN_IMAGE = '/ifa/product/foamex/sign-boards-1000x1000.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Vinyl Banners Ireland: Indoor 440gsm vs Outdoor 510gsm vs Mesh Buying Guide',
  description:
    'How to buy vinyl banners in Ireland — indoor 440gsm vs outdoor 510gsm PVC, mesh wind options, double-sided blackout, sizes from 2×4 to 5×10 and custom to 5m, from €25 with no minimum, nationwide from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy vinyl banners in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints PVC vinyl banners in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the vinyl banners page. Local buyers can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose 440gsm or 510gsm vinyl for outdoor use in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '440gsm smooth PVC is the standard indoor and short-term option. For longer outdoor runs — shop fronts, construction sites, sports grounds — choose 510gsm premium outdoor PVC with double-stitched hems and optional windslots. Mesh vinyl is better when wind load on a fence or scaffolding is the main risk.',
      },
    },
    {
      '@type': 'Question',
      name: 'When do I need a mesh vinyl banner instead of solid PVC?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose mesh (about 270–350gsm with roughly 20–40% airflow) for fence wraps, scaffolding covers and exposed sites where solid vinyl would catch too much wind. Solid outdoor PVC with windslots suits most shop-front and event installs under about 3×6 ft; mesh is the cleaner choice for large open mounts.',
      },
    },
    {
      '@type': 'Question',
      name: 'What vinyl banner sizes can I order in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Common sizes are 2×4, 3×6, 4×8 and 5×10 ft, plus custom widths up to 5 m. Finishing includes hemmed edges and reinforced eyelets about every 50 cm, with pole pockets, rope or bungee and windslots available.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much do vinyl banners cost in Ireland and is there a minimum order?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Printed vinyl banners start from €25 for a small PVC banner. There is no minimum order — single banners are available. Exact pricing depends on size, material and finishing; confirm on the vinyl banners quote.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver vinyl banners to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Banners are printed in Ashbourne, Co. Meath with nationwide Ireland delivery. Collection is available locally. Standard turnaround is 3–5 business days, with 24–48 hour rush when available. UK and EU postage is confirmed on the quote when needed.',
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
      name: 'Vinyl Banners Ireland Indoor Outdoor Mesh Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const materialRows = [
  {
    material: 'Standard indoor 440gsm',
    best: 'Interior displays, short promotions, trade-show walls',
    note: 'Smooth PVC, hemmed edges, eyelets every ~50 cm',
  },
  {
    material: 'Premium outdoor 510gsm',
    best: 'Shop fronts, sites, sports grounds, long outdoor runs',
    note: 'Double-stitched hems, windslots, UV-resistant inks',
  },
  {
    material: 'Mesh vinyl 270–350gsm',
    best: 'Fence wraps, scaffolding, high-wind façades',
    note: 'About 20–40% airflow; roughly 80% colour density',
  },
  {
    material: 'Double-sided 650gsm blackout',
    best: 'Lamp posts, hanging aisles, booth dividers',
    note: 'Block-out layer stops show-through both sides',
  },
];

const sizeRows = [
  {
    size: "2' × 4'",
    use: 'Close viewing under about 10 m — small shop fronts and indoor promos',
  },
  {
    size: "3' × 6'",
    use: 'Common outdoor event and retail size; windslots recommended outdoors',
  },
  {
    size: "4' × 8'",
    use: 'Medium viewing 10–30 m — site boards and festival fencing',
  },
  {
    size: "5' × 10'",
    use: 'Longer-distance outdoor advertising and large façades',
  },
  {
    size: 'Custom up to 5 m wide',
    use: 'Scaffolding wraps, building lines and oversized campaign panels',
  },
];

const compareRows = [
  {
    option: 'Vinyl / PVC banner',
    best: 'Hang on fences, buildings, scaffolding and outdoor frames',
    note: 'From €25; no minimum; eyelets and hems standard',
  },
  {
    option: 'Roll-up / pull-up banner',
    best: 'Portable indoor trade shows and foyer displays',
    note: 'Retractable stand — not a fence-mount PVC sheet',
  },
  {
    option: 'Custom posters',
    best: 'Framed indoor A sizes and short paper campaigns',
    note: 'From €8; paper, not weatherproof outdoor vinyl',
  },
  {
    option: 'Shop signs / Foamex',
    best: 'Rigid fascia, pavement A-boards and permanent boards',
    note: 'Board products — different job to hanging PVC',
  },
];

export default function VinylBannersIrelandIndoorOutdoorMeshBuyingGuide() {
  const title =
    'Vinyl Banners Ireland: Indoor 440gsm vs Outdoor 510gsm vs Mesh Buying Guide';
  const description =
    'How to buy vinyl banners in Ireland — indoor 440gsm vs outdoor 510gsm PVC, mesh wind options, double-sided blackout, sizes from 2×4 to 5×10 and custom to 5m, from €25 with no minimum and nationwide delivery from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="vinyl banners ireland, pvc banners ireland, outdoor banners dublin, mesh banners cork, 440gsm vs 510gsm banner, printed banners galway, fence wrap banners ashbourne, double sided vinyl banner ireland, windslot banners ireland, custom vinyl banners nationwide"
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
          content="Vinyl banners Ireland — outdoor PVC banner for Dublin shop fronts and events"
        />
        <meta property="article:published_time" content="2026-12-21" />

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
          <span className="text-slate-900">Vinyl Banners Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">21 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Vinyl Banners Ireland: Indoor 440gsm vs Outdoor 510gsm vs Mesh Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Vinyl banners Ireland — outdoor PVC banner for Dublin shop fronts and events"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={REAL_ESTATE_IMAGE}
                alt="PVC outdoor banners Ireland — property and site advertising for Cork façades"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={AUTO_IMAGE}
                alt="Printed vinyl banners Ireland — motor trade and outdoor promo for Galway dealers"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish retailers, sites, clubs and event teams need weather-ready graphics that hang on a
            fence or façade — not a portable roll-up stand. PrintNPack prints{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              vinyl banners
            </Link>{' '}
            in Ashbourne on <strong>440gsm indoor</strong> and <strong>510gsm outdoor PVC</strong>,
            plus <strong>mesh</strong> and <strong>double-sided blackout</strong> options. Small PVC
            banners start from <strong>€25</strong>, with <strong>no minimum order</strong>.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide sits beside the broader{' '}
            <Link
              href="/blog/banner-printing-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              banner printing Ireland guide
            </Link>{' '}
            and the{' '}
            <Link href="/blog/banner-sizes-ireland" className="text-blue-600 hover:underline">
              banner sizes Ireland
            </Link>{' '}
            overview. It focuses on choosing indoor versus outdoor vinyl, when mesh beats solid PVC,
            and when a roll-up or rigid shop sign is the better buy. Facts come from the live vinyl
            banners catalogue — confirm finishing and size on the quote.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys vinyl banners in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PVC banners suit large-format messaging that must hang outdoors or span a wall without a
            freestanding cassette:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin retailers and gyms announcing openings, sales and seasonal offers on façades</li>
            <li>Cork and Galway construction, property and motor sites that need weatherproof site boards</li>
            <li>GAA clubs, festivals and schools wrapping fences and scaffolding for match days</li>
            <li>Trade teams that want a hanging booth wall rather than a pull-up cassette</li>
            <li>Meath buyers collecting PVC banners with roll-ups, posters or Foamex on one Ashbourne trip</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Indoor 440gsm vs outdoor 510gsm vs mesh vs double-sided
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start with where the banner will live, then pick the material. A dry foyer wall in Dublin
            does not need the same sheet as a Galway pier fence or a Cork scaffolding wrap. PrintNPack
            lists four clear vinyl routes on the product page — match exposure and mount before you
            chase a custom size:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Material</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Catalogue notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {materialRows.map((row) => (
                  <tr key={row.material}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.material}</td>
                    <td className="px-4 py-3 text-slate-700">{row.best}</td>
                    <td className="px-4 py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use <strong>440gsm</strong> for dry indoor walls and short campaigns. Step up to{' '}
            <strong>510gsm outdoor</strong> when rain, sun and wind are part of the brief — the
            catalogue rates outdoor life at roughly <strong>2–3 years</strong> with proper install, and
            indoor banners at <strong>5+ years</strong>. Choose <strong>mesh</strong> when the mount
            is a fence or scaffold in open weather; the perforated sheet lets air through so you do
            not rely only on windslots. Choose <strong>650gsm double-sided blackout</strong> when both
            faces must read cleanly without show-through.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={MEDIA_IMAGE}
                alt="PVC banner media Ireland — 440gsm and 510gsm vinyl stock for Ashbourne print"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={EXTRA_IMAGE}
                alt="Outdoor vinyl banners Ireland — UV-printed PVC for Dublin and Cork events"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Vinyl banner sizes Ireland — standard feet sizes and custom width
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match viewing distance before you customise. Catalogue common sizes are:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Size</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sizeRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Finishing includes <strong>hemmed edges</strong> and <strong>reinforced eyelets</strong>{' '}
            about every 50 cm as standard, with pole pockets, rope or bungee cords and windslots on
            request. For outdoor solid PVC larger than about <strong>3′ × 6′</strong>, or any open
            elevated mount, the catalogue recommends windslots — or switch to mesh so air passes
            through the face. Custom widths run up to <strong>5 m</strong> on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              vinyl banners
            </Link>{' '}
            page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Vinyl banners vs roll-ups, posters and shop signs
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Vinyl banners are <strong>large PVC sheets</strong> for hanging installs. Other Ashbourne
            formats cover different jobs:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Option</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {compareRows.map((row) => (
                  <tr key={row.option}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.option}</td>
                    <td className="px-4 py-3 text-slate-700">{row.best}</td>
                    <td className="px-4 py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              <strong>Roll-up banners</strong> — portable indoor displays; see the{' '}
              <Link
                href="/blog/roll-up-banners-ireland-guide"
                className="text-blue-600 hover:underline"
              >
                roll-up banners Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={ROLLUP_HREF} className="text-blue-600 hover:underline">
                roll-up banners Ireland
              </Link>
            </li>
            <li>
              <strong>Custom posters</strong> — paper A sizes for frames and windows; see the{' '}
              <Link
                href="/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide"
                className="text-blue-600 hover:underline"
              >
                custom posters Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={POSTERS_HREF} className="text-blue-600 hover:underline">
                posters
              </Link>
            </li>
            <li>
              <strong>Shop signs</strong> — rigid fascia, lightbox and A-board work; see the{' '}
              <Link
                href="/blog/shop-signs-ireland-fascia-lightbox-aboard-buying-guide"
                className="text-blue-600 hover:underline"
              >
                shop signs Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={SHOP_SIGNS_HREF} className="text-blue-600 hover:underline">
                shop signs Ireland
              </Link>
            </li>
            <li>
              <strong>Banners hub</strong> — all banner types in one place at{' '}
              <Link href={BANNERS_HUB} className="text-blue-600 hover:underline">
                banners Ireland
              </Link>
            </li>
          </ul>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={ROLLUP_IMAGE}
                alt="Roll-up banners Ireland — portable pull-up display vs hanging PVC vinyl"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={SHOP_SIGN_IMAGE}
                alt="Shop signs Ireland — rigid Foamex fascia boards vs outdoor vinyl banners"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Price, MOQ and turnaround — what the catalogue states
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Vinyl banners start from <strong>€25</strong> for a small PVC banner. There is{' '}
            <strong>no minimum order</strong> — single banners are fine. Print is full-colour UV
            (eco-solvent or latex) up to about <strong>1440 dpi</strong>, with waterproof outdoor
            performance rated roughly <strong>−20°C to +70°C</strong>. Standard production is{' '}
            <strong>3–5 business days</strong>, with <strong>24–48 hour rush</strong> available.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Configure size, material and finishing on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              vinyl banners
            </Link>{' '}
            page and request a quote. Do not invent per-size list rates beyond the published from-€25
            starting point — the quote is the source of truth for your exact banner.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Vinyl banners
            ship as made-to-print jobs after proof and production, folded or rolled to protect the
            print and eyelets in transit.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Local buyers often collect a PVC banner with a roll-up, Foamex board or poster set on the
            same Ashbourne pickup — useful when a shop opening or match day needs more than one
            format. For multi-site Irish campaigns, order matching outdoor stock once and ship to each
            county rather than mixing materials mid-run.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is confirmed on the quote when needed; this guide focuses on Irish
            buyers, which is the core vinyl banner service from Ashbourne.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order vinyl banners in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure the fence, façade or frame and note indoor versus outdoor exposure</li>
            <li>Pick 440gsm indoor, 510gsm outdoor, mesh or double-sided blackout</li>
            <li>Choose a standard feet size or a custom width up to 5 m</li>
            <li>Add windslots for larger outdoor solid PVC — or switch to mesh in high wind</li>
            <li>Confirm eyelets, pole pockets or rope/bungee finishing for the install method</li>
            <li>Open the vinyl banners page and request a quote from a single banner upwards</li>
            <li>Approve the proof, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to print vinyl banners?</p>
            <p className="text-slate-400 text-sm mb-4">
              Indoor 440gsm, outdoor 510gsm, mesh and double-sided options — from €25, no minimum,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Order Vinyl Banners Ireland →
              </Link>
              <Link
                href={ROLLUP_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare Roll-Up Banners
              </Link>
              <Link
                href="/quote?product=Vinyl+Banners"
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
                q: 'Where can I buy vinyl banners in Ireland?',
                a: 'PrintNPack prints PVC vinyl banners in Ashbourne, Co. Meath and delivers to Dublin, Cork, Galway and nationwide. Order from a single banner on the vinyl banners page.',
              },
              {
                q: 'Should I choose 440gsm or 510gsm vinyl for outdoor use in Ireland?',
                a: '440gsm suits indoor and short promotions. For longer outdoor runs choose 510gsm premium outdoor PVC with double-stitched hems and optional windslots. Use mesh when wind load on a fence or scaffold is the main risk.',
              },
              {
                q: 'When do I need a mesh vinyl banner instead of solid PVC?',
                a: 'Choose mesh (about 270–350gsm with roughly 20–40% airflow) for fence wraps, scaffolding covers and exposed sites. Solid outdoor PVC with windslots suits most shop-front and event installs.',
              },
              {
                q: 'What vinyl banner sizes can I order in Ireland?',
                a: 'Common sizes are 2×4, 3×6, 4×8 and 5×10 ft, plus custom widths up to 5 m. Hemmed edges and reinforced eyelets about every 50 cm are standard.',
              },
              {
                q: 'How much do vinyl banners cost in Ireland and is there a minimum order?',
                a: 'From €25 for a small PVC banner. No minimum order — single banners are available. Confirm exact pricing on the vinyl banners quote.',
              },
              {
                q: 'Do you deliver vinyl banners to Dublin, Cork and Galway?',
                a: 'Yes. We deliver across Ireland from Ashbourne, with collection available in Co. Meath. Standard turnaround is 3–5 business days, with 24–48 hour rush when available. UK and EU postage is confirmed on the quote when needed.',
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
              href: '/blog/banner-printing-ireland-guide',
              src: HERO_IMAGE,
              title: 'Banner Printing Ireland Guide',
            },
            {
              href: '/blog/banner-sizes-ireland',
              src: REAL_ESTATE_IMAGE,
              title: 'Banner Sizes Ireland',
            },
            {
              href: '/blog/roll-up-banners-ireland-guide',
              src: ROLLUP_IMAGE,
              title: 'Roll-Up Banners Ireland Guide',
            },
            {
              href: '/blog/shop-signs-ireland-fascia-lightbox-aboard-buying-guide',
              src: SHOP_SIGN_IMAGE,
              title: 'Shop Signs Ireland Buying Guide',
            },
          ].map(({ href, src, title: relatedTitle }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="relative w-16 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                <Image src={src} alt={relatedTitle} fill className="object-cover" sizes="64px" />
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
