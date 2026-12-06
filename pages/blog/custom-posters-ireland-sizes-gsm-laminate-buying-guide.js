import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide`;
const HUB_HREF = '/posters';
const FOAMEX_HREF = '/foamex-boards';
const CORRIBOARD_HREF = '/correx-boards';
const LEAFLETS_HREF = '/services/leaflets';

const HERO_IMAGE = '/ifa/product/Poster/single_poster.jpg';
const GSM_200_IMAGE = '/ifa/product/Poster/PosterPrinting-4.jpg';
const LAMINATE_IMAGE = '/ifa/product/Poster/PosterPrinting-5.jpg';
const BOARD_CROSS_SELL = '/ifa/product/Poster/aluminum_board_posters_cross_sell.jpg';
const FOAMEX_IMAGE = '/ifa/product/foamex/foam-board-printing-1000x1000.webp';
const CORRIBOARD_IMAGE = '/ifa/product/corriboard/corrugated-plastic-signs.jpg';
const LEAFLET_IMAGE = '/ifa/product/nofold/Reppixel_A4_flyer_printing01-800x533.jpg';
const OVERVIEW_IMAGE = '/ifa/product/Poster/1.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Custom Posters Ireland: A Sizes vs cm, 170gsm vs 200gsm & Laminate Buying Guide',
  description:
    'How to buy custom posters in Ireland — A4–A0 and cm sizes, 170gsm vs 200gsm satin, matt or gloss laminate, vs Foamex boards, from €8 with no minimum and nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-06',
  dateModified: '2026-12-06',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy custom posters in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints custom posters in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from a single copy on the custom posters page. Local buyers can collect. UK and EU postage is quoted on the order when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'What poster sizes can I print in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard sizes are A4, A3, A2, A1 and A0, plus 40 × 60 cm, 50 × 70 cm, 60 × 90 cm and 70 × 100 cm. Custom widths and heights from 100 mm to 1.5 m (1500 mm) on each side are available in the quote builder.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose 170gsm or 200gsm poster paper?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '170gsm premium satin is the standard economical option for short-run promotions and everyday indoor displays. 200gsm premium satin is thicker and more rigid — better for longer-term displays or higher-end shop and foyer work.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do custom posters need laminate, or should I use Foamex instead?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose unlaminated or laminated paper posters when you need flat print for a frame, window or short campaign. Matt or gloss laminate adds protection against fingerprints, moisture and light scratching. Choose Foamex boards when you need a rigid board that stands or mounts without a frame — Foamex starts from €15 per board.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order and turnaround for poster printing in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'There is no minimum order — single posters are fine. Custom posters start from €8. Standard production is 1–3 business days, with rush available. Bulk discounts apply on larger runs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver custom posters to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Posters are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county in Ireland. We also post to the UK and the EU, with the cost confirmed in your quote.',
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
      name: 'Custom Posters Ireland Sizes GSM Laminate Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'A4 — 210 × 297 mm',
    use: 'Notices, small menus, desk and counter displays',
  },
  {
    size: 'A3 — 297 × 420 mm',
    use: 'Retail promotions, café specials, event flyers as posters',
  },
  {
    size: 'A2 — 420 × 594 mm',
    use: 'Shop windows and foyer advertising',
  },
  {
    size: 'A1 — 594 × 841 mm',
    use: 'Most popular event, retail and exhibition poster',
  },
  {
    size: 'A0 — 841 × 1189 mm',
    use: 'Large indoor advertising and exhibition walls',
  },
  {
    size: '40 × 60 / 50 × 70 cm',
    use: 'Common frame and gallery-style promotional sizes',
  },
  {
    size: '60 × 90 / 70 × 100 cm',
    use: 'Larger window and lobby posters without jumping to A0',
  },
];

const paperRows = [
  {
    paper: '170gsm premium satin',
    feel: 'Standard thickness',
    bestFor: 'Short campaigns, everyday indoor displays, budget runs',
  },
  {
    paper: '200gsm premium satin',
    feel: 'Extra thickness and rigidity',
    bestFor: 'Longer displays, premium shop and foyer work',
  },
];

export default function CustomPostersIrelandSizesGsmLaminateBuyingGuide() {
  const title =
    'Custom Posters Ireland: A Sizes vs cm, 170gsm vs 200gsm & Laminate Buying Guide';
  const description =
    'How to buy custom posters in Ireland — A4–A0 and cm sizes, 170gsm vs 200gsm satin, matt or gloss laminate, vs Foamex boards, from €8 with no minimum and nationwide delivery from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="custom posters ireland, poster sizes ireland, 170gsm vs 200gsm poster, laminated posters dublin, A1 poster printing cork, A0 posters galway, poster laminate ashbourne, poster printing ireland buying guide, foamex vs posters ireland, custom poster quote ireland"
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
          content="Custom posters Ireland — A1 poster print for Dublin retail windows"
        />
        <meta property="article:published_time" content="2026-12-06" />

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
          <span className="text-slate-900">Custom Posters Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">6 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Custom Posters Ireland: A Sizes vs cm, 170gsm vs 200gsm &amp; Laminate Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Custom posters Ireland — A1 poster print for Dublin retail windows"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={GSM_200_IMAGE}
                alt="200gsm posters Ireland — thicker satin poster stock for Cork shop displays"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={LAMINATE_IMAGE}
                alt="Laminated posters Ireland — matt and gloss finish options for Galway foyers"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish retailers, cafés, gyms and event teams need sharp indoor posters that fit a frame
            or window — without a huge print run. PrintNPack prints{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              custom posters
            </Link>{' '}
            in Ashbourne on <strong>170gsm or 200gsm premium satin</strong>, in A sizes and common cm
            formats, with optional matt or gloss laminate. Single copies start from{' '}
            <strong>€8</strong>, with no minimum order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide is the practical buying path after the short overview:{' '}
            <Link
              href="/blog/poster-printing-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              poster printing Ireland guide
            </Link>
            . It focuses on choosing A sizes versus cm sizes, when 200gsm is worth it, when laminate
            helps, and when a rigid{' '}
            <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
              Foamex board
            </Link>{' '}
            is the better buy. Facts come from the live product catalogue — always confirm the quote
            builder on the posters page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys custom posters in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Paper posters suit flat indoor messaging where you need colour impact without a board or
            banner stand:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin retailers and salons refreshing window and till promotions week to week</li>
            <li>Cork and Galway cafés, restaurants and gyms posting menus, specials and class lists</li>
            <li>Event, club and festival teams needing A1 or A0 prints for indoor venues</li>
            <li>Offices and clinics that want a single foyer poster without a bulk MOQ</li>
            <li>Meath buyers who collect posters with Foamex, corriboard or leaflets on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Poster sizes Ireland — A series vs cm formats
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start with the wall, frame or window you already have, then match a standard size before
            you go custom. PrintNPack standard sizes are:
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
            A3 and A1 cover most Irish retail and event work. Cm sizes help when a bought frame is
            50 × 70 or 70 × 100 rather than ISO A. Custom sizes are quoted from{' '}
            <strong>100 mm to 1.5 m (1500 mm)</strong> on each side in the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              posters quote builder
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            170gsm vs 200gsm premium satin
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Both stocks are premium satin, printed full colour CMYK with eco-solvent inks for sharp
            indoor colour. The choice is thickness and how the sheet feels in hand and on the wall:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Paper</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Feel</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {paperRows.map((row) => (
                  <tr key={row.paper}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.paper}</td>
                    <td className="px-4 py-3 text-slate-700">{row.feel}</td>
                    <td className="px-4 py-3 text-slate-700">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use <strong>170gsm</strong> for short promotions and everyday notices. Step up to{' '}
            <strong>200gsm</strong> when the poster stays up for weeks, sits in a high-end foyer, or
            needs a stiffer sheet without moving to board. Eco-solvent inks suit indoor and short-term
            outdoor use — for long-life outdoor advertising use PVC banners instead of paper posters.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={GSM_200_IMAGE}
                alt="Custom posters Ireland — 200gsm premium satin stock for Dublin shops"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={BOARD_CROSS_SELL}
                alt="Poster vs board Ireland — when paper posters cross-sell to rigid display boards"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Unlaminated vs matt or gloss laminate
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Finishing on the posters page is simple: <strong>unlaminated</strong> or{' '}
            <strong>laminated</strong>. Product FAQs confirm both <strong>matt</strong> and{' '}
            <strong>gloss</strong> laminate options.
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Unlaminated</strong> — fastest everyday choice for framed posters and short
              campaigns behind glass
            </li>
            <li>
              <strong>Matt laminate</strong> — cuts glare in bright shop windows and gives a quieter,
              more premium finish
            </li>
            <li>
              <strong>Gloss laminate</strong> — boosts colour pop for retail promotions and event
              posters that need to catch the eye
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Laminate adds protection against fingerprints, moisture and light scratching. It does not
            turn a paper poster into outdoor weatherproof signage — if the graphic must stand alone
            outdoors or without a frame, look at Foamex or corriboard instead.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Paper posters vs Foamex, corriboard and leaflets
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Custom posters are <strong>printed paper</strong> — cut to size, optional laminate, from a
            single copy. Other Ashbourne formats cover different jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Foamex boards</strong> — rigid expanded PVC from{' '}
              <strong>€15 per board</strong>, thicknesses including 3 mm, 5 mm, 5.5 mm and 10 mm; see
              the{' '}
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
            </li>
            <li>
              <strong>Corriboard</strong> — lightweight corrugated plastic for short outdoor and site
              signs; see the{' '}
              <Link
                href="/blog/corriboard-boards-ireland"
                className="text-blue-600 hover:underline"
              >
                corriboard boards Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={CORRIBOARD_HREF} className="text-blue-600 hover:underline">
                corriboard boards
              </Link>
            </li>
            <li>
              <strong>Leaflets</strong> — hand-out A sizes and folds rather than wall posters; see the{' '}
              <Link
                href="/blog/leaflet-printing-ireland-guide"
                className="text-blue-600 hover:underline"
              >
                leaflet printing Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={LEAFLETS_HREF} className="text-blue-600 hover:underline">
                leaflets
              </Link>
            </li>
            <li>
              <strong>Wedding and display boards</strong> — Foamex sizes for reception signage; see the{' '}
              <Link
                href="/blog/wedding-boards-ireland-sizes-thickness-buying-guide"
                className="text-blue-600 hover:underline"
              >
                wedding boards Ireland sizes guide
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            The usual Irish mix is paper posters for framed windows and short campaigns, Foamex for
            freestanding or mounted boards, and leaflets for hand-outs — not one format stretched to
            every job.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FOAMEX_IMAGE}
                alt="Foamex boards Ireland — rigid PVC display boards vs paper posters Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={LAMINATE_IMAGE}
                alt="Laminated custom posters Ireland — protected finish for high-traffic Dublin foyers"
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
            Custom posters start from <strong>€8 per poster</strong>. There is{' '}
            <strong>no minimum order</strong> — single posters are available. Standard production is{' '}
            <strong>1–3 business days</strong>, with rush service available. Bulk discounts apply for
            larger quantities.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Configure paper, size, laminate and quantity on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              custom posters
            </Link>{' '}
            page and request a quote. Do not invent per-size list rates beyond the published from-€8
            starting point — the quote builder is the source of truth for your exact run.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Posters ship as
            made-to-print jobs after proof and production, not as warehouse carton stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is confirmed on the quote when needed; this guide focuses on Irish
            buyers, which is the core posters service from Ashbourne.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order custom posters in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure the frame, window or wall space you need to fill</li>
            <li>Pick an A size or cm size — or enter a custom size up to 1.5 m</li>
            <li>Choose 170gsm for everyday runs or 200gsm for thicker premium displays</li>
            <li>Add matt or gloss laminate if the poster will be handled or sit in a bright window</li>
            <li>Switch to Foamex or corriboard if you need a rigid board instead of paper</li>
            <li>Open the posters quote builder and set quantity from 1 upwards</li>
            <li>Approve the proof, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to print custom posters?</p>
            <p className="text-slate-400 text-sm mb-4">
              A4–A0 and cm sizes on 170gsm or 200gsm satin — optional laminate, from €8, no minimum,
              delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Order Custom Posters Ireland →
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
                q: 'Where can I buy custom posters in Ireland?',
                a: 'PrintNPack prints custom posters in Ashbourne, Co. Meath and delivers to Dublin, Cork, Galway and nationwide. Order from a single copy on the custom posters page.',
              },
              {
                q: 'What poster sizes can I print in Ireland?',
                a: 'Standard sizes are A4, A3, A2, A1 and A0, plus 40 × 60 cm, 50 × 70 cm, 60 × 90 cm and 70 × 100 cm. Custom sizes from 100 mm to 1.5 m on each side are available.',
              },
              {
                q: 'Should I choose 170gsm or 200gsm poster paper?',
                a: '170gsm premium satin is the standard economical option. 200gsm is thicker and more rigid for longer-term or higher-end displays.',
              },
              {
                q: 'Do custom posters need laminate, or should I use Foamex instead?',
                a: 'Use laminated or unlaminated paper posters for frames and short campaigns. Choose Foamex when you need a rigid board — Foamex starts from €15 per board.',
              },
              {
                q: 'What is the minimum order and turnaround for poster printing in Ireland?',
                a: 'No minimum — single posters from €8. Standard production is 1–3 business days, with rush available and bulk discounts on larger runs.',
              },
              {
                q: 'Do you deliver custom posters to Dublin, Cork and Galway?',
                a: 'Yes. We deliver across Ireland from Ashbourne, with collection available in Co. Meath. UK and EU postage is confirmed on the quote when needed.',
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
              href: '/blog/poster-printing-ireland-guide',
              src: OVERVIEW_IMAGE,
              title: 'Poster Printing Ireland: Sizes A4–A0, Paper, Cost & Turnaround',
            },
            {
              href: '/blog/foamex-boards-ireland-guide',
              src: FOAMEX_IMAGE,
              title: 'Foamex Boards Ireland Guide',
            },
            {
              href: '/blog/corriboard-boards-ireland',
              src: CORRIBOARD_IMAGE,
              title: 'Corriboard Boards Ireland',
            },
            {
              href: '/blog/leaflet-printing-ireland-guide',
              src: LEAFLET_IMAGE,
              title: 'Leaflet Printing Ireland Guide',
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
