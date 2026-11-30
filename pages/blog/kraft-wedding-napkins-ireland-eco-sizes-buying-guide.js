import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/kraft-wedding-napkins-ireland-eco-sizes-buying-guide`;
const HUB_HREF = '/wedding-kraft-napkins-ireland';
const HERO_IMAGE = '/images/wedding/wedding-napkin-20x20-kraft-ar-ireland.jpg';
const AIRLAID_BAR_IMAGE = '/images/wedding/wedding-napkins-20x20-airlaid-bar-ireland.jpg';
const AIRLAID_BLUE_IMAGE = '/images/wedding/wedding-napkin-20x20-airlaid-blue-ireland.jpg';
const COASTER_IMAGE = '/images/wedding/wedding-coaster-navy-oconnors-ireland.jpg';
const MENU_IMAGE = '/images/wedding/wedding-menu-sage-dinner-ireland.jpg';
const ORDER_IMAGE = '/images/wedding/wedding-order-of-day-sage-table-ireland.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Kraft Wedding Napkins Ireland: Eco Unbleached Sizes & MOQ Buying Guide',
  description:
    'How to buy brown kraft wedding napkins in Ireland — unbleached eco-friendly 20 × 20 cm and 10 × 20 cm, custom names date or monogram from 50, vs white airlaid, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy brown kraft wedding napkins in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints brown kraft wedding napkins in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Napkins are unbleached kraft in 20 × 20 cm and 10 × 20 cm, custom printed with names, a date or a monogram, from 50. The quote confirms the price before printing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are kraft wedding napkins eco-friendly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. These are the eco-friendly choice beside white airlaid: unbleached brown kraft with a dark custom print and no bleach in the paper. After the day, the napkin can be recycled with paper.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sizes do kraft wedding napkins come in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '20 × 20 cm, the square napkin for cocktails, canapés and the drinks reception, and 10 × 20 cm, the slim napkin for the place setting on the plate. Both match the white airlaid wedding napkin sizes.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order for kraft wedding napkins?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'From 50 napkins. Quantity options include 50, 100, 200, 300, 500 and 1,000 — or type your own number in the quote builder.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose kraft or white airlaid wedding napkins?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose kraft when you want an unbleached brown, eco look with names, a date or a monogram. Choose white airlaid when you need full-colour portraits, venue illustrations or bright florals on a cloth-feel white napkin. Both are available from 50 in the same two sizes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver kraft wedding napkins across Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Napkins are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county. UK and EU postage is quoted separately on the order — Great Britain delivery starts at €21 and Northern Ireland is priced like Ireland from €9.',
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
      name: 'Kraft Wedding Napkins Ireland Eco Sizes Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: '20 × 20 cm',
    use: 'Square kraft napkin for cocktails, canapés and the drinks reception',
  },
  {
    size: '10 × 20 cm',
    use: 'Slim kraft napkin for the place setting on the dinner plate',
  },
];

const compareRows = [
  {
    option: 'Brown kraft',
    use: 'Unbleached eco look — names, date, monogram or wreath in a dark custom print',
  },
  {
    option: 'White airlaid',
    use: 'Cloth-feel white napkin that takes full-colour portraits, florals and venue art',
  },
];

const buyerRows = [
  {
    buyer: 'Eco-minded couples',
    use: 'Unbleached brown napkins that recycle with paper after the day',
  },
  {
    buyer: 'Planners & stationers',
    use: 'Kraft that matches rustic, barn and garden wedding stationery',
  },
  {
    buyer: 'Country & marquee venues',
    use: 'Natural paper stacks for Cork, Galway and Meath outdoor receptions',
  },
  {
    buyer: 'Hotels with green packages',
    use: 'Day-of eco napkins that still carry the couple’s monogram',
  },
];

export default function KraftWeddingNapkinsIrelandEcoSizesBuyingGuide() {
  const title =
    'Kraft Wedding Napkins Ireland: Eco Unbleached Sizes & MOQ Buying Guide';
  const description =
    'Buy brown kraft wedding napkins in Ireland with confidence — unbleached eco-friendly 20 × 20 cm and 10 × 20 cm, custom names date or monogram from 50, vs white airlaid, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="kraft wedding napkins ireland, brown kraft wedding napkins dublin, eco friendly wedding napkins cork, recycled wedding napkins galway, unbleached wedding napkins ashbourne, custom kraft napkins ireland, kraft vs airlaid wedding napkins, personalised kraft napkins ireland, brown wedding napkins ireland, kraft wedding napkins moq"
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
          content="Kraft wedding napkins Ireland — brown eco-friendly 20 × 20 cm monogram napkin for Dublin receptions"
        />
        <meta property="article:published_time" content="2026-11-30" />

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
          <span className="text-slate-900">Kraft Wedding Napkins Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wedding Guide
          </span>
          <span className="text-slate-400 text-sm">30 Nov 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Kraft Wedding Napkins Ireland: Eco Unbleached Sizes &amp; MOQ Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Kraft wedding napkins Ireland — brown eco-friendly 20 × 20 cm A and R monogram napkin for Dublin drinks receptions"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={AIRLAID_BAR_IMAGE}
                alt="White airlaid wedding napkins Ireland — comparison option for Cork couples choosing kraft vs airlaid"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={AIRLAID_BLUE_IMAGE}
                alt="White airlaid wedding napkin Ireland — full-colour alternative when kraft is not enough for Galway artwork"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Brown kraft is the napkin couples ask for when the stationery is rustic, the flowers are
            dried, and the brief says eco-friendly. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              kraft wedding napkins in Ireland
            </Link>
            : which size suits the bar versus the plate, how unbleached kraft differs from white
            airlaid, what the minimum order is, and how delivery from Ashbourne covers Dublin, Cork,
            Galway and every county. Prices are confirmed on the quote before anything is printed —
            we do not invent catalogue rates here.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack prints custom kraft napkins with names, a date, a monogram or a wreath on
            unbleached brown paper. Pair them with{' '}
            <Link
              href="/blog/wedding-napkins-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              white airlaid wedding napkins
            </Link>{' '}
            if part of the day needs full colour, and with{' '}
            <Link
              href="/blog/wedding-coasters-ireland-9x9-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              wedding coasters
            </Link>{' '}
            so the drinks station stays on-brand from the first pour.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys kraft wedding napkins in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most kraft orders come from couples who searched for eco-friendly, recycled or brown
            wedding napkins — not a bright white stack beside the Champagne. Planners and stationers
            match the kraft to kraft invitations and dried-flower suites; country hotels and marquees
            order the same page when the venue already leans natural.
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
            Kraft wedding napkin sizes — 20 × 20 cm vs 10 × 20 cm
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Size is the same decision as on white airlaid. The square <strong>20 × 20 cm</strong>{' '}
            kraft napkin is for cocktails, canapés and the drinks reception — it takes a monogram and
            date without crowding. The slim <strong>10 × 20 cm</strong> kraft napkin sits on the
            place setting for dinner.
          </p>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Size</th>
                  <th className="py-3 font-semibold text-slate-900">Best for</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((row) => (
                  <tr key={row.size} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish receptions order both sizes in the same kraft artwork — square for the bar,
            slim for dinner — so guests see one unbleached design all day. Cocktail napkins (
            <strong>10 × 10 cm closed</strong> / <strong>20 × 40 cm open</strong>) are a separate
            hospitality line; do not treat them as a substitute for these wedding kraft sizes.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={HERO_IMAGE}
              alt="Brown kraft wedding napkins Ireland — unbleached 20 × 20 cm monogram and date for Ashbourne print orders"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Why kraft feels eco — and when to stay with white airlaid
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These napkins are unbleached brown kraft with a dark custom print. There is no bleach in
            the paper, and after the wedding the napkin can be recycled with paper. That is why
            couples searching for eco-friendly or recycled wedding napkins land on kraft rather than
            white airlaid.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            White{' '}
            <Link
              href="/wedding-napkins-ireland"
              className="text-blue-600 hover:underline"
            >
              airlaid wedding napkins
            </Link>{' '}
            remain the better choice when the artwork needs full colour — a couple portrait, a bright
            peony, a venue line drawing or a pet illustration. Kraft shines with names, dates,
            monograms and wreaths that read cleanly on brown paper.
          </p>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Option</th>
                  <th className="py-3 font-semibold text-slate-900">Choose when</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.option} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.option}
                    </td>
                    <td className="py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Unbleached brown kraft paper — eco-friendly and recyclable with paper</li>
            <li>Custom print: names, date, monogram or wreath</li>
            <li>Same 20 × 20 cm and 10 × 20 cm sizes as white airlaid</li>
            <li>Proof before printing</li>
          </ul>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src={HERO_IMAGE}
                alt="Eco kraft wedding napkins Ireland — brown recycled look for Cork barn and garden weddings"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src={AIRLAID_BAR_IMAGE}
                alt="White airlaid wedding napkins Ireland — full-colour alternative for Dublin hotel receptions"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Minimum order, quantities and how many to buy
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The minimum order is <strong>50 napkins</strong>. The quote builder offers 50, 100, 200,
            300, 500 and 1,000, or you can type your own number. Intimate dinners often sit near 50–100;
            hotel and marquee weddings across Meath, Cork and Galway usually land in the 200–500 band
            once bar service and spare stacks are counted.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plan for the bar and the table separately if you use both sizes. A drinks reception can
            burn through 20 × 20 cm stacks faster than dinner uses 10 × 20 cm place napkins. Order a
            few extras for keepsakes, last-minute plus-ones and the photographer&apos;s desk.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Price depends on size and quantity. Choose the napkin on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              kraft wedding napkins Ireland
            </Link>{' '}
            page and we confirm the figure before printing — do not reuse rates from other printers or
            older quotes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Build the day-of set: kraft napkins, coasters, menus and cards
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Kraft napkins work best as part of a set. Keep the same type and florals from the
            invitation through to the order of the day so guests recognise one paper story.
          </p>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-6">
            <li>
              Brown kraft wedding napkins —{' '}
              <Link href={HUB_HREF} className="text-blue-600 hover:underline">
                kraft wedding napkins Ireland
              </Link>
            </li>
            <li>
              Round wedding coasters for the bar —{' '}
              <Link
                href="/blog/wedding-coasters-ireland-9x9-moq-buying-guide"
                className="text-blue-600 hover:underline"
              >
                wedding coasters Ireland buying guide
              </Link>
            </li>
            <li>
              Menu and place cards on 350 gsm —{' '}
              <Link
                href="/blog/wedding-menus-place-cards-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                wedding menus and place cards buying guide
              </Link>
            </li>
            <li>
              Order of the day and thank-you cards —{' '}
              <Link
                href="/blog/wedding-order-thank-you-cards-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                wedding order of the day &amp; thank-you cards guide
              </Link>
            </li>
          </ol>
          <p className="text-slate-700 leading-relaxed mb-8">
            If you still want white airlaid for dinner while keeping kraft at the bar, see the{' '}
            <Link
              href="/blog/wedding-napkins-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              wedding napkins Ireland sizes guide
            </Link>
            . For hospitality cutlery pockets beyond the wedding suite, see our{' '}
            <Link
              href="/blog/pocket-napkins-ireland-cutlery-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              pocket napkins Ireland buying guide
            </Link>
            .
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src={COASTER_IMAGE}
                alt="Wedding coasters Ireland — navy monogram coaster that pairs with kraft napkins from Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-44">
              <Image
                src={MENU_IMAGE}
                alt="Wedding menus Ireland — sage dinner menu that pairs with kraft place napkins for Dublin venues"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Kraft napkins are printed in Ashbourne, Co. Meath. Couples and planners can collect
            locally, or PrintNPack delivers to Dublin, Cork, Galway, Limerick and every county. That
            suits city hotels and country venues that need day-of napkins ahead of the reception.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Local collection works well when you are already collecting envelopes, menus, coasters or
            foamex boards on the same trip. Multi-county guest lists usually take nationwide dispatch
            so bar and table napkins arrive before the seating plan is locked.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK and EU postage is available when planners or couples sit outside Ireland — the cost is
            confirmed on your quote. Delivery to Great Britain starts at €21 for a parcel up to 2 kg;
            Northern Ireland is priced like Ireland, from €9. EU routes start at €21 to nearby
            countries such as France, Germany, Belgium, the Netherlands and Luxembourg. Ask on the
            quote so postage is visible before you confirm.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order kraft wedding napkins in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide 20 × 20 cm for the bar, 10 × 20 cm for the plate — or both</li>
            <li>Prepare names, date and artwork (monogram or wreath works best on kraft)</li>
            <li>Choose quantity from 50 (or type the guest and bar count)</li>
            <li>
              Open the{' '}
              <Link href={HUB_HREF} className="text-blue-600 hover:underline">
                kraft wedding napkins Ireland
              </Link>{' '}
              page, or ask via the{' '}
              <Link href="/quote" className="text-blue-600 hover:underline">
                free quote form
              </Link>
            </li>
            <li>Approve the proof, then take Ireland delivery or Ashbourne collection</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to print kraft wedding napkins?</p>
            <p className="text-slate-400 text-sm mb-4">
              Unbleached brown kraft 20 × 20 cm and 10 × 20 cm — custom print from 50, printed in
              Ashbourne with nationwide Ireland delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Kraft Wedding Napkins →
              </Link>
              <Link
                href="/quote"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/wedding-napkins-ireland"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                White Airlaid Napkins
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6 not-prose">
            {[
              {
                q: 'Where can I buy brown kraft wedding napkins in Ireland?',
                a: 'PrintNPack prints brown kraft wedding napkins in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Napkins are unbleached kraft in 20 × 20 cm and 10 × 20 cm, custom printed with names, a date or a monogram, from 50. The quote confirms the price before printing.',
              },
              {
                q: 'Are kraft wedding napkins eco-friendly?',
                a: 'Yes. These are the eco-friendly choice beside white airlaid: unbleached brown kraft with a dark custom print and no bleach in the paper. After the day, the napkin can be recycled with paper.',
              },
              {
                q: 'What sizes do kraft wedding napkins come in?',
                a: '20 × 20 cm, the square napkin for cocktails, canapés and the drinks reception, and 10 × 20 cm, the slim napkin for the place setting on the plate. Both match the white airlaid wedding napkin sizes.',
              },
              {
                q: 'What is the minimum order for kraft wedding napkins?',
                a: 'From 50 napkins. Quantity options include 50, 100, 200, 300, 500 and 1,000 — or type your own number in the quote builder.',
              },
              {
                q: 'Should I choose kraft or white airlaid wedding napkins?',
                a: 'Choose kraft when you want an unbleached brown, eco look with names, a date or a monogram. Choose white airlaid when you need full-colour portraits, venue illustrations or bright florals on a cloth-feel white napkin. Both are available from 50 in the same two sizes.',
              },
              {
                q: 'Do you deliver kraft wedding napkins across Ireland?',
                a: 'Yes. Napkins are printed in Ashbourne, Co. Meath. You can collect locally, or we deliver to Dublin, Cork, Galway and every county. UK and EU postage is quoted separately on the order — Great Britain delivery starts at €21 and Northern Ireland is priced like Ireland from €9.',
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
              href: '/blog/wedding-napkins-ireland-sizes-buying-guide',
              src: AIRLAID_BAR_IMAGE,
              title: 'Wedding Napkins Ireland: 20×20 & 10×20 Airlaid Sizes Buying Guide',
            },
            {
              href: '/blog/wedding-coasters-ireland-9x9-moq-buying-guide',
              src: COASTER_IMAGE,
              title: 'Wedding Coasters Ireland: Round 9×9 cm & MOQ Buying Guide',
            },
            {
              href: '/blog/wedding-menus-place-cards-ireland-sizes-buying-guide',
              src: MENU_IMAGE,
              title: 'Wedding Menus & Place Cards Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/wedding-order-thank-you-cards-ireland-sizes-buying-guide',
              src: ORDER_IMAGE,
              title: 'Wedding Order of the Day & Thank-you Cards Ireland Guide',
            },
          ].map(({ href, src, title: relatedTitle }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="relative w-16 h-14 flex-shrink-0 rounded-lg overflow-hidden">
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
