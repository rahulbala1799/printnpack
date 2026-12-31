import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/a5-leaflets-ireland-folds-gsm-laminate-buying-guide`;
const HUB_HREF = '/products/leaflets-a5';
const LEAFLETS_HREF = '/services/leaflets';
const PREMIUM_HREF = '/premium-leaflets-ireland';
const POSTERS_HREF = '/posters';
const BUSINESS_CARDS_HREF = '/business-cards-ireland';

const HERO_IMAGE = '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg';
const HALF_FOLD_IMAGE = '/ifa/product/Bifold/Redpixel-bi-fold-Brochure-A4_900x600_02-800x533.jpg';
const TRI_FOLD_IMAGE = '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_04-800x533.jpg';
const SIZE_GUIDE_IMAGE = '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg';
const PREMIUM_IMAGE = '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-gold.jpg';
const POSTER_IMAGE = '/ifa/product/Poster/single_poster.jpg';
const BUSINESS_CARD_IMAGE =
  '/images/products/business-cards/business-cards-ireland-stack.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'A5 Leaflets Ireland: Folds vs GSM vs Laminate Buying Guide',
  description:
    'How to buy A5 leaflets in Ireland — 148×210 mm no-fold vs half fold vs tri-fold/Z-fold, 90–350 gsm stocks, matt or gloss laminate, MOQ 100 from €0.08, printed for Dublin, Cork and Galway from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-31',
  dateModified: '2026-12-31',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy A5 leaflets in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints A5 leaflets (148 × 210 mm) with full-colour double-sided print, multiple folds, 90–350 gsm stocks and optional matt or gloss lamination. Orders start from €0.08 with a minimum of 100, lead time 3–5 business days, with nationwide delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and every county.',
      },
    },
    {
      '@type': 'Question',
      name: 'What fold options are available on A5 leaflets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A5 fold types are No Fold (flat 148 × 210 mm), Half Fold (74 × 210 mm when folded), Tri-Fold and Z-Fold (about 49.3 × 210 mm when folded), plus Gate Fold. Additional charges may apply for folded formats.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which gsm should I choose for A5 leaflets in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Catalogue stocks run from 90 gsm (ultra light mass mailings) through 130 gsm flyers, 170 gsm professional brochures and menus, then 250 gsm, 300 gsm and 350 gsm for premium and ultra-premium feel. Most Irish café and SME handouts sit comfortably at 130–170 gsm; step up when the leaflet should feel like thin card.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do A5 leaflets need matt or gloss laminate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No lamination is the most economical and writeable option. Matt lamination adds fingerprint resistance and a soft premium feel. Gloss lamination boosts colour, durability and moisture resistance but can show fingerprints and glare. Choose laminate when leaflets are handled often or sit on counters; skip it for short door-drop runs.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order and starting price for A5 leaflets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Minimum order is 100 leaflets. Catalogue pricing starts from €0.08. Bulk discounts are listed at 500 (10%), 1,000 (15%), 2,500 (20%) and 5,000 (25%). Lead time is 3–5 business days.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver A5 leaflets to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. A5 leaflets are produced for nationwide Irish delivery from Ashbourne, Co. Meath — including Dublin, Cork, Galway and every county. Local buyers can arrange collection. UK or Europe postage is confirmed on the quote when needed.',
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
      name: 'A5 Leaflets Ireland Folds GSM Laminate Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const foldRows = [
  {
    fold: 'No Fold',
    size: '148 × 210 mm',
    use: 'Price lists, menus, flat flyers and event handouts',
  },
  {
    fold: 'Half Fold',
    size: '74 × 210 mm folded',
    use: 'Simple 4-panel programmes and short brochures',
  },
  {
    fold: 'Tri-Fold',
    size: '≈49.3 × 210 mm folded',
    use: 'Six panels for services, offers and step-by-step guides',
  },
  {
    fold: 'Z-Fold',
    size: '≈49.3 × 210 mm folded',
    use: 'Timelines and sequential processes that open in order',
  },
  {
    fold: 'Gate Fold',
    size: 'Quoted with fold charges',
    use: 'Premium reveal layouts — confirm extra charges on order',
  },
];

const gsmRows = [
  {
    gsm: '90 gsm',
    feel: 'Ultra light',
    bestFor: 'Mass mailings, inserts and temporary promotions',
  },
  {
    gsm: '130 gsm',
    feel: 'Light flyer stock',
    bestFor: 'Everyday flyers, handouts and door drops',
  },
  {
    gsm: '170 gsm',
    feel: 'Medium / professional',
    bestFor: 'Business brochures, menus and branded leaflets',
  },
  {
    gsm: '250 gsm',
    feel: 'Heavy',
    bestFor: 'Premium brochures and product catalogues',
  },
  {
    gsm: '300–350 gsm',
    feel: 'Premium / ultra premium',
    bestFor: 'Luxury presentations and high-end marketing',
  },
];

export default function A5LeafletsIrelandFoldsGsmLaminateBuyingGuide() {
  const title =
    'A5 Leaflets Ireland: Folds vs GSM vs Laminate Buying Guide';
  const description =
    'How to buy A5 leaflets in Ireland — 148×210 mm no-fold vs half fold vs tri-fold/Z-fold, 90–350 gsm stocks, matt or gloss laminate, MOQ 100 from €0.08, printed for Dublin, Cork and Galway from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="a5 leaflets ireland, a5 flyer printing dublin, leaflet folds ireland, leaflet gsm ireland, laminated leaflets cork, tri fold leaflets galway, a5 leaflet moq ashbourne, leaflet printing ireland buying guide, half fold leaflets ireland, custom a5 leaflets ireland"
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
          content="A5 leaflets Ireland — flat no-fold flyer print for Dublin cafés and door drops"
        />
        <meta property="article:published_time" content="2026-12-31" />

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
          <span className="text-slate-900">A5 Leaflets Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">31 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          A5 Leaflets Ireland: Folds vs GSM vs Laminate Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="A5 leaflets Ireland — flat no-fold flyer print for Dublin cafés and door drops"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={HALF_FOLD_IMAGE}
                alt="Half fold A5 leaflets Ireland — booklet-style flyers for Cork event programmes"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={TRI_FOLD_IMAGE}
                alt="Tri-fold A5 leaflets Ireland — six-panel brochures for Galway local businesses"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A5 is the workhorse leaflet size for Irish cafés, takeaways, clinics and local SMEs —
            large enough to explain an offer, small enough for handouts and letterboxes. PrintNPack’s{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              A5 leaflets
            </Link>{' '}
            are <strong>148 × 210 mm</strong>, full-colour and double-sided, with folds from flat to
            tri-fold/Z-fold, stocks from <strong>90–350 gsm</strong>, optional matt or gloss
            laminate, a <strong>minimum of 100</strong>, and catalogue pricing from{' '}
            <strong>€0.08</strong>.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide is the A5-specific buying path after the broader{' '}
            <Link
              href="/blog/leaflet-printing-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              leaflet printing Ireland guide
            </Link>
            . It focuses on choosing a fold, gsm and laminate for door drops and counter handouts —
            not special metallic or PVC stocks, which live on{' '}
            <Link href={PREMIUM_HREF} className="text-blue-600 hover:underline">
              premium leaflets Ireland
            </Link>
            . Facts come from the live catalogue — confirm your exact quote on the product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys A5 leaflets in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A5 suits mid-length messaging where A6 feels cramped and A4 is too large to hand out
            comfortably:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and takeaways refreshing menus, offers and loyalty push pieces</li>
            <li>Cork and Galway retailers, salons and clinics explaining services at the till</li>
            <li>Estate agents, trades and local SMEs running letterbox door drops</li>
            <li>Event, club and festival teams needing compact programmes or info sheets</li>
            <li>
              Meath buyers collecting leaflets with{' '}
              <Link href={BUSINESS_CARDS_HREF} className="text-blue-600 hover:underline">
                business cards
              </Link>{' '}
              or posters from Ashbourne on one trip
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            A5 fold options — flat, half, tri-fold, Z-fold and gate
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start with how people will open the piece, then match a fold. Flat A5 maximises one
            uninterrupted sheet; folds create panels and a smaller finished size for pockets and
            envelopes. Catalogue fold types (additional charges may apply on folded formats):
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Fold</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Finished size</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {foldRows.map((row) => (
                  <tr key={row.fold}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.fold}</td>
                    <td className="px-4 py-3 text-slate-700">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">
            Keep critical logos and offers clear of fold lines. Design tips on the A5 product page
            include a 5 mm safe margin from edges, minimum 8 pt body / 12 pt headings, 3 mm bleed for
            edge-to-edge colour, 300 dpi artwork and CMYK for accurate colour.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Flat no-fold A5 is usually the fastest and most economical choice for single-offer
            promotions. Choose half fold when you want a natural cover-and-inside story. Tri-fold and
            Z-fold pack six panels into an envelope-friendly finished size — useful for service menus
            and multi-step offers — while gate fold is the premium reveal option when the budget
            allows the listed fold surcharge.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={HALF_FOLD_IMAGE}
                alt="A5 half fold leaflets Ireland — four-panel booklet for Dublin events"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={TRI_FOLD_IMAGE}
                alt="A5 tri-fold leaflets Ireland — compact six-panel flyer for Cork door drops"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Paper weight — 90 gsm to 350 gsm
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Higher gsm means thicker, more substantial paper. The A5 catalogue lists stocks from
            ultra-light through card-like premium:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Weight</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Feel</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {gsmRows.map((row) => (
                  <tr key={row.gsm}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.gsm}</td>
                    <td className="px-4 py-3 text-slate-700">{row.feel}</td>
                    <td className="px-4 py-3 text-slate-700">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            For most Irish door drops and till handouts, <strong>130 gsm</strong> balances cost and
            durability; step to <strong>170 gsm</strong> when the leaflet should feel like a proper
            brochure or menu. Use 250–350 gsm when the piece should read as thin card. Eco options
            include recycled stocks — standard uncoated contains at least 30% recycled content, with
            100% recycled available on request, and papers from FSC-certified sources.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Finishes and laminate — uncoated, silk, gloss, matt
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Paper finishes on A5 leaflets include <strong>uncoated</strong>, <strong>silk</strong>,{' '}
            <strong>gloss</strong> and <strong>matt</strong>, with optional{' '}
            <strong>matt laminated</strong> or <strong>gloss laminated</strong> coats:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Uncoated</strong> — natural feel, writeable, good for reply forms and notes
            </li>
            <li>
              <strong>Silk</strong> — subtle sheen and smooth colour for everyday business leaflets
            </li>
            <li>
              <strong>Gloss</strong> — high shine and colour pop for photo-led promotions
            </li>
            <li>
              <strong>Matt</strong> — non-reflective, quieter premium look
            </li>
            <li>
              <strong>No laminate</strong> — most economical; can still be written on
            </li>
            <li>
              <strong>Matt laminate</strong> — fingerprint resistant, soft premium feel
            </li>
            <li>
              <strong>Gloss laminate</strong> — strong durability and colour boost; can glare or show
              fingerprints
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Skip laminate for short campaigns and high-volume door drops. Add it when leaflets live
            on a counter, get passed around often, or need extra moisture resistance — laminate is
            not a substitute for outdoor PVC or board signage.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            A5 vs A6, A4, posters and premium special materials
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A5 is half of A4 and twice A6 — compact enough for letterboxes, with more content room
            than pocket A6. Other Ashbourne formats cover different jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>All leaflet sizes</strong> — start on the{' '}
              <Link href={LEAFLETS_HREF} className="text-blue-600 hover:underline">
                leaflets Ireland
              </Link>{' '}
              service page, then open the A5 product for fold and gsm detail
            </li>
            <li>
              <strong>Premium special materials</strong> — metallic gold/silver/white, pearl marble,
              sulfate cardboard and waterproof PVC; see the{' '}
              <Link
                href="/blog/premium-leaflets-ireland-materials-buying-guide"
                className="text-blue-600 hover:underline"
              >
                premium leaflets Ireland materials guide
              </Link>
            </li>
            <li>
              <strong>Custom posters</strong> — wall and window display rather than handouts; from
              €8 with no minimum —{' '}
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
              <strong>Business cards</strong> — pocket contact pieces rather than multi-panel offers;{' '}
              <Link
                href="/blog/business-cards-ireland-quantities-buying-guide"
                className="text-blue-600 hover:underline"
              >
                business cards Ireland quantities guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            The usual Irish mix is A5 for handouts and door drops, posters for windows, and premium
            stocks only when the finish is the message.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={SIZE_GUIDE_IMAGE}
                alt="Leaflet size guide Ireland — A5 handout scale vs larger A formats Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={PREMIUM_IMAGE}
                alt="Premium leaflets Ireland — metallic gold special material vs standard A5 stock"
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
            A5 leaflets start from <strong>€0.08</strong>. The{' '}
            <strong>minimum order is 100</strong>. Standard lead time is{' '}
            <strong>3–5 business days</strong>. Listed bulk discounts are:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>500 leaflets — 10%</li>
            <li>1,000 leaflets — 15%</li>
            <li>2,500 leaflets — 20%</li>
            <li>5,000 leaflets — 25%</li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Configure fold, gsm, finish, laminate and quantity on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              A5 leaflets
            </Link>{' '}
            page. Do not invent mid-tier unit rates beyond the published from-€0.08 starting point
            and listed discount tiers — the product quote is the source of truth for your run.
            Sample packs of stocks, finishes and folds are available on request.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath
            collections, with nationwide dispatch for Cork, Galway, Limerick and every other county.
            A5 leaflets ship as made-to-print jobs after artwork and production, not as warehouse
            carton stock. Many Irish buyers pair a leaflet run with business cards or a small poster
            set so one Ashbourne pickup covers the full campaign kit.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            For door drops, plan quantity against the estates or town centres you will cover, then
            use the listed bulk discount steps (500 / 1,000 / 2,500 / 5,000) rather than guessing a
            mid-tier unit price. Print-ready PDF with embedded fonts or outlined type is preferred;
            high-resolution JPEG is accepted, but PDF keeps layout more reliable at press.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is confirmed on the quote when needed; this guide focuses on Irish
            buyers, which is the core A5 leaflet service from Ashbourne.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order A5 leaflets in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide whether you need a flat flyer or a folded brochure for pockets/envelopes</li>
            <li>Pick No Fold, Half Fold, Tri-Fold, Z-Fold or Gate Fold (fold charges may apply)</li>
            <li>Choose gsm — 130 for everyday handouts, 170+ for a heavier brochure feel</li>
            <li>Select uncoated, silk, gloss or matt — add matt or gloss laminate only if needed</li>
            <li>Supply print-ready PDF (preferred) at 300 dpi CMYK with 3 mm bleed where required</li>
            <li>Order from 100 upwards on the A5 product page and use listed bulk tiers where useful</li>
            <li>Approve production, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to print A5 leaflets?</p>
            <p className="text-slate-400 text-sm mb-4">
              148 × 210 mm, folds and 90–350 gsm stocks — optional laminate, MOQ 100 from €0.08,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Order A5 Leaflets Ireland →
              </Link>
              <Link
                href={PREMIUM_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare Premium Leaflets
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
                q: 'Where can I buy A5 leaflets in Ireland?',
                a: 'PrintNPack prints A5 leaflets (148 × 210 mm) with folds, 90–350 gsm stocks and optional laminate. MOQ 100 from €0.08, 3–5 business days, delivered nationwide from Ashbourne including Dublin, Cork and Galway.',
              },
              {
                q: 'What fold options are available on A5 leaflets?',
                a: 'No Fold (flat 148 × 210 mm), Half Fold (74 × 210 mm folded), Tri-Fold and Z-Fold (about 49.3 × 210 mm folded), plus Gate Fold. Additional charges may apply for folded formats.',
              },
              {
                q: 'Which gsm should I choose for A5 leaflets in Ireland?',
                a: '130 gsm suits everyday flyers and door drops; 170 gsm feels more professional for menus and brochures; 250–350 gsm is for premium card-like pieces. Stocks run from 90 to 350 gsm.',
              },
              {
                q: 'Do A5 leaflets need matt or gloss laminate?',
                a: 'No laminate is fine for short runs and writeable pieces. Matt laminate resists fingerprints; gloss laminate boosts colour and durability. Use laminate for high-handling counter stock.',
              },
              {
                q: 'What is the minimum order and starting price for A5 leaflets?',
                a: 'Minimum order is 100. Catalogue pricing starts from €0.08, with listed bulk discounts at 500, 1,000, 2,500 and 5,000. Lead time is 3–5 business days.',
              },
              {
                q: 'Do you deliver A5 leaflets to Dublin, Cork and Galway?',
                a: 'Yes. We deliver across Ireland from Ashbourne, Co. Meath, with collection available locally. UK and EU postage is confirmed on the quote when needed.',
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
              href: '/blog/leaflet-printing-ireland-guide',
              src: HERO_IMAGE,
              title: 'Leaflet Printing Ireland: Sizes, Paper Stocks & Local Marketing',
            },
            {
              href: '/blog/premium-leaflets-ireland-materials-buying-guide',
              src: PREMIUM_IMAGE,
              title: 'Premium Leaflets Ireland: Metallic, Pearl & PVC Materials',
            },
            {
              href: '/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide',
              src: POSTER_IMAGE,
              title: 'Custom Posters Ireland: Sizes, GSM & Laminate',
            },
            {
              href: '/blog/business-cards-ireland-quantities-buying-guide',
              src: BUSINESS_CARD_IMAGE,
              title: 'Business Cards Ireland: Quantities Buying Guide',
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
