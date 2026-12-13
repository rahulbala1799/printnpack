import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide`;
const HUB_HREF = '/loyalty-card-stamps-ireland';
const STAMPS_HUB = '/rubber-stamps-ireland';
const ROCKER_HREF = '/rocker-stamps-ireland';
const COFFEE_CUPS_HREF = '/custom-printed-coffee-cups-ireland';

const HERO_IMAGE = '/images/rubber-stamps/RubberStamp_13.jpg';
const STAMP_DETAIL = '/images/rubber-stamps/RubberStamp_11.jpg';
const STAMP_MOUNT = '/images/rubber-stamps/RubberStamp_12.jpg';
const STAMP_ALT = '/images/rubber-stamps/Rubberstam_6.jpg';
const COFFEE_IMAGE =
  '/images/products/custom-printed-coffee-cups/printed-takeaway-coffee-cups-dublin-kraft.jpg';
const CARD_IMAGE = '/images/products/business-cards/business-cards-ireland-stack.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide',
  description:
    'How to buy a loyalty card stamp in Ireland — 10–12mm self-inking till stamps from around €15 for café and salon reward cards, vs rocker stamps €50–€80 and company self-inking stamps, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-13',
  dateModified: '2026-12-13',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy a loyalty card stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack engraves custom loyalty card stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the loyalty card stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a loyalty card stamp cost in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A 10–12mm loyalty stamp starts around €15. Matching a second till stamp uses the same artwork, so reorders are straightforward. That is a different product from a rocker packaging stamp, which is typically €50–€80.',
      },
    },
    {
      '@type': 'Question',
      name: 'What size is a loyalty card stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most Irish café loyalty stamps are 10–12mm, round or square. That fits a typical printed box on a paper reward card without overlapping the next visit. Larger marks are possible if your card has a bigger square.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you remake a lost café loyalty stamp quickly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Send a photo of an old impression or the original artwork. Same-day dispatch is available from Ashbourne when we can match the die without a redraw.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you stamp the loyalty cards themselves?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We make the stamp. You stamp the cards at the till. If you also need plain paper bags or custom printed coffee cups to go with the card scheme, those are separate products on this site.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver loyalty stamps to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the proof is approved, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
      name: 'Loyalty Card Stamps Ireland 10–12mm Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Cafés & coffee trucks',
    use: 'Cup, star or tick mark on “buy nine, get one” paper cards',
  },
  {
    buyer: 'Hair & beauty salons',
    use: 'Simple visit stamp that fits a small card square at reception',
  },
  {
    buyer: 'Bakeries & delis',
    use: 'Second till stamp matching the first when staff share counters',
  },
  {
    buyer: 'Independent retailers',
    use: 'Mini logo mark when the full trading name will not read at 12mm',
  },
];

const compareRows = [
  {
    option: 'Loyalty card stamp',
    best: 'Paper reward cards at the till',
    note: 'From around €15; 10–12mm self-inking',
  },
  {
    option: 'Rocker packaging stamp',
    best: 'Brand plain kraft bags, lids and tissue',
    note: 'Typically €50–€80; wrong tool for a card box',
  },
  {
    option: 'Company / invoice self-inking',
    best: 'Letterheads, dockets and Paid / Received marks',
    note: 'From around €15; address text, not a till icon',
  },
  {
    option: 'Printed coffee cups',
    best: 'Full-colour brand on every takeaway cup',
    note: 'Separate print job — cups do not replace the card stamp',
  },
];

export default function LoyaltyCardStampsIreland1012mmBuyingGuide() {
  const title =
    'Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide';
  const description =
    'Buy a loyalty card stamp in Ireland with confidence — 10–12mm self-inking till stamps from around €15 for café and salon reward cards, vs rocker stamps €50–€80, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="loyalty card stamps ireland, cafe stamp ireland, coffee loyalty stamp dublin, 10mm loyalty stamp cork, reward stamp galway, self-inking till stamp ashbourne, salon loyalty stamp ireland, cafe reward stamp ireland, loyalty stamp vs rocker stamp, rubber loyalty stamp ireland"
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
          content="Loyalty card stamps Ireland — 10–12mm self-inking café till stamp for Dublin reward cards"
        />
        <meta property="article:published_time" content="2026-12-13" />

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
          <span className="text-slate-900">Loyalty Card Stamps Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">13 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Loyalty card stamps Ireland — custom 10–12mm self-inking till stamp for Dublin cafés"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={STAMP_DETAIL}
                alt="Café loyalty stamp Ireland — engraved die detail for Cork coffee reward cards"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={COFFEE_IMAGE}
                alt="Printed coffee cups Ireland — takeaway cups that sit beside a loyalty stamp at Dublin tills"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A loyalty card stamp is a tiny self-inking mark — usually{' '}
            <strong>10–12mm</strong> — that lands inside a printed box on a paper reward card. Irish
            cafés, coffee trucks and salons use a cup, star, tick or simplified logo, one mark per
            visit. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              loyalty card stamps in Ireland
            </Link>
            : which size fits a till card, what artwork survives 12mm, how a lost stamp is replaced,
            and how delivery from Ashbourne covers Dublin, Cork, Galway and every county.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack engraves the rubber die in Ashbourne. A 10–12mm loyalty stamp starts around{' '}
            <strong>€15</strong>. Matching a second till stamp uses the same artwork, so reorders
            stay simple. That is a different product from a{' '}
            <Link href={ROCKER_HREF} className="text-blue-600 hover:underline">
              rocker packaging stamp
            </Link>{' '}
            (€50–€80) for kraft bags — covered in the{' '}
            <Link
              href="/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide"
              className="text-blue-600 hover:underline"
            >
              rocker stamps buying guide
            </Link>
            . For company and invoice stamps see the{' '}
            <Link
              href="/blog/business-stamps-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              business stamps Ireland guide
            </Link>{' '}
            and the{' '}
            <Link href={STAMPS_HUB} className="text-blue-600 hover:underline">
              rubber stamps Ireland
            </Link>{' '}
            hub.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys loyalty card stamps in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most orders come from independents whose card scheme lives next to a till. Dublin cafés
            and coffee trucks reorder when a stamp goes missing; Cork salons need a mark that fits a
            small visit square; Galway bakeries often want two identical dies so a second counter is
            covered.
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
            10–12mm size — designed for a card box, not a letterhead
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A loyalty impression has to land inside a small printed box, often with one hand while
            the other holds a cup. Keep the artwork bold: one icon, almost no text. A full company
            address will not read at 10mm. Round or square mounts both work — pick the shape that
            matches the boxes already printed on your cards.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Larger marks are possible if your card has a bigger square. Tell us the box size on the
            card when you order so the die does not overrun the next visit. We will flag a mini logo
            on the proof if it will not stay clear at 12mm.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={CARD_IMAGE}
              alt="Paper cards Ireland — compact card stock used with loyalty stamps in Irish cafés"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Loyalty stamp vs rocker vs company self-inking
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Irish hospitality often needs more than one stamp. Keep the jobs separate so staff grab
            the right tool.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">A loyalty stamp makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You run a paper “buy nine, get one” card
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Staff need a till-sized self-inking mount
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>One icon is enough — cup, star or tick
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need a fast replacement when a stamp
                  is lost
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">Choose something else when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need to brand kraft bags — use a rocker
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need company address or invoice text
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want full-colour branding on every cup
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The mark must cover a bag face, not a card
                  box
                </li>
              </ul>
            </div>
          </div>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Option</th>
                  <th className="py-3 pr-4 font-semibold text-slate-900">Best for</th>
                  <th className="py-3 font-semibold text-slate-900">Repo facts</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.option} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.option}
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{row.best}</td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            A loyalty die will not cover a kraft bag face. A rocker will not fit a tiny loyalty box.
            Order the tool that matches the surface. Pair the stamp with stock you already sell
            beside the till —{' '}
            <Link href={COFFEE_CUPS_HREF} className="text-blue-600 hover:underline">
              custom printed coffee cups
            </Link>{' '}
            and plain bags are separate products, not substitutes for the card mark. Cup sizing is
            covered in the{' '}
            <Link
              href="/blog/custom-printed-coffee-cups-ireland-sizes-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              printed coffee cups buying guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Price, mount and ink — what you actually get
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Expect around <strong>€15</strong> for a 10–12mm loyalty stamp. The mount is self-inking
            and sized for a till, not a desk rocker. Black ink is easiest to see on kraft or cream
            cards; tell us if you need another colour when you order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            We make the stamp — you stamp the cards at the till. If you already have a stamp that
            works, a photo of a clear impression is enough for a match. Send a photo of the loyalty
            card, the icon you want, and the ink colour so the proof matches the boxes on the card.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_MOUNT}
                alt="Self-inking stamp mount Ireland — till-sized loyalty stamp for Galway cafés"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_ALT}
                alt="Rubber stamps Ireland — custom café and office stamps engraved in Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Artwork that survives 10–12mm
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Single-icon artwork wins: a coffee cup, a star, a tick, or a simplified logo silhouette.
            Thin hairlines, multi-line addresses and photo detail disappear at this size. If your
            trading name is long, keep it off the loyalty die — put the full address on a company
            self-inking stamp instead.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Salon visit stamps follow the same rule: a simple mark, not a paragraph of text. We
            proof the layout before engraving and will simplify anything that will blur inside the
            card box.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Lost stamp? Remakes and second tills
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These stamps wear out and go missing more often than office dies because they live next
            to a till. PrintNPack engraves a replacement quickly so the card scheme does not stop
            while you wait on a weekly batch. Same-day dispatch is available from Ashbourne when we
            can match the die without a redraw.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Order two identical stamps up front if you have a second counter — matching artwork means
            both tills stamp the same mark. Tell us you need a pair when you send the card photo.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-48 mb-8 not-prose">
            <Image
              src={COFFEE_IMAGE}
              alt="Takeaway coffee Ireland — loyalty stamps sit beside cups at Dublin and Cork café tills"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Ireland delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Dies are laser-engraved in <strong>Ashbourne, Co. Meath</strong>. Same-day dispatch is
            available once the proof is approved, with next-day courier across Ireland. We deliver to{' '}
            <strong>Dublin, Cork, Galway</strong> and every Irish county; local buyers can collect.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK and EU postage is available when you need it, with the cost confirmed in the quote —
            it is not the default Ireland path. Browse all stamp types from the{' '}
            <Link href={STAMPS_HUB} className="text-blue-600 hover:underline">
              rubber stamps Ireland
            </Link>{' '}
            hub or start a general enquiry on the{' '}
            <Link href="/quote" className="text-blue-600 hover:underline">
              quote page
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order a loyalty card stamp in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the loyalty card stamps Ireland page and confirm a 10–12mm till stamp</li>
            <li>Send a photo of the loyalty card plus the icon or mini logo you want</li>
            <li>Tell us ink colour and whether you need a matching second stamp</li>
            <li>Approve the proof — artwork that will not read at 12mm gets simplified</li>
            <li>Confirm Ireland delivery or Ashbourne collection after engraving</li>
            <li>Keep the stamp at the till — stamp the cards yourself on each visit</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready for a café loyalty stamp?</p>
            <p className="text-slate-400 text-sm mb-4">
              From around €15 · 10–12mm self-inking · Ireland delivery from Ashbourne · same-day
              dispatch after proof.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Loyalty Card Stamps Ireland →
              </Link>
              <Link
                href={COFFEE_CUPS_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Printed Coffee Cups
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
                q: 'Where can I buy a loyalty card stamp in Ireland?',
                a: 'PrintNPack engraves custom loyalty card stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the loyalty card stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
              },
              {
                q: 'How much does a loyalty card stamp cost in Ireland?',
                a: 'A 10–12mm loyalty stamp starts around €15. Matching a second till stamp uses the same artwork, so reorders are straightforward. That is a different product from a rocker packaging stamp, which is typically €50–€80.',
              },
              {
                q: 'What size is a loyalty card stamp?',
                a: 'Most Irish café loyalty stamps are 10–12mm, round or square. That fits a typical printed box on a paper reward card without overlapping the next visit. Larger marks are possible if your card has a bigger square.',
              },
              {
                q: 'Can you remake a lost café loyalty stamp quickly?',
                a: 'Yes. Send a photo of an old impression or the original artwork. Same-day dispatch is available from Ashbourne when we can match the die without a redraw.',
              },
              {
                q: 'Do you stamp the loyalty cards themselves?',
                a: 'We make the stamp. You stamp the cards at the till. If you also need plain paper bags or custom printed coffee cups to go with the card scheme, those are separate products on this site.',
              },
              {
                q: 'Do you deliver loyalty stamps to Dublin, Cork and Galway?',
                a: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the proof is approved, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
              href: '/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide',
              src: '/images/rubber-stamps/RubberStamp_10.jpg',
              title: 'Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide',
            },
            {
              href: '/blog/business-stamps-ireland-guide',
              src: STAMP_ALT,
              title: 'Business Stamps Ireland | Custom Rubber & Company Stamps from €15',
            },
            {
              href: '/blog/custom-printed-coffee-cups-ireland-sizes-moq-buying-guide',
              src: COFFEE_IMAGE,
              title: 'Custom Printed Coffee Cups Ireland: Sizes, MOQ & Buying Guide',
            },
            {
              href: '/blog/coffee-cup-sleeves-carriers-ireland-buying-guide',
              src: '/images/products/custom-printed-coffee-cups/branded-coffee-cups-dublin-ireland-matte-black-gold.jpg',
              title: 'Coffee Cup Sleeves & Carriers Ireland Buying Guide',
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
              <span className="text-sm font-medium text-slate-800 group-hover:text-blue-700 leading-snug">
                {relatedTitle}
              </span>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
