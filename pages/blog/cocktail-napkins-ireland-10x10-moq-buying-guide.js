import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/cocktail-napkins-ireland-10x10-moq-buying-guide`;
const HUB_HREF = '/cocktail-napkins-ireland';
const HERO_IMAGE = '/images/napkins/cocktail-napkin-salty-cod-ireland.jpg';
const TAMARIND_IMAGE = '/images/napkins/cocktail-napkin-tamarind-lane-ireland.jpg';
const AIRLAID_IMAGE = '/images/products/premium-linen-feel-napkins/airlaid-kinetic-labs-ireland.jpg';
const POCKET_IMAGE = '/images/pocket-napkins/pocket-napkin-riverdale-christmas-ireland.jpg';
const WEDDING_IMAGE = '/images/wedding/wedding-napkins-20x20-airlaid-bar-ireland.jpg';
const KRAFT_IMAGE = '/images/wedding/wedding-napkin-20x20-kraft-ar-ireland.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Cocktail Napkins Ireland: 10×10 White Paper, MOQ 50 & Artwork Buying Guide',
  description:
    'How to buy printed cocktail napkins in Ireland — white paper 10 × 10 cm closed and 20 × 40 cm open, custom logo from 50, vs linen-feel airlaid, with nationwide delivery from Ashbourne for bars, restaurants and weddings.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy printed cocktail napkins in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints white cocktail napkins in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from 50 on the cocktail napkins Ireland page. Local buyers can collect. UK and EU postage is quoted on the order when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'What size are printed cocktail napkins?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Closed, the cocktail napkin is 10 × 10 cm. Open, it is 20 × 40 cm. That is the size for drinks, canapés and the bar — not a dinner place-setting napkin.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order for cocktail napkin printing in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'From 50 napkins. Quantity steps in the quote builder are 50, 100, 200, 300, 500 and 1,000, or you can type your own number from 50.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose white paper cocktail napkins or linen-feel airlaid?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose white paper cocktail napkins for everyday bar and café drinks service, from 50. Choose linen-feel airlaid when you want a cloth-like 10 × 10 cm cocktail napkin from 25 — that line starts from €0.24 and the price depends on quantity and design. Many Irish venues run both.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can cocktail napkins be printed for a wedding and for a restaurant?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Weddings use names, a date or a monogram. Restaurants, bars and cafés use a logo. It is the same white napkin and the same 10 × 10 cm closed size.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver cocktail napkins across Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Napkins are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county in Ireland. We also post to the UK and the EU, with the cost confirmed in your quote.',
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
      name: 'Cocktail Napkins Ireland 10×10 MOQ Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Bars, pubs & hotels',
    use: 'Logo under every drink and canapé at the bar rail',
  },
  {
    buyer: 'Restaurants & cafés',
    use: 'Counter drinks, tasting menus and takeaway coffee extras',
  },
  {
    buyer: 'Weddings & planners',
    use: 'Names, date or monogram for the drinks reception',
  },
  {
    buyer: 'Takeaways & chippers',
    use: 'A small branded napkin with the bag-out or sauce tray',
  },
];

const qtyRows = [
  { qty: '50', note: 'Minimum — first bar or wedding drinks run' },
  { qty: '100', note: 'Small café or weekend event stock' },
  { qty: '200–300', note: 'Busy Dublin or Cork bar weeks' },
  { qty: '500', note: 'Venue reorders and multi-site trials' },
  { qty: '1,000', note: 'Higher-volume hospitality accounts' },
];

export default function CocktailNapkinsIreland10x10MoqBuyingGuide() {
  const title =
    'Cocktail Napkins Ireland: 10×10 White Paper, MOQ 50 & Artwork Buying Guide';
  const description =
    'Buy printed cocktail napkins in Ireland with confidence — white paper 10 × 10 cm closed and 20 × 40 cm open, custom logo from 50, vs linen-feel airlaid, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="cocktail napkins ireland, printed cocktail napkins dublin, 10x10 cocktail napkins cork, custom cocktail napkins galway, cocktail napkin printing ashbourne, white cocktail napkins ireland, personalised cocktail napkins ireland, restaurant cocktail napkins ireland, wedding cocktail napkins ireland, bar napkins ireland"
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
          content="Cocktail napkins Ireland — white 10 × 10 cm printed napkin with blue fish logo for Dublin bars"
        />
        <meta property="article:published_time" content="2026-12-04" />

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
          <span className="text-slate-900">Cocktail Napkins Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">4 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Cocktail Napkins Ireland: 10×10 White Paper, MOQ 50 &amp; Artwork Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Cocktail napkins Ireland — The Salty Cod fish and chips blue logo on white 10 × 10 cm napkin for Dublin bars"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={TAMARIND_IMAGE}
                alt="Printed cocktail napkins Ireland — Tamarind Lane Indian Street Kitchen copper pot logo for Cork cafés"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={AIRLAID_IMAGE}
                alt="Linen-feel cocktail napkin Ireland — airlaid alternative often compared with white paper 10 × 10 cm"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            The napkin under a glass is one of the cheapest places for a logo to land — and one of
            the most seen. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              printed cocktail napkins in Ireland
            </Link>
            : the white paper 10 × 10 cm closed size, when to step up to linen-feel airlaid, how the
            minimum of 50 works, why artwork belongs in the middle, and how delivery from Ashbourne
            covers Dublin, Cork, Galway and every county. We do not list a public unit price on this
            line — the quote confirms the rate after you pick quantity and artwork.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack prints the white cocktail napkin for restaurants, bars, cafés and weddings.
            Larger place-setting and airlaid options sit on the{' '}
            <Link
              href="/blog/premium-linen-feel-napkins-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              premium linen-feel napkins guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/wedding-napkins-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              wedding napkins sizes guide
            </Link>
            . For a cutlery pocket fold priced off the cocktail total, see{' '}
            <Link
              href="/blog/pocket-napkins-ireland-cutlery-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              pocket napkins Ireland
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys cocktail napkins in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most orders come from hospitality that already decided a small square napkin belongs with
            the drink — not a dinner napkin folded on a side plate. Dublin bars and hotel lounges
            reorder logo stock; Cork and Galway cafés brand the counter; wedding planners use the
            same white blank for names and a date at the drinks reception.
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
            Size — 10 × 10 cm closed, 20 × 40 cm open
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Closed, the cocktail napkin is <strong>10 × 10 cm</strong>. Open, it is{' '}
            <strong>20 × 40 cm</strong>. That footprint is for drinks, canapés and the bar — guests
            hold it under a glass or wipe a spill, they do not lap it like a dinner napkin. If your
            table needs a slim place-setting napkin instead, look at 10 × 20 cm airlaid on the wedding
            and linen-feel lines rather than forcing a cocktail square into that role.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Paper is <strong>white</strong>. Print is a custom logo or wording in the centre. Keep
            frames, borders and edge shapes out of the artwork — a napkin is not always cut with a
            perfectly straight edge, so a design that hugs the perimeter can get trimmed. The same
            centre-logo rule applies on our other printed napkin lines.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            On the product page you choose <strong>Wedding</strong> or{' '}
            <strong>Restaurant, bar or café</strong> as the print use. That choice does not change
            the blank size — it steers the artwork conversation toward names and a date, or toward a
            hospitality logo. One cocktail design per order keeps proofs simple and reorders repeatable.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={TAMARIND_IMAGE}
              alt="Custom cocktail napkin Ireland — centred café logo on white 10 × 10 cm napkin for Galway hospitality"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            MOQ and quantity steps — from 50
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The minimum is <strong>50 napkins</strong>. The quote builder offers 50, 100, 200, 300,
            500 and 1,000, and you can type your own number from 50. There is no public unit price on
            the cocktail napkin page — we price the run and confirm delivery before print.
          </p>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Quantity</th>
                  <th className="py-3 font-semibold text-slate-900">Typical Irish use</th>
                </tr>
              </thead>
              <tbody>
                {qtyRows.map((row) => (
                  <tr key={row.qty} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.qty}
                    </td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Need a cutlery pocket instead of a flat cocktail square? Pocket napkins are priced as the
            10 × 10 cm cocktail napkin total plus 10%, ex VAT, from 25 — full detail sits in the{' '}
            <Link
              href="/blog/pocket-napkins-ireland-cutlery-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              pocket napkins buying guide
            </Link>
            . Do not quote a pocket rate as a plain cocktail napkin price.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            White paper cocktail vs linen-feel airlaid
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Both can be 10 × 10 cm for drinks service. The material and minimum are different.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">White paper cocktail makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Everyday bar and café drinks volume
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You are happy ordering from 50
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>A centred logo on white paper is enough
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Wedding drinks use names or a monogram
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">Linen-feel airlaid makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want a cloth-like hand for hotels and fine dining
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need from 25 napkins
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Catalogue pricing starts from €0.24 (depends on qty and design)
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You also need 10 × 20 through 20 × 20 cm covers
                </li>
              </ul>
            </div>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish kitchens keep white cocktail napkins for the bar and step up to airlaid for
            sit-down covers. Compare sizes on{' '}
            <Link href="/custom-printed-napkins" className="text-blue-600 hover:underline">
              custom printed napkins
            </Link>{' '}
            and the linen-feel guide linked above. Kraft wedding napkins are a separate unbleached
            line for couples who want brown eco stock — see the{' '}
            <Link
              href="/blog/kraft-wedding-napkins-ireland-eco-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              kraft wedding napkins guide
            </Link>
            .
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={POCKET_IMAGE}
                alt="Pocket napkins Ireland — cutlery pocket fold priced from the cocktail napkin total for Dublin restaurants"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WEDDING_IMAGE}
                alt="Wedding airlaid napkins Ireland — larger place-setting napkins often paired with cocktail drinks stock"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Artwork that survives the cut and fold
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Cocktail napkins are small, so the logo must read at arm’s length. A simple mark, a short
            name, or a wedding monogram works better than a dense photo or a thin border frame. Put
            the important type in the middle of the 10 × 10 cm face. If you need a decorative edge,
            build it inside a safe centre area rather than at the trim.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            We print in Ashbourne after you approve the proof. If you are unsure whether white paper
            cocktail or linen-feel airlaid is right, start with a small cocktail run for the bar and
            compare feel on site — or ask on the quote and we will point you to the matching napkin
            page. Browse all napkin paths from{' '}
            <Link href="/products/cocktail-napkins" className="text-blue-600 hover:underline">
              products / cocktail napkins
            </Link>{' '}
            and the main{' '}
            <Link href="/napkins-ireland" className="text-blue-600 hover:underline">
              napkins Ireland
            </Link>{' '}
            hub.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Ireland delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Napkins are printed in <strong>Ashbourne, Co. Meath</strong>. We deliver to{' '}
            <strong>Dublin, Cork, Galway</strong> and every Irish county; local buyers can collect.
            Delivery is confirmed on the quote for your quantity — do not assume a fixed courier rate
            on the blog.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK and EU postage is available when you need it, with the cost confirmed in the quote —
            it is not the default Ireland path. For a wider napkin overview, see the{' '}
            <Link
              href="/blog/custom-printed-napkins"
              className="text-blue-600 hover:underline"
            >
              custom printed napkins article
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/personalised-napkins-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              personalised napkins Ireland guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Cocktail napkins vs other napkin buys
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Use this line when the guest touchpoint is a drink, not a full cover. Switch product when
            the job changes:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              <strong>Linen-feel airlaid</strong> — cloth-like hand, from 25, from €0.24 depending on
              quantity and design, sizes from 10 × 10 cm cocktail through 20 × 20 cm
            </li>
            <li>
              <strong>Wedding airlaid 20 × 20 / 10 × 20</strong> — drinks-reception square and slim
              place setting for Irish couples and planners
            </li>
            <li>
              <strong>Kraft wedding napkins</strong> — unbleached brown eco stock in the same wedding
              size family
            </li>
            <li>
              <strong>Pocket napkins</strong> — cutlery pocket fold, priced as the cocktail total plus
              10% ex VAT, from 25
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order cocktail napkins in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the cocktail napkins Ireland page and confirm 10 × 10 cm closed white paper</li>
            <li>Choose Wedding or Restaurant, bar or café as the print use</li>
            <li>Pick a quantity from 50 (or type your own number from 50)</li>
            <li>Send centred logo or names-and-date artwork — avoid edge frames</li>
            <li>Approve the proof, then confirm Ireland delivery or Ashbourne collection</li>
            <li>Reorder the same design when the bar runs low — keep artwork files handy</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to order printed cocktail napkins?</p>
            <p className="text-slate-400 text-sm mb-4">
              White paper · 10 × 10 cm closed · from 50 · Ireland delivery from Ashbourne · quote
              confirms price.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Cocktail Napkins Ireland →
              </Link>
              <Link
                href="/custom-printed-napkins"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Custom Printed Napkins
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
                q: 'Where can I buy printed cocktail napkins in Ireland?',
                a: 'PrintNPack prints white cocktail napkins in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from 50 on the cocktail napkins Ireland page. Local buyers can collect. UK and EU postage is quoted on the order when needed.',
              },
              {
                q: 'What size are printed cocktail napkins?',
                a: 'Closed, the cocktail napkin is 10 × 10 cm. Open, it is 20 × 40 cm. That is the size for drinks, canapés and the bar — not a dinner place-setting napkin.',
              },
              {
                q: 'What is the minimum order for cocktail napkin printing in Ireland?',
                a: 'From 50 napkins. Quantity steps in the quote builder are 50, 100, 200, 300, 500 and 1,000, or you can type your own number from 50.',
              },
              {
                q: 'Should I choose white paper cocktail napkins or linen-feel airlaid?',
                a: 'Choose white paper cocktail napkins for everyday bar and café drinks service, from 50. Choose linen-feel airlaid when you want a cloth-like 10 × 10 cm cocktail napkin from 25 — that line starts from €0.24 and the price depends on quantity and design. Many Irish venues run both.',
              },
              {
                q: 'Can cocktail napkins be printed for a wedding and for a restaurant?',
                a: 'Yes. Weddings use names, a date or a monogram. Restaurants, bars and cafés use a logo. It is the same white napkin and the same 10 × 10 cm closed size.',
              },
              {
                q: 'Do you deliver cocktail napkins across Ireland?',
                a: 'Yes. Napkins are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county in Ireland. We also post to the UK and the EU, with the cost confirmed in your quote.',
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
              href: '/blog/premium-linen-feel-napkins-ireland-sizes-buying-guide',
              src: AIRLAID_IMAGE,
              title: 'Premium Linen-Feel Napkins Ireland: Sizes & MOQ Buying Guide',
            },
            {
              href: '/blog/pocket-napkins-ireland-cutlery-moq-buying-guide',
              src: POCKET_IMAGE,
              title: 'Pocket Napkins Ireland: Cutlery Pocket Fold & MOQ Buying Guide',
            },
            {
              href: '/blog/wedding-napkins-ireland-sizes-buying-guide',
              src: WEDDING_IMAGE,
              title: 'Wedding Napkins Ireland: 20×20 & 10×20 Airlaid Sizes Buying Guide',
            },
            {
              href: '/blog/kraft-wedding-napkins-ireland-eco-sizes-buying-guide',
              src: KRAFT_IMAGE,
              title: 'Kraft Wedding Napkins Ireland: Eco Unbleached Sizes Buying Guide',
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
