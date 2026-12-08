import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/shop-signs-ireland-fascia-lightbox-aboard-buying-guide`;
const HUB_HREF = '/signboards-shop-signs-ireland';
const VINYL_LETTERS_HREF = '/vinyl-cut-letters-ireland';
const FOAMEX_HREF = '/foamex-boards';
const CORRIBOARD_HREF = '/correx-boards';
const VINYL_BANNERS_HREF = '/vinyl-banners';

const HERO_IMAGE = '/ifa/product/foamex/sign-boards-1000x1000.webp';
const FOAMEX_IMAGE = '/ifa/product/foamex/foam-board-printing-1000x1000.webp';
const VINYL_LETTERS_IMAGE = '/images/vinyl-cut-letters/vinyl-lettering-shop-window.jpg';
const CORREX_IMAGE = '/images/products/correx/correx-signage.jpg';
const FOAMEX_PHOTO_IMAGE = '/ifa/product/foamex/foam-board-photo-prints-1000x1000.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Shop Signs Ireland: Fascia vs Projecting vs Lightbox & A-Board Buying Guide',
  description:
    'How to buy shop signs in Ireland — fascia boards, projecting signs, lightboxes, 3D letters, dibond panels and A-boards, Foamex vs dibond vs acrylic, vs vinyl cut letters, sized to your frontage with a quote from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-08',
  dateModified: '2026-12-08',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I order shop signs in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack makes signboards and shop signs from Ashbourne, Co. Meath — fascia boards, projecting signs, lightboxes, 3D letters, dibond panels, acrylic panels and A-boards — sized to your frontage with nationwide delivery across Ireland. Send the width and height on the signboards page for a quote. There is no public price list because every shop front is a different size.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a fascia and a projecting shop sign?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A fascia board is the long panel above the door that carries the shop name across the frontage. A projecting sign (also called a hanging or bracket sign) sticks out from the wall so people see it as they walk along the street.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose Foamex, dibond or acrylic for a shop sign in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Foamex 3–10 mm suits indoor or short-term signs. A fascia or outdoor board that stays in the weather is usually dibond / ACM, aluminium or a lightbox. Acrylic suits wall, counter or window panels. If you only need a priced Foamex sheet, use the foamex boards page — those start from €15.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are shop signs the same as vinyl cut letters?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Shop signs are rigid boards or built-up letters for the fascia, bracket, lightbox or pavement. Vinyl cut letters are solid-colour film for the glass, supplied on application tape. Full-colour printed vinyl stickers and large PVC vinyl banners are separate products.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you show a price for shop signs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A fascia, projecting sign, lightbox and set of 3D letters are made to the size of the shop. Send the measurements and PrintNPack replies with a quote. Nothing on the shop signs page is a price.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver shop signs to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Signs are made in Ashbourne, Co. Meath and delivered across Ireland — Dublin, Cork, Galway and every county. Fitting to the wall can be arranged on the quote if you need it. UK and EU postage is confirmed case-by-case when required.',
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
      name: 'Shop Signs Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const typeRows = [
  {
    type: 'Fascia board',
    use: 'Long panel above the door — the main shop name across the frontage',
  },
  {
    type: 'Projecting sign',
    use: 'Bracket or hanging sign that sticks out so walkers see it along the street',
  },
  {
    type: 'Lightbox',
    use: 'Illuminated box lit from inside — one side or both for evening trading',
  },
  {
    type: '3D letters',
    use: 'Raised built-up / acrylic letters fixed to the fascia or wall',
  },
  {
    type: 'Dibond / ACM panel',
    use: 'Flat aluminium composite tray for outdoor panels and replacements',
  },
  {
    type: 'A-board',
    use: 'Pavement sandwich board for daily offers, menus and opening hours',
  },
];

const materialRows = [
  {
    material: 'Foamex 3 / 5 / 10 mm',
    detail: 'Indoor or short-term rigid print. Priced Foamex sheets live on the foamex boards page from €15.',
  },
  {
    material: 'Dibond / ACM or aluminium',
    detail: 'Usual choice for outdoor fascia and weather-facing panels that stay up year-round.',
  },
  {
    material: 'Acrylic',
    detail: 'Clear or coloured panels for walls, counters and window mounts.',
  },
  {
    material: 'Lightbox build',
    detail: 'Illuminated housing — say one-sided or double-sided when you send the size.',
  },
];

const buyerRows = [
  {
    buyer: 'Cafés & bakeries',
    use: 'Fascia name plus an A-board for the daily specials',
  },
  {
    buyer: 'Retail & boutiques',
    use: 'Projecting bracket sign readable from along the street',
  },
  {
    buyer: 'Salons, clinics & offices',
    use: 'Clean fascia or acrylic panel with matching window vinyl letters',
  },
  {
    buyer: 'Pubs & hospitality',
    use: 'Lightbox or outdoor dibond panel for evening visibility',
  },
];

export default function ShopSignsIrelandFasciaLightboxAboardBuyingGuide() {
  const title =
    'Shop Signs Ireland: Fascia vs Projecting vs Lightbox & A-Board Buying Guide';
  const description =
    'How to buy shop signs in Ireland — fascia boards, projecting signs, lightboxes, 3D letters, dibond and A-boards, Foamex vs dibond vs acrylic, vs vinyl cut letters, sized to your frontage with a quote from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="shop signs ireland, fascia boards dublin, projecting signs cork, lightbox shop signs ireland, A-board pavement signs galway, dibond ACM signs ireland, 3D letters shop front ashbourne, acrylic shop signs ireland, shopfront signage ireland, signboards ireland"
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
          content="Shop signs Ireland — rigid printed fascia signboard for Dublin high streets"
        />
        <meta property="article:published_time" content="2026-12-08" />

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
          <span className="text-slate-900">Shop Signs Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">8 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Shop Signs Ireland: Fascia vs Projecting vs Lightbox &amp; A-Board Buying
          Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Shop signs Ireland — rigid printed fascia signboard for Dublin high streets"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={FOAMEX_IMAGE}
                alt="Foamex shop sign Ireland — rigid PVC board for Cork retail interiors"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={VINYL_LETTERS_IMAGE}
                alt="Vinyl cut letters Ireland — shop window lettering vs rigid fascia for Galway cafés"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A shop sign is the first thing a customer reads from the pavement — and every Irish
            frontage is a different width, height and fixing. This guide explains how to buy{' '}
            <strong>shop signs in Ireland</strong> from PrintNPack: which type to choose, which
            material lasts outdoors, and when to use rigid boards versus window vinyl letters.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Configure fascia boards, projecting signs, lightboxes, 3D letters, dibond panels and
            A-boards on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              signboards and shop signs
            </Link>{' '}
            page. There is <strong>no public price</strong> — send width and height in centimetres and
            we quote the job from Ashbourne, Co. Meath.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Shop sign types Ireland — fascia, projecting, lightbox and A-board
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start with how people approach your door, not with the thickest board on the list. A
            long Dublin high-street name usually needs a fascia; a narrow Cork laneway often benefits
            from a projecting bracket so walkers see you before they reach the door.
          </p>

          <div className="overflow-x-auto mb-6 not-prose">
            <table className="min-w-full text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Sign type</th>
                  <th className="px-4 py-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {typeRows.map(({ type, use }) => (
                  <tr key={type}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{type}</td>
                    <td className="px-4 py-3 text-slate-700">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-700 leading-relaxed mb-8">
            Add a fascia and a projecting sign as <strong>two quote lines</strong> if you need both.
            Acrylic panels suit indoor walls and counters; choose “Not sure” on the form if you only
            have a photo and measurements — we will say which type fits.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Materials — Foamex vs dibond vs acrylic vs lightbox
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Material choice is mostly about weather and lifespan. A temporary indoor launch board is
            not the same job as a fascia that faces Atlantic rain on a Galway corner.
          </p>

          <div className="overflow-x-auto mb-6 not-prose">
            <table className="min-w-full text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Material</th>
                  <th className="px-4 py-3 font-semibold">When to use it</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {materialRows.map(({ material, detail }) => (
                  <tr key={material}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {material}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-700 leading-relaxed mb-4">
            Print one side or both. Fixings on the quote form include wall fixings, stand-off mounts,
            projecting brackets, hanging hardware and A-frame bases — pick the closest option or “Not
            sure”.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            If you only need a standard printed Foamex sheet with a published from-price, order on{' '}
            <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
              foamex boards
            </Link>{' '}
            instead — those start from <strong>€15</strong> per board. Made-to-measure shopfront work
            stays on the{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              shop signs
            </Link>{' '}
            quote.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FOAMEX_PHOTO_IMAGE}
                alt="Foamex boards Ireland — photo print rigid board vs made-to-measure fascia Ashbourne"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={CORREX_IMAGE}
                alt="Corriboard signage Ireland — short-term outdoor boards vs permanent shop fascia Dublin"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Measure once — what to send for an accurate quote
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Quotes are based on size. Measure the board in centimetres — width across and height
            down. For 3D letters, measure the whole word, not one letter. If you are replacing a sign,
            measure the old one and note how it was fixed.
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Width × height in centimetres for every panel</li>
            <li>Sign type (fascia, projecting, lightbox, letters, dibond, A-board)</li>
            <li>Material preference, or “Not sure”</li>
            <li>One side or both sides</li>
            <li>Wording / logo artwork and quantity</li>
            <li>Whether you need wall fitting arranged on the quote</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys shop signs in Ireland?
          </h2>
          <div className="overflow-x-auto mb-6 not-prose">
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
          <p className="text-slate-700 leading-relaxed mb-8">
            Dublin, Cork and Galway high streets often combine a rigid fascia with{' '}
            <Link href={VINYL_LETTERS_HREF} className="text-blue-600 hover:underline">
              vinyl cut letters
            </Link>{' '}
            on the glass for opening hours — two products, one coherent shopfront.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Shop signs vs vinyl letters, Foamex sheets, corriboard and banners
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Rigid shop signs are <strong>made to the frontage</strong> — not a warehouse carton line
            and not a flat paper poster. Neighbouring formats cover different jobs:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Vinyl cut letters</strong> — solid-colour film for shop windows on application
              tape; see the{' '}
              <Link
                href="/blog/vinyl-cut-letters-ireland-sizes-buying-guide"
                className="text-blue-600 hover:underline"
              >
                vinyl cut letters Ireland sizes guide
              </Link>{' '}
              and{' '}
              <Link href={VINYL_LETTERS_HREF} className="text-blue-600 hover:underline">
                vinyl cut letters
              </Link>
            </li>
            <li>
              <strong>Foamex boards</strong> — priced rigid PVC sheets from €15 for indoor displays;
              see the{' '}
              <Link href="/blog/foamex-boards-ireland-guide" className="text-blue-600 hover:underline">
                foamex boards Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
                foamex boards
              </Link>
            </li>
            <li>
              <strong>Corriboard</strong> — lightweight corrugated plastic for short outdoor and site
              signs; see the{' '}
              <Link href="/blog/corriboard-boards-ireland" className="text-blue-600 hover:underline">
                corriboard boards Ireland guide
              </Link>{' '}
              and{' '}
              <Link href={CORRIBOARD_HREF} className="text-blue-600 hover:underline">
                corriboard boards
              </Link>
            </li>
            <li>
              <strong>Vinyl banners</strong> — large printed PVC sheets for events and temporary
              outdoor messaging on{' '}
              <Link href={VINYL_BANNERS_HREF} className="text-blue-600 hover:underline">
                vinyl banners
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            The usual Irish mix is a made-to-measure fascia or projecting sign for the permanent name,
            vinyl letters for the glass, and Foamex or corriboard for temporary indoor or site work —
            not one format stretched to every job.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Pricing — quote only, no invented list rates
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Shop signs are quoted after you send the size. The product page states clearly that{' '}
            <strong>nothing on the page is a price</strong>, because a fascia, projecting sign,
            lightbox and set of 3D letters are all made to the shop. Do not invent per-square-metre
            rates from memory.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            For comparison only, standard printed{' '}
            <Link href={FOAMEX_HREF} className="text-blue-600 hover:underline">
              foamex boards
            </Link>{' '}
            start from <strong>€15</strong> per sheet when you need a catalogue-priced board rather
            than a bespoke shopfront. Configure the shop-sign quote on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              signboards and shop signs
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Shop signs
            ship as made-to-measure jobs after the quote and production, not as warehouse carton
            stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Fitting to the wall is arranged on the quote if you need it — say so in the wording box.
            Many Irish retailers collect finished panels when they can combine a Meath trip with other
            print work.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is only confirmed case-by-case when needed; this guide focuses on
            Irish shopfront buyers, which is the core shop-signs service from Ashbourne.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order shop signs in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Photograph the frontage and measure width × height in centimetres</li>
            <li>Choose fascia, projecting, lightbox, 3D letters, dibond, acrylic or A-board</li>
            <li>Pick a material — or “Not sure” if you want a recommendation</li>
            <li>Say one side or both, and the fixing style if you know it</li>
            <li>Add vinyl cut letters separately if the glass needs opening hours</li>
            <li>Open the shop signs quote form and send wording / artwork</li>
            <li>Approve the quote, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to quote a shop sign?</p>
            <p className="text-slate-400 text-sm mb-4">
              Fascia boards, projecting signs, lightboxes, 3D letters, dibond and A-boards — sized to
              your Irish frontage, quoted from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Quote Shop Signs Ireland →
              </Link>
              <Link
                href={VINYL_LETTERS_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare Vinyl Cut Letters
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
                q: 'Where can I order shop signs in Ireland?',
                a: 'PrintNPack makes fascia boards, projecting signs, lightboxes, 3D letters, dibond panels and A-boards from Ashbourne, Co. Meath, with delivery to Dublin, Cork, Galway and nationwide. Send the size on the signboards page for a quote.',
              },
              {
                q: 'What is the difference between a fascia and a projecting shop sign?',
                a: 'A fascia is the long panel above the door with the shop name. A projecting (hanging / bracket) sign sticks out from the wall so people see it as they walk along the street.',
              },
              {
                q: 'Should I choose Foamex, dibond or acrylic for a shop sign?',
                a: 'Foamex suits indoor or short-term boards. Outdoor fascia work is usually dibond / ACM, aluminium or a lightbox. Acrylic suits wall, counter or window panels. Priced Foamex sheets start from €15 on the foamex boards page.',
              },
              {
                q: 'Are shop signs the same as vinyl cut letters?',
                a: 'No. Shop signs are rigid boards or built-up letters. Vinyl cut letters are solid-colour film for the glass on application tape. Vinyl banners are large printed PVC sheets.',
              },
              {
                q: 'Do you show a price for shop signs?',
                a: 'No. Every shop front is a different size, so the quote comes after you send width and height. Nothing on the shop signs page is a price.',
              },
              {
                q: 'Do you deliver shop signs to Dublin, Cork and Galway?',
                a: 'Yes. We deliver across Ireland from Ashbourne, with collection available in Co. Meath. Fitting can be arranged on the quote. UK and EU postage is confirmed when needed.',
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
              href: '/blog/vinyl-cut-letters-ireland-sizes-buying-guide',
              src: VINYL_LETTERS_IMAGE,
              title: 'Vinyl Cut Letters Ireland: Shop Window Sizes Buying Guide',
            },
            {
              href: '/blog/foamex-boards-ireland-guide',
              src: FOAMEX_IMAGE,
              title: 'Foamex Boards Ireland Guide',
            },
            {
              href: '/blog/corriboard-boards-ireland',
              src: CORREX_IMAGE,
              title: 'Corriboard Boards Ireland',
            },
            {
              href: '/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide',
              src: FOAMEX_PHOTO_IMAGE,
              title: 'Custom Posters Ireland: Sizes, GSM & Laminate',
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
