import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/correx-boards-ireland-thickness-sizes-outdoor-buying-guide`;
const HUB_HREF = '/correx-boards';
const FOAMEX_HREF = '/foamex-boards';
const VINYL_HREF = '/vinyl-banners';
const POSTERS_HREF = '/posters';
const SHOP_SIGNS_HREF = '/blog/shop-signs-ireland-fascia-lightbox-aboard-buying-guide';

const HERO_IMAGE = '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets.jpg';
const SIGNS_IMAGE = '/ifa/product/corriboard/corrugated-plastic-signs.jpg';
const YARD_IMAGE = '/ifa/product/corriboard/coroplast-yard-signs.jpg';
const SIGNS_ALT_IMAGE = '/ifa/product/corriboard/corrugated-plastic-signs-3.jpg';
const SHEET_ALT_IMAGE = '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets-1.jpg';
const FOAMEX_IMAGE = '/ifa/product/foamex/foam-board-printing-1000x1000.webp';
const BANNER_IMAGE =
  '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp';
const POSTER_IMAGE = '/ifa/product/Poster/single_poster.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Correx Boards Ireland: 2mm–8mm Thickness, Sizes & Outdoor vs Foamex Buying Guide',
  description:
    'How to buy Correx / corriboard boards in Ireland — 2mm to 8mm thickness, A0–A2 and site sizes up to 2440×1220 mm, from €10 per board, outdoor vs Foamex, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy Correx boards in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints Correx / corriboard boards in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the Correx boards page from €10 per board. Local buyers can collect.',
      },
    },
    {
      '@type': 'Question',
      name: 'What Correx thickness should I choose — 2mm, 4mm or 8mm?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '2mm/3mm is the lightweight option for short-term or high-volume signs. 4mm is the standard all-rounder for most Irish outdoor work and typically looks good for about 12 months. 5mm/8mm is the heavy-duty choice for exposed sites and longer outdoor life — 8mm can last 18–24 months.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy Correx or Foamex boards?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose Correx for weather-resistant outdoor signage — election, estate agent, construction and event boards — from €10 per board. Choose Foamex for rigid indoor exhibitions and retail displays — Foamex starts from €15 per board and is not a long-term outdoor material.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sizes of Correx boards can I order in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard sizes include A0, A1, A2, 600×450 mm, 800×600 mm and 1220×813 mm, with custom sizes up to 2440×1220 mm (8ft × 4ft). Configure thickness and size on the Correx boards page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there a minimum order for Correx boards?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'There is no minimum for standard white boards. Coloured boards (black, yellow or blue) have a minimum order of 10. Volume price breaks apply at 10, 25, 50 and 100+ units of the same design. Standard lead time is 1–3 business days.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver Correx boards to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Correx boards are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county in Ireland.',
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
      name: 'Correx Boards Ireland Thickness Sizes Outdoor Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const thicknessRows = [
  {
    thickness: '2mm / 3mm',
    role: 'Lightweight',
    bestFor:
      'Short-term promotions, high-volume campaigns, sheltered outdoor or indoor hangings',
  },
  {
    thickness: '4mm (standard)',
    role: 'All-rounder',
    bestFor:
      'Election signs, estate boards, construction info and most Irish outdoor jobs',
  },
  {
    thickness: '5mm / 8mm',
    role: 'Heavy duty',
    bestFor:
      'Exposed sites, larger formats and longer outdoor life (8mm typically 18–24 months)',
  },
  {
    thickness: 'Staked system',
    role: 'Lawn / ground kit',
    bestFor:
      'H-stakes or wire frames with stake slots for yard, campaign and directional signs',
  },
];

const sizeRows = [
  {
    size: 'A2 / A1 / A0',
    use: 'Point-of-sale, campaign posters and large site notices on Correx',
  },
  {
    size: '600 × 450 mm',
    use: 'Compact pavement, fence and directional boards',
  },
  {
    size: '800 × 600 mm',
    use: 'Common estate-agent and mid-size outdoor board',
  },
  {
    size: '1220 × 813 mm',
    use: 'Larger site and property boards without jumping to full sheet',
  },
  {
    size: 'Custom up to 2440 × 1220 mm',
    use: 'Full 8ft × 4ft sheet cuts for construction and large outdoor graphics',
  },
];

export default function CorrexBoardsIrelandThicknessSizesOutdoorBuyingGuide() {
  const title =
    'Correx Boards Ireland: 2mm–8mm Thickness, Sizes & Outdoor vs Foamex Buying Guide';
  const description =
    'How to buy Correx / corriboard boards in Ireland — 2mm to 8mm thickness, A0–A2 and site sizes up to 2440×1220 mm, from €10 per board, outdoor vs Foamex, with nationwide delivery from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="correx boards ireland, corriboard ireland, correx thickness 2mm 4mm 8mm, outdoor correx vs foamex ireland, election signs dublin, estate agent boards cork, construction site boards galway, corriboard ashbourne, correx boards from €10, waterproof outdoor signs ireland"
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
          content="Correx boards Ireland — outdoor corriboard sheets for Dublin election and site signs"
        />
        <meta property="article:published_time" content="2026-12-25" />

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
          <span className="text-slate-900">Correx Boards Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">25 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Correx Boards Ireland: 2mm–8mm Thickness, Sizes &amp; Outdoor vs Foamex Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Correx boards Ireland — outdoor corriboard sheets for Dublin election and site signs"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={SIGNS_IMAGE}
                alt="Corriboard signs Ireland — printed Correx outdoor boards for Cork campaigns"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={YARD_IMAGE}
                alt="Correx yard signs Ireland — staked outdoor boards for Galway property and events"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish campaigns, estate agents and site managers need outdoor boards that survive rain
            and wind — without paying for indoor exhibition board. PrintNPack prints{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Correx / corriboard boards
            </Link>{' '}
            in Ashbourne on twin-wall polypropylene from <strong>2 mm to 8 mm</strong>, cut to A sizes
            and site formats up to <strong>2440 × 1220 mm</strong>. Boards start from{' '}
            <strong>€10</strong>, with no minimum on standard white stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide is the practical thickness-and-size path after the overview:{' '}
            <Link
              href="/blog/corriboard-boards-ireland"
              className="text-blue-600 hover:underline"
            >
              corriboard boards Ireland
            </Link>
            . It focuses on when to pick 2 mm/3 mm versus 4 mm versus 5 mm/8 mm, which sizes suit
            elections and construction, when a staked kit helps, and when rigid indoor{' '}
            <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
              Foamex
            </Link>{' '}
            is the better buy. Facts come from the live product catalogue — always confirm the quote
            builder on the Correx page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys Correx boards in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Correx (also called corriboard, Corflute or corrugated plastic) is the outdoor workhorse
            for short- to medium-term Irish signage:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin and Meath election and political campaign teams needing fast volume runs</li>
            <li>Cork and Galway estate agents refreshing property and directional boards</li>
            <li>Construction and facilities managers posting site safety and access information</li>
            <li>Festival, GAA and outdoor event crews needing waterproof directional signage</li>
            <li>Buyers who collect Correx with Foamex, posters or vinyl banners on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Correx thickness Ireland — 2mm/3mm vs 4mm vs 5mm/8mm
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Thickness drives rigidity, wind performance and outdoor life. PrintNPack groups options
            as lightweight, standard, heavy-duty and staked systems:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Thickness</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Role</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {thicknessRows.map((row) => (
                  <tr key={row.thickness}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.thickness}</td>
                    <td className="px-4 py-3 text-slate-700">{row.role}</td>
                    <td className="px-4 py-3 text-slate-700">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">
            <strong>4 mm</strong> is the catalogue standard for most outdoor jobs and typically keeps
            a good appearance for about <strong>12 months</strong> in average Irish conditions.
            Step up to <strong>5 mm / 8 mm</strong> for exposed locations and larger formats —{' '}
            <strong>8 mm</strong> can last <strong>18–24 months</strong>. Overall outdoor lifespan
            across the range is roughly <strong>6–24 months</strong>, depending on thickness and
            weather; the print usually fades before the board fails.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Mounting matters as much as thickness. Cable ties through pre-drilled holes suit fencing
            and posts; screws with washers suit walls; H-stakes or wire frames suit lawns and soft
            ground. Ask for stake slots or eyelets when you configure the board so the hardware matches
            how the sign will go up on site in Dublin, Cork or Galway.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={SIGNS_ALT_IMAGE}
                alt="Correx boards Ireland — UV-printed outdoor corriboard for Dublin campaigns"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={SHEET_ALT_IMAGE}
                alt="Correx sheet stock Ireland — twin-wall polypropylene boards cut in Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Correx board sizes Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match the fence, stake, wall or pavement space you already have, then pick a standard size
            before you go fully custom:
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
          <p className="text-slate-700 leading-relaxed mb-4">
            Maximum sheet size is <strong>2440 × 1220 mm (8ft × 4ft)</strong>. Finishing options
            include cut-to-shape, rounded corners, drill holes, stake slots and eyelets — useful when
            you cable-tie to fencing or mount on posts.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            For election and property campaigns, many Irish buyers reorder the same size pack week to
            week and change only the artwork. Keep a note of the thickness and size that fitted your
            last run so reorders stay consistent across counties.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Single-sided vs double-sided, white vs coloured board
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Boards are direct UV flatbed printed with outdoor-grade inks. White board is the standard
            substrate; black, yellow and blue boards are available with a{' '}
            <strong>minimum of 10</strong>.
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              <strong>Single-sided</strong> — wall, fence and one-way viewing signs
            </li>
            <li>
              <strong>Double-sided</strong> — elections, directional boards and estate signs where
              traffic approaches from both ways; use at least <strong>4 mm</strong> for premium
              double-sided work to limit show-through
            </li>
            <li>
              <strong>White ink</strong> is available when printing on coloured board stock
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Correx vs Foamex, vinyl banners and paper posters
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Correx is <strong>weather-resistant corrugated plastic</strong> for outdoor Irish use.
            Other Ashbourne formats cover different jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Foamex boards</strong> — rigid expanded PVC from{' '}
              <strong>€15 per board</strong> for indoor exhibitions and retail; see the{' '}
              <Link
                href="/blog/foamex-boards-ireland-guide"
                className="text-blue-600 hover:underline"
              >
                Foamex boards Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
                Foamex boards
              </Link>
              . Foamex is not a long-term outdoor substitute for Correx.
            </li>
            <li>
              <strong>Vinyl banners</strong> — flexible PVC for large outdoor messaging and mesh
              wind options; see the{' '}
              <Link
                href="/blog/vinyl-banners-ireland-indoor-outdoor-mesh-buying-guide"
                className="text-blue-600 hover:underline"
              >
                vinyl banners Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={VINYL_HREF} className="text-blue-600 hover:underline">
                vinyl banners
              </Link>
            </li>
            <li>
              <strong>Paper posters</strong> — flat indoor prints from €8; see the{' '}
              <Link
                href="/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide"
                className="text-blue-600 hover:underline"
              >
                custom posters Ireland sizes guide
              </Link>{' '}
              and{' '}
              <Link href={POSTERS_HREF} className="text-blue-600 hover:underline">
                posters
              </Link>
            </li>
            <li>
              <strong>Shop fascia and A-boards</strong> — permanent frontage rather than temporary
              Correx; see the{' '}
              <Link href={SHOP_SIGNS_HREF} className="text-blue-600 hover:underline">
                shop signs Ireland buying guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            The usual Irish mix is Correx for outdoor campaigns and sites, Foamex for indoor stands,
            vinyl for large flexible banners, and paper posters for framed windows — not one material
            stretched to every job.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FOAMEX_IMAGE}
                alt="Foamex vs Correx Ireland — indoor Foamex boards compared with outdoor corriboard"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={YARD_IMAGE}
                alt="Staked Correx Ireland — H-stake yard signs for Dublin and Cork outdoor campaigns"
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
            Correx boards start from <strong>€10 per board</strong>. There is{' '}
            <strong>no minimum</strong> for standard white boards; coloured boards need{' '}
            <strong>MOQ 10</strong>. Volume price breaks apply at <strong>10, 25, 50 and 100+</strong>{' '}
            units of the same design. Standard production is <strong>1–3 business days</strong>.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Configure thickness, size and finishing on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Correx boards
            </Link>{' '}
            page and request a quote. Do not invent per-size list rates beyond the published from-€10
            starting point — the quote builder is the source of truth for your exact run.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Correx ships
            as made-to-print boards after production, not as warehouse carton stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide focuses on Irish outdoor buyers, which is the core Correx service from
            Ashbourne. UK or Europe postage is only confirmed when a quote specifically needs it —
            do not assume UK rates apply to a standard Ireland dispatch. Local Meath and north Dublin
            buyers often collect the same day the boards are ready, which helps last-minute campaign
            and site deadlines.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order Correx boards in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide if the board lives outdoors in Irish weather or indoors only</li>
            <li>Pick 2 mm/3 mm for short runs, 4 mm for most jobs, or 5 mm/8 mm for exposed sites</li>
            <li>Choose an A size, 600×450, 800×600, 1220×813 or a custom cut up to 2440×1220 mm</li>
            <li>Add double-sided print, drill holes, stake slots or a staked H-stake kit if needed</li>
            <li>Switch to Foamex if the display is indoor-only and needs a rigid exhibition feel</li>
            <li>Open the Correx quote builder and set quantity — from 1 on white stock</li>
            <li>Approve the artwork, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to order Correx boards?</p>
            <p className="text-slate-400 text-sm mb-4">
              2 mm–8 mm outdoor corriboard — A sizes and site cuts up to 8ft × 4ft, from €10, printed
              in Ashbourne and delivered across Ireland.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Order Correx Boards Ireland →
              </Link>
              <Link
                href={FOAMEX_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare Foamex Boards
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
                q: 'Where can I buy Correx boards in Ireland?',
                a: 'PrintNPack prints Correx / corriboard boards in Ashbourne, Co. Meath and delivers to Dublin, Cork, Galway and nationwide. Order from €10 per board on the Correx boards page.',
              },
              {
                q: 'What Correx thickness should I choose — 2mm, 4mm or 8mm?',
                a: '2mm/3mm for lightweight short-term runs, 4mm for most outdoor Irish jobs (about 12 months typical appearance), and 5mm/8mm for exposed or longer outdoor use — 8mm can last 18–24 months.',
              },
              {
                q: 'Should I buy Correx or Foamex boards?',
                a: 'Correx from €10 for outdoor weather-resistant signs. Foamex from €15 for rigid indoor exhibitions and retail — Foamex is not a long-term outdoor material.',
              },
              {
                q: 'What sizes of Correx boards can I order in Ireland?',
                a: 'A0, A1, A2, 600×450 mm, 800×600 mm, 1220×813 mm, plus custom sizes up to 2440×1220 mm.',
              },
              {
                q: 'Is there a minimum order for Correx boards?',
                a: 'No minimum for standard white boards. Coloured boards need MOQ 10. Price breaks at 10, 25, 50 and 100+. Lead time is 1–3 business days.',
              },
              {
                q: 'Do you deliver Correx boards to Dublin, Cork and Galway?',
                a: 'Yes. We deliver across Ireland from Ashbourne, with collection available in Co. Meath.',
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
              href: '/blog/corriboard-boards-ireland',
              src: SIGNS_IMAGE,
              title: 'Corriboard Boards Ireland Overview',
            },
            {
              href: '/blog/foamex-boards-ireland-guide',
              src: FOAMEX_IMAGE,
              title: 'Foamex Boards Ireland Guide',
            },
            {
              href: '/blog/vinyl-banners-ireland-indoor-outdoor-mesh-buying-guide',
              src: BANNER_IMAGE,
              title: 'Vinyl Banners Ireland Buying Guide',
            },
            {
              href: '/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide',
              src: POSTER_IMAGE,
              title: 'Custom Posters Ireland Sizes Guide',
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
