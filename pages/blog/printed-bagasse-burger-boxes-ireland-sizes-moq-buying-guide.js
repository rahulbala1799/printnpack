import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/printed-bagasse-burger-boxes-ireland-sizes-moq-buying-guide`;
const HUB_HREF = '/custom-burger-boxes-ireland';
const HERO_IMAGE = '/images/products/bagasse-burger-box/ember-burger.jpg';
const THREE_BRANDS_IMAGE = '/images/products/bagasse-burger-box/three-brands.jpg';
const EIGHT_THREE_IMAGE = '/images/products/bagasse-burger-box/8x8-3-food.jpg';
const NINE_IMAGE = '/images/products/bagasse-burger-box/9x9-flame-and-fork.jpg';
const PLAIN_MEAL_IMAGE = '/images/plain-packaging/120158.webp';
const WRAP_IMAGE = '/images/plain-packaging/120525.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Printed Bagasse Burger Boxes Ireland: Sizes, CMYK Logo & MOQ Buying Guide',
  description:
    'How to buy printed bagasse burger and meal boxes in Ireland — eight compostable sizes, CMYK logo from 100, quantity ladder from €0.80 to €0.30 ex VAT on the 6″ box, vs plain wholesale, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-02',
  dateModified: '2026-12-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy printed bagasse burger boxes in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints compostable bagasse burger and meal boxes with a CMYK logo from Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Eight sizes start from 100 boxes. Delivery is confirmed on the quote.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sizes of printed bagasse burger boxes are available?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eight printed sizes: 6″ burger (15 × 15 cm), 7″ rectangle, 6×4″ lunch, 8×8″ single, 8×8″ three-compartment, 9×9″ meal, and 9×6×2″ 1000 ml one-compartment and two-compartment boxes.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order for printed bagasse burger boxes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Minimum 100 boxes. Quantity steps are 100, 200, 500, 1,000, 2,000, 3,000, 4,000 and 5,000.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much do printed 6 inch bagasse burger boxes cost in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 6 inch, 15 × 15 cm box is €0.80 each at 100 boxes, ex VAT, and €0.30 each at 5,000. Print is a CMYK logo. The other seven sizes use that price ladder, adjusted for the cost of the blank box.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose printed or plain bagasse meal boxes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose printed when the lid should carry your logo on every takeaway. Choose plain bagasse meal boxes by the case when you need stock fast with no artwork proof — same sugarcane fibre, no CMYK print. Many Irish kitchens run both.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver printed bagasse burger boxes across Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack prints and supplies these boxes from Ashbourne, Co. Meath, and delivers to Dublin, Cork, Galway and every county. Local buyers can also collect. Delivery is confirmed on the quote.',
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
      name: 'Printed Bagasse Burger Boxes Ireland Sizes MOQ Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '6″ burger · 15 × 15 cm',
    pack: '8 × 50',
    use: 'Classic burgers and chicken burgers',
    from: '€0.80',
    at5k: '€0.30',
  },
  {
    size: '7″ rectangle',
    pack: '12 × 50',
    use: 'Smaller burgers, sandwiches and wraps',
    from: '€0.79',
    at5k: '€0.29',
  },
  {
    size: '6×4″ lunch',
    pack: '20 × 50',
    use: 'Sliders, kids meals and small sandwiches',
    from: '€0.79',
    at5k: '€0.29',
  },
  {
    size: '8×8″ single (HP4)',
    pack: '5 × 50',
    use: 'Gourmet burgers and single-compartment meals',
    from: '€0.91',
    at5k: '€0.41',
  },
  {
    size: '8×8″ 3 compartments',
    pack: '5 × 50',
    use: 'Burger with sides kept apart',
    from: '€0.93',
    at5k: '€0.43',
  },
  {
    size: '9×9″ meal',
    pack: '2 × 100',
    use: 'Large burgers, stacked meals and sharing boxes',
    from: '€1.08',
    at5k: '€0.58',
  },
  {
    size: '9×6×2″ 1000 ml · 1 comp',
    pack: '5 × 50',
    use: 'Long burgers, baguettes and single hot meals',
    from: '€0.85',
    at5k: '€0.35',
  },
  {
    size: '9×6×2″ 1000 ml · 2 comps',
    pack: '5 × 50',
    use: 'A main and a side in one box',
    from: '€0.87',
    at5k: '€0.37',
  },
];

const buyerRows = [
  {
    buyer: 'Burger restaurants & smash kitchens',
    use: '6″ or 8×8″ lids with a full-colour logo on every bag-out',
  },
  {
    buyer: 'Cafés & delis',
    use: '7″ rectangle or 6×4″ lunch for wraps, sandwiches and kids packs',
  },
  {
    buyer: 'Indian, Asian & meal-prep kitchens',
    use: '9×6×2″ 1000 ml one- or two-compartment printed trays',
  },
  {
    buyer: 'Food trucks & ghost kitchens',
    use: 'From 100 boxes — brand without a factory-size first run',
  },
];

export default function PrintedBagasseBurgerBoxesIrelandSizesMoqBuyingGuide() {
  const title =
    'Printed Bagasse Burger Boxes Ireland: Sizes, CMYK Logo & MOQ Buying Guide';
  const description =
    'Buy printed bagasse burger boxes in Ireland with confidence — eight compostable sizes, CMYK logo from 100, 6″ ladder from €0.80 to €0.30 ex VAT, vs plain wholesale, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="printed bagasse burger boxes ireland, custom burger boxes dublin, compostable printed meal boxes cork, bagasse burger box with logo galway, CMYK burger boxes ashbourne, printed bagasse meal boxes ireland, 6 inch printed burger box ireland, custom compostable takeaway boxes ireland, printed bagasse MOQ ireland, branded burger boxes ireland"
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
          content="Printed bagasse burger boxes Ireland — Ember Burger logo on compostable 6 inch clamshell for Dublin takeaways"
        />
        <meta property="article:published_time" content="2026-12-02" />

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
          <span className="text-slate-900">Printed Bagasse Burger Boxes Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">2 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Printed Bagasse Burger Boxes Ireland: Sizes, CMYK Logo &amp; MOQ Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Printed bagasse burger boxes Ireland — open Ember Burger compostable clamshell beside a closed lid for Dublin takeaways"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={THREE_BRANDS_IMAGE}
                alt="Custom printed bagasse boxes Ireland — Stack House, Burger Social and Green Bun logos on compostable lids"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={NINE_IMAGE}
                alt="Printed 9×9 bagasse meal box Ireland — Flame and Fork chicken meal for Cork and Galway takeaways"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A takeaway bag that leaves with your logo on the lid does more work than a plain white
            clamshell. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              printed bagasse burger boxes in Ireland
            </Link>
            : which of the eight compostable sizes fits the menu, how the CMYK quantity ladder
            works from 100 boxes, when to stay with plain wholesale, and how delivery from Ashbourne
            covers Dublin, Cork, Galway and every county. All euro rates below are ex VAT and come
            from the live printed-bagasse price table — not guessed catalogue figures.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack prints a CMYK logo on sugarcane-fibre (bagasse) lids. The same shapes are also
            sold unprinted by the case in our{' '}
            <Link
              href="/blog/bagasse-meal-boxes-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              plain bagasse meal boxes guide
            </Link>
            . For a broader plain-versus-printed overview, see the{' '}
            <Link
              href="/blog/burger-boxes-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              burger boxes Ireland guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys printed bagasse burger boxes in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most printed orders come from kitchens that already decided bagasse is the right board —
            oil-resistant, compostable sugarcane fibre for hot takeaway — and now want the lid to
            carry the brand. Food trucks and ghost kitchens often start at 100 boxes; busy Dublin and
            Cork burger rooms step up the quantity ladder once the artwork is approved.
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Buyer</th>
                  <th className="py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody>
                {buyerRows.map((row) => (
                  <tr key={row.buyer} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.buyer}
                    </td>
                    <td className="py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Eight printed sizes — from 6″ burger to 9×9″ meal
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match the footprint to how the kitchen plates the dish, then put the logo on the lid.
            The <strong>6″ burger box (15 × 15 cm)</strong> is the price benchmark for the range.
            Larger single and compartment meal boxes cost more because the blank board costs more —
            the print ladder shifts by that difference, not by a different print process.
          </p>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-3 font-semibold text-slate-900">Size</th>
                  <th className="py-3 pr-3 font-semibold text-slate-900">Pack</th>
                  <th className="py-3 pr-3 font-semibold text-slate-900">Best for</th>
                  <th className="py-3 pr-3 font-semibold text-slate-900">100 ex VAT</th>
                  <th className="py-3 font-semibold text-slate-900">5,000 ex VAT</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((row) => (
                  <tr key={row.size} className="border-b border-slate-100">
                    <td className="py-3 pr-3 font-medium text-slate-800 whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-3 pr-3 text-slate-700 whitespace-nowrap">{row.pack}</td>
                    <td className="py-3 pr-3 text-slate-700">{row.use}</td>
                    <td className="py-3 pr-3 text-slate-700 whitespace-nowrap">{row.from}</td>
                    <td className="py-3 text-slate-700 whitespace-nowrap">{row.at5k}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Quantity steps on every size are <strong>100, 200, 500, 1,000, 2,000, 3,000, 4,000 and
            5,000</strong>. The lowest unit price in the printed range is <strong>€0.29</strong> —
            on the 7″ rectangle and 6×4″ lunch box at 5,000. Open each size page from the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              custom burger boxes Ireland
            </Link>{' '}
            hub for the full ladder and a quote.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={EIGHT_THREE_IMAGE}
              alt="Printed 8×8 three-compartment bagasse box Ireland — Green Table rice curry meal for Ashbourne print orders"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            CMYK logo print — what you get on the lid
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Print on this range is a <strong>CMYK logo</strong> on the lid — full-colour brand mark,
            not a one-spot Pantone-only path and not a full wrap around the base. That keeps the
            quote simple: choose the size, pick a quantity step, send artwork, approve the proof.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The board itself is compostable sugarcane fibre — oil-resistant and suitable for hot
            takeaway. If you need a kraft wrap around the burger before it goes in the box, pair with{' '}
            <Link
              href="/blog/compostable-burger-wraps-ireland-colours-buying-guide"
              className="text-blue-600 hover:underline"
            >
              compostable burger wraps
            </Link>{' '}
            in red, blue or yellow. For corrugated cardboard clamshells instead of bagasse, see the{' '}
            <Link
              href="/blog/corrugated-clamshell-meal-boxes-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              corrugated clamshell meal boxes guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Printed vs plain bagasse — when each wins
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Printed and plain are the same fibre family. The decision is branding versus speed and
            stock flexibility.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">Printed bagasse makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Every takeaway should leave with your logo
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You can commit to 100+ boxes of one size
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Artwork is ready and you can approve a proof
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Delivery apps and collection counters show the lid
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">Plain bagasse makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need case stock with no artwork delay
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Branding lives on bags, stickers or wraps instead
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You mix sizes week to week without a reprint
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Cost per unit on high-volume inner trays matters most
                </li>
              </ul>
            </div>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish kitchens run plain 8×8″ or 9×6″ trays for routine meals and reserve printed
            6″ or 8×8″ lids for the hero burger line. Order plain cases from{' '}
            <Link href="/plain-burger-boxes-ireland" className="text-blue-600 hover:underline">
              plain burger boxes Ireland
            </Link>{' '}
            or the Bagasse Meal Box category on plain packaging.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={PLAIN_MEAL_IMAGE}
                alt="Plain bagasse meal boxes Ireland — unprinted wholesale trays often paired with branded burger lids"
                fill
                className="object-contain p-4"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WRAP_IMAGE}
                alt="Compostable burger wraps Ireland — colour wraps often paired with printed bagasse lids in Dublin kitchens"
                fill
                className="object-contain p-4"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Ireland delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Boxes are printed and supplied from <strong>Ashbourne, Co. Meath</strong>. We deliver to{' '}
            <strong>Dublin, Cork, Galway</strong> and every Irish county; local buyers can collect.
            Delivery is confirmed on the quote for your size and quantity — do not assume a fixed
            courier rate on the blog.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            For local print and collection context, see{' '}
            <Link
              href="/burger-box-printing-ashbourne"
              className="text-blue-600 hover:underline"
            >
              burger box printing in Ashbourne
            </Link>{' '}
            and{' '}
            <Link href="/burger-box-printing-dublin" className="text-blue-600 hover:underline">
              burger box printing Dublin
            </Link>
            . UK and Europe shipping is not the default path for this range — ask on the quote if you
            need a destination outside Ireland.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order printed bagasse burger boxes in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the custom burger boxes Ireland hub and pick the size that fits the menu</li>
            <li>Choose a quantity step from 100 to 5,000 and note the ex-VAT unit price</li>
            <li>Send CMYK-ready logo artwork for the lid</li>
            <li>Approve the proof, then confirm Ireland delivery or Ashbourne collection</li>
            <li>Reorder on the same size when volume grows — higher steps cut the unit rate</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to order printed bagasse burger boxes?</p>
            <p className="text-slate-400 text-sm mb-4">
              Eight compostable sizes · CMYK logo · from 100 boxes · 6″ from €0.80 ex VAT · Ireland
              delivery from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Printed Bagasse Burger Boxes →
              </Link>
              <Link
                href="/plain-burger-boxes-ireland"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Plain Burger Boxes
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
                q: 'Where can I buy printed bagasse burger boxes in Ireland?',
                a: 'PrintNPack prints compostable bagasse burger and meal boxes with a CMYK logo from Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Eight sizes start from 100 boxes. Delivery is confirmed on the quote.',
              },
              {
                q: 'What sizes of printed bagasse burger boxes are available?',
                a: 'Eight printed sizes: 6″ burger (15 × 15 cm), 7″ rectangle, 6×4″ lunch, 8×8″ single, 8×8″ three-compartment, 9×9″ meal, and 9×6×2″ 1000 ml one-compartment and two-compartment boxes.',
              },
              {
                q: 'What is the minimum order for printed bagasse burger boxes?',
                a: 'Minimum 100 boxes. Quantity steps are 100, 200, 500, 1,000, 2,000, 3,000, 4,000 and 5,000.',
              },
              {
                q: 'How much do printed 6 inch bagasse burger boxes cost in Ireland?',
                a: 'The 6 inch, 15 × 15 cm box is €0.80 each at 100 boxes, ex VAT, and €0.30 each at 5,000. Print is a CMYK logo. The other seven sizes use that price ladder, adjusted for the cost of the blank box.',
              },
              {
                q: 'Should I choose printed or plain bagasse meal boxes?',
                a: 'Choose printed when the lid should carry your logo on every takeaway. Choose plain bagasse meal boxes by the case when you need stock fast with no artwork proof — same sugarcane fibre, no CMYK print. Many Irish kitchens run both.',
              },
              {
                q: 'Do you deliver printed bagasse burger boxes across Ireland?',
                a: 'Yes. PrintNPack prints and supplies these boxes from Ashbourne, Co. Meath, and delivers to Dublin, Cork, Galway and every county. Local buyers can also collect. Delivery is confirmed on the quote.',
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
              href: '/blog/bagasse-meal-boxes-ireland-sizes-buying-guide',
              src: PLAIN_MEAL_IMAGE,
              title: 'Bagasse Meal Boxes Ireland: Sizes, Compartments & Wholesale Buying Guide',
            },
            {
              href: '/blog/burger-boxes-ireland-guide',
              src: '/images/products/bagasse-burger-box/1.png',
              title: 'Burger Boxes Ireland: Plain vs Printed, Bagasse & Wholesale Guide',
            },
            {
              href: '/blog/compostable-burger-wraps-ireland-colours-buying-guide',
              src: WRAP_IMAGE,
              title: 'Compostable Burger Wraps Ireland: Colours & Case Pack Buying Guide',
            },
            {
              href: '/blog/corrugated-clamshell-meal-boxes-ireland-sizes-buying-guide',
              src: '/images/plain-packaging/120091.webp',
              title: 'Corrugated Clamshell Meal Boxes Ireland: Sizes Buying Guide',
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
      </main>
    </Layout>
  );
}
