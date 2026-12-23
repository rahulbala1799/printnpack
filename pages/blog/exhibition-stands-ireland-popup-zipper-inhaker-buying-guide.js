import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/exhibition-stands-ireland-popup-zipper-inhaker-buying-guide`;
const HUB_HREF = '/exhibition-stands-ireland';
const POPUP_HREF = '/pop-up-walls-ireland';
const ZIPPER_HREF = '/zipper-walls-ireland';
const INHAKER_HREF = '/inhaker-stands-ireland';
const LED_HREF = '/freestanding-led-frames-ireland';
const FABRIC_HREF = '/fabric-banner-stands-ireland';
const CURVED_HREF = '/curved-banner-stands-ireland';
const TABLE_HREF = '/custom-table-covers-ireland';
const ROLLUP_HREF = '/roll-up-banners-ireland';

const HERO_IMAGE =
  '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-exhibition-media-wall.jpg';
const POPUP_IMAGE = '/images/banners/popup-walls/popup-wall-straight.jpg';
const ZIPPER_IMAGE =
  '/images/banners/zipper-walls/curved-horizontal-zipper-wall-ireland-technology.jpg';
const INHAKER_IMAGE = '/images/banners/inhaker/inhaker-hero.jpg';
const LED_IMAGE = '/images/banners/led-frames/led-frame-80x200.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Exhibition Stands Ireland: Pop-up vs Zipper vs Inhaker Buying Guide',
  description:
    'How to choose exhibition stands in Ireland — pop-up walls from €511.65, zipper walls from €491.31, inhaker panels from €97.44, LED frames from €1,098.54 ex VAT, plus fabric stands and table covers, with Ireland delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I order exhibition stands in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack prints exhibition stands in Ashbourne, Co. Meath and delivers to Dublin, Cork, Galway and every Irish county. Start on the exhibition stands hall page — each stand links to its own sizes and live quote.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a pop-up wall the same as a zipper wall or an inhaker exhibition wall?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A pop-up wall is a folding frame with printed fabric. A zipper wall is stretch cloth that zips onto a 32 mm aluminium tube frame and packs into a carry bag. An inhaker exhibition wall is a rigid printed panel (posts and foot plates not included). Fabric banner stands, curved banner stands and freestanding LED frames are different products again.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much do exhibition stands cost in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Published from-prices (ex VAT, Ireland delivery included where the product table states it): pop-up display stands from €511.65, zipper walls from €491.31 for a curved horizontal full set printed on the front, inhaker panels from €97.44, freestanding LED frames from €1,098.54 as an unprinted kit. Fabric banner stands, curved banner stands and custom table covers are quoted before print. Roll-up banners often ordered with a stand start from €80.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can you print an exhibition stand for an Irish trade show?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard production is 3–5 working days after you approve the artwork proof. If the show is sooner, say so on the quote — a faster run is confirmed before anything is printed, not assumed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you help with exhibition stand artwork?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Send a logo, a sketch or print-ready files. PrintNPack sets the artwork to the size of the stand and sends a proof. Nothing is printed until you approve that proof.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver exhibition stands to Dublin, Cork and Galway before a show?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Tell us the show date and venue. Printing and delivery across Ireland are scheduled so the stand is with you before the doors open. A date is confirmed on the quote, not promised until then. Local collection from Ashbourne is available when useful.',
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
      name: 'Exhibition Stands Ireland Pop-up Zipper Inhaker Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const standRows = [
  {
    stand: 'Pop-up display stand',
    best: 'Folding back wall — straight or curved fabric on a pop-up frame',
    from: 'From €511.65',
  },
  {
    stand: 'Zipper wall',
    best: 'Stretch cloth on a 32 mm tube frame — arch, pillar, U, wave or curve',
    from: 'From €491.31',
  },
  {
    stand: 'Inhaker exhibition wall',
    best: 'Rigid 88 cm panel that hooks into posts — panel price only',
    from: 'From €97.44',
  },
  {
    stand: 'Fabric banner stand',
    best: 'Straight aluminium frame with stretch fabric media wall',
    from: 'Quoted before print',
  },
  {
    stand: 'Curved banner stand',
    best: 'Curved aluminium frame about 3–5 m — not a curved zipper wall',
    from: 'Quoted before print',
  },
  {
    stand: 'Freestanding LED frame',
    best: 'Rigid double-sided lightbox kit — supplied unprinted',
    from: 'From €1,098.54',
  },
  {
    stand: 'Custom table cover',
    best: 'Fitted print for the front table — standard or custom length',
    from: 'Quoted before print',
  },
];

const buyerRows = [
  {
    buyer: 'SME trade-show first-timers',
    use: 'One pop-up or fabric stand plus a roll-up for the aisle',
  },
  {
    buyer: 'Agencies and brands with repeat shows',
    use: 'Zipper wall full set once, then fabric-only reprints for campaigns',
  },
  {
    buyer: 'Shell-scheme / modular booths',
    use: 'Inhaker rigid panels hooked into existing posts',
  },
  {
    buyer: 'Lit product launches',
    use: 'Freestanding LED frame (unprinted kit) with a separate graphic',
  },
  {
    buyer: 'Conference and demo desks',
    use: 'Custom table cover matching the back wall artwork',
  },
];

const decideRows = [
  {
    question: 'Need a folding wall that packs for multi-city Irish shows?',
    pick: 'Pop-up display stand',
  },
  {
    question: 'Want an entrance arch, U booth or shaped curve in a carry bag?',
    pick: 'Zipper wall family',
  },
  {
    question: 'Already have posts at the venue and only need rigid panels?',
    pick: 'Inhaker exhibition wall',
  },
  {
    question: 'Want a lit double-sided freestanding frame?',
    pick: 'LED frame (unprinted kit)',
  },
  {
    question: 'Need a straight or curved stretch media wall without zipper hardware?',
    pick: 'Fabric or curved banner stand',
  },
];

export default function ExhibitionStandsIrelandPopupZipperInhakerBuyingGuide() {
  const title =
    'Exhibition Stands Ireland: Pop-up vs Zipper vs Inhaker Buying Guide';
  const description =
    'How to choose exhibition stands in Ireland — pop-up walls from €511.65, zipper walls from €491.31, inhaker panels from €97.44, LED frames from €1,098.54 ex VAT, plus fabric stands and table covers, with nationwide delivery from Ashbourne for Dublin, Cork and Galway shows.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="exhibition stands ireland, trade show displays dublin, pop-up display stand cork, zipper wall galway, inhaker exhibition wall ireland, fabric banner stand ashbourne, freestanding led frame ireland, exhibition printing ireland, trade show stand nationwide, custom table cover ireland"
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
          content="Exhibition stands Ireland — fabric media wall for Dublin trade shows"
        />
        <meta property="article:published_time" content="2026-12-23" />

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
          <span className="text-slate-900">Exhibition Stands Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">23 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Exhibition Stands Ireland: Pop-up vs Zipper vs Inhaker Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Exhibition stands Ireland — fabric media wall for Dublin trade shows and conferences"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={POPUP_IMAGE}
                alt="Pop-up display stands Ireland — straight fabric exhibition back wall for Cork halls"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={ZIPPER_IMAGE}
                alt="Zipper walls Ireland — curved horizontal fabric exhibition wall for Galway shows"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish trade shows rarely fail for lack of a logo — they fail when the wrong stand type
            arrives for the booth footprint. A folding pop-up, a zipper tube wall and a rigid inhaker
            panel look similar in a brochure and behave very differently on a Dublin, Cork or Galway
            hall floor.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide is the decision layer for{' '}
            <strong>exhibition stands in Ireland</strong> from PrintNPack. Browse the full hall on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              exhibition stands Ireland
            </Link>
            , then open the product page for sizes and a live quote. Product-level size guides already
            exist for pop-ups, zipper walls, inhaker panels and LED frames — here we compare which
            family to choose before you configure a centimetre size.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Exhibition stand types Ireland — which family fits the booth?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack groups the hall into back walls, zipper shapes, and light/table companions.
            Published from-prices below are ex VAT; where the product table says so, Ireland delivery
            is included. Fabric banner stands, curved banner stands and table covers stay quote-only —
            we do not invent list rates for those lines.
          </p>

          <div className="overflow-x-auto mb-6 not-prose">
            <table className="min-w-full text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Stand type</th>
                  <th className="px-4 py-3 font-semibold">Best for</th>
                  <th className="px-4 py-3 font-semibold">From price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {standRows.map(({ stand, best, from }) => (
                  <tr key={stand}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {stand}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{best}</td>
                    <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{from}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-700 leading-relaxed mb-8">
            Roll-up banners are often ordered with a stand for the aisle edge — from{' '}
            <strong>€80</strong> ex VAT on{' '}
            <Link href={ROLLUP_HREF} className="text-blue-600 hover:underline">
              roll-up banners Ireland
            </Link>
            . They are companions, not a substitute for a full back wall.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Pop-up vs zipper vs inhaker — the three back-wall choices
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start here before you argue about centimetres. These three products are not
            interchangeable kits with different marketing names.
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Pop-up display stands</strong> — folding frame with printed fabric; straight
              sizes from 151×224 cm up to 445×224 cm, plus one curved 233×224 cm option; full stand or
              fabric only; optional LED. From <strong>€511.65</strong>. Deep-dive:{' '}
              <Link
                href="/blog/pop-up-display-stands-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                pop-up sizes guide
              </Link>{' '}
              and{' '}
              <Link href={POPUP_HREF} className="text-blue-600 hover:underline">
                pop-up walls Ireland
              </Link>
              .
            </li>
            <li>
              <strong>Zipper walls</strong> — stretch cloth on a 32 mm aluminium frame that packs into
              a carry bag; shapes include arch, pillar, U, wave, curved vertical and curved
              horizontal. The range from-price is <strong>€491.31</strong> for a curved horizontal
              full set printed on the front (arch from €710.16, pillar €532.89, wave €527.63, curved
              vertical €526.86, U €935.60). See the{' '}
              <Link
                href="/blog/zipper-walls-ireland-shapes-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                zipper shapes guide
              </Link>{' '}
              and{' '}
              <Link href={ZIPPER_HREF} className="text-blue-600 hover:underline">
                zipper walls Ireland
              </Link>
              .
            </li>
            <li>
              <strong>Inhaker exhibition walls</strong> — rigid printed panels 88 cm wide at 195,
              247.5 or 300 cm tall; Re-board or Forex; front or both sides. From{' '}
              <strong>€97.44</strong> for the panel — posts and foot plates are not included. See the{' '}
              <Link
                href="/blog/inhaker-exhibition-walls-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                inhaker sizes guide
              </Link>{' '}
              and{' '}
              <Link href={INHAKER_HREF} className="text-blue-600 hover:underline">
                inhaker stands Ireland
              </Link>
              .
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-4">
            If you already own posts at a shell-scheme booth, inhaker panels are usually the
            efficient buy. If you need a freestanding wall that travels between RDS, Cork City Hall
            and Galway venues in a car boot, choose pop-up or zipper instead.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Zipper walls also unlock shapes a pop-up cannot: an entrance arch, a three-sided U booth,
            an S-curve wave, or a tall pillar. Those jobs belong on the zipper aisle of the hall, not
            on a straight folding frame. Conversely, if you already own a matching pop-up frame and
            only need a campaign reprint, order fabric only on the pop-up page rather than buying a
            second full kit.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={INHAKER_IMAGE}
                alt="Inhaker exhibition walls Ireland — rigid printed panel for Dublin shell-scheme booths"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={LED_IMAGE}
                alt="Freestanding LED frames Ireland — unprinted lightbox kit for Cork product launches"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Fabric, curved, LED and table cover — when they beat a pop-up
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Not every Irish booth needs a folding pop-up. Use these companions when the brief is
            different:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <Link href={FABRIC_HREF} className="text-blue-600 hover:underline">
                Fabric banner stands
              </Link>{' '}
              — straight aluminium frame with stretch fabric; complete kit or replacement graphic;
              quoted before print (
              <Link
                href="/blog/fabric-banner-stands-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                fabric stand sizes guide
              </Link>
              ).
            </li>
            <li>
              <Link href={CURVED_HREF} className="text-blue-600 hover:underline">
                Curved banner stands
              </Link>{' '}
              — curved aluminium frame about 3–5 m wide; a different product from a curved zipper
              wall; quoted before print (
              <Link
                href="/blog/curved-banner-stands-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                curved stand sizes guide
              </Link>
              ).
            </li>
            <li>
              <Link href={LED_HREF} className="text-blue-600 hover:underline">
                Freestanding LED frames
              </Link>{' '}
              — rigid double-sided lightbox supplied as an <strong>unprinted</strong> construction
              kit from <strong>€1,098.54</strong>; you add the graphic separately (
              <Link
                href="/blog/freestanding-led-frames-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                LED frame sizes guide
              </Link>
              ).
            </li>
            <li>
              <Link href={TABLE_HREF} className="text-blue-600 hover:underline">
                Custom table covers
              </Link>{' '}
              — fitted print for the front desk; standard sizes or custom up to 1.5 m wide and 6 m
              long; quoted before print (
              <Link
                href="/blog/custom-table-covers-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                table cover sizes guide
              </Link>
              ).
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A common Ashbourne mix for a three-day Irish show is one zipper or fabric back wall, one
            roll-up for the aisle, and a matching table cover — three products, one artwork family.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Quick decision map for Irish buyers
          </h2>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="min-w-full text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">If you need…</th>
                  <th className="px-4 py-3 font-semibold">Choose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {decideRows.map(({ question, pick }) => (
                  <tr key={question}>
                    <td className="px-4 py-3 text-slate-700">{question}</td>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{pick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Buyer</th>
                  <th className="px-4 py-3 font-semibold">Typical mix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {buyerRows.map(({ buyer, use }) => (
                  <tr key={buyer}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{buyer}</td>
                    <td className="px-4 py-3 text-slate-700">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Artwork, lead time and show-date delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Full artwork help is part of the order. Send a logo, a sketch or print-ready files —
            PrintNPack sizes the design to the stand and sends a proof. Nothing is printed until you
            approve that proof.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Standard production is <strong>3–5 working days</strong> after proof approval. If the
            show is sooner, say so on the quote; a faster run is confirmed before print, never
            assumed. Tell us the venue and show date so dispatch from Ashbourne, Co. Meath lands
            before doors open for Dublin, Cork, Galway, Limerick and every other county.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is only confirmed case-by-case when needed. This guide focuses on
            Irish exhibition buyers — the core service from Ashbourne.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order exhibition stands in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Measure the booth footprint and note shell-scheme posts versus open floor</li>
            <li>Pick the family — pop-up, zipper, inhaker, fabric/curved, LED or table cover</li>
            <li>Open the matching product page for centimetre sizes and kit options</li>
            <li>Add a roll-up if you need aisle visibility without another full wall</li>
            <li>Send artwork (logo, sketch or print-ready) and approve the proof</li>
            <li>Confirm the show date and venue so delivery is scheduled before opening</li>
            <li>Take nationwide Ireland delivery or collect from Ashbourne when useful</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to choose an exhibition stand?</p>
            <p className="text-slate-400 text-sm mb-4">
              Pop-up, zipper, inhaker, fabric, LED and table covers — one hall, live quotes, Ireland
              delivery from Ashbourne for Dublin, Cork and Galway shows.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Exhibition Stands Ireland →
              </Link>
              <Link
                href={POPUP_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare Pop-up Walls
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
                q: 'Where can I order exhibition stands in Ireland?',
                a: 'PrintNPack prints exhibition stands in Ashbourne, Co. Meath and delivers to Dublin, Cork, Galway and nationwide. Start on the exhibition stands hall — each stand links to its own sizes and quote.',
              },
              {
                q: 'Is a pop-up wall the same as a zipper wall or an inhaker exhibition wall?',
                a: 'No. A pop-up is a folding frame with printed fabric. A zipper wall is stretch cloth on a 32 mm tube frame with a carry bag. An inhaker wall is a rigid printed panel — posts and foot plates are not included.',
              },
              {
                q: 'How much do exhibition stands cost in Ireland?',
                a: 'From-prices ex VAT: pop-ups from €511.65, zipper walls from €491.31, inhaker panels from €97.44, LED frames from €1,098.54 (unprinted kit). Fabric stands, curved stands and table covers are quoted before print. Roll-ups from €80.',
              },
              {
                q: 'How fast can you print an exhibition stand for an Irish trade show?',
                a: 'Standard production is 3–5 working days after artwork proof approval. Faster runs are confirmed on the quote before print — not assumed.',
              },
              {
                q: 'Do you help with exhibition stand artwork?',
                a: 'Yes. Send a logo, sketch or print-ready files. We size the artwork to the stand and send a proof. Nothing is printed until you approve it.',
              },
              {
                q: 'Do you deliver exhibition stands to Dublin, Cork and Galway before a show?',
                a: 'Yes. Tell us the show date and venue so dispatch from Ashbourne lands before doors open. Collection in Co. Meath is available. UK/EU postage is confirmed case-by-case when needed.',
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
              href: '/blog/pop-up-display-stands-ireland-sizes-buying-guide',
              src: POPUP_IMAGE,
              title: 'Pop-up Display Stands Ireland Guide',
            },
            {
              href: '/blog/zipper-walls-ireland-shapes-sizes-buying-guide',
              src: ZIPPER_IMAGE,
              title: 'Zipper Walls Ireland Shapes Guide',
            },
            {
              href: '/blog/inhaker-exhibition-walls-ireland-sizes-buying-guide',
              src: INHAKER_IMAGE,
              title: 'Inhaker Exhibition Walls Ireland Guide',
            },
            {
              href: '/blog/freestanding-led-frames-ireland-sizes-buying-guide',
              src: LED_IMAGE,
              title: 'Freestanding LED Frames Ireland Guide',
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
