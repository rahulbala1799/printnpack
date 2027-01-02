import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/a4-a6-a3-leaflets-ireland-sizes-buying-guide`;
const A6_HREF = '/products/leaflets-a6';
const A4_HREF = '/products/leaflets-a4';
const A3_HREF = '/products/leaflets-a3';
const A5_HREF = '/products/leaflets-a5';
const LEAFLETS_HREF = '/services/leaflets';
const PREMIUM_HREF = '/premium-leaflets-ireland';
const POSTERS_HREF = '/posters';
const BUSINESS_CARDS_HREF = '/business-cards-ireland';

const HERO_IMAGE = '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg';
const A6_IMAGE = '/ifa/product/nofold/Reppixel_A4_flyer_printing01-800x533.jpg';
const A3_IMAGE = '/ifa/product/nofold/Largetrifold.jpg';
const HALF_FOLD_IMAGE = '/ifa/product/Bifold/Bifold.png';
const TRI_FOLD_IMAGE = '/ifa/product/Trifold/Trifold.png';
const A5_IMAGE = '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg';
const PREMIUM_IMAGE =
  '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-gold.jpg';
const POSTER_IMAGE = '/ifa/product/Poster/single_poster.jpg';
const BUSINESS_CARD_IMAGE =
  '/images/products/business-cards/business-cards-ireland-stack.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'A4 vs A6 vs A3 Leaflets Ireland: Sizes Buying Guide',
  description:
    'How to choose leaflet sizes in Ireland — A6 105×148 mm from €0.05, A4 210×297 mm from €0.12, A3 297×420 mm from €0.20, MOQ 100, folds and 90–350 gsm, printed for Dublin, Cork and Galway from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which leaflet size should I buy in Ireland — A6, A4 or A3?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose A6 (105 × 148 mm) for pocket vouchers and high-volume handouts from €0.05, A4 (210 × 297 mm) for detailed brochures and menus from €0.12, and A3 (297 × 420 mm) for large display leaflets and folded presentations from €0.20. A5 remains the mid-size workhorse for letterbox door drops. All three sizes have a minimum order of 100 and 3–5 business day lead times from Ashbourne.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the starting prices for A6, A4 and A3 leaflets in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Catalogue starting prices are A6 from €0.05, A4 from €0.12 and A3 from €0.20. A4 lists bulk discounts at 500 (10%), 1,000 (15%), 2,500 (20%) and 5,000 (25%). Confirm the live quote on each product page — do not invent mid-tier unit rates beyond published from-prices and listed discount tiers.',
      },
    },
    {
      '@type': 'Question',
      name: 'What fold options are available on A6, A4 and A3 leaflets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A6 offers No Fold, Half Fold and Tri-Fold. A4 offers No Fold, Half Fold, Tri-Fold and Z-Fold. A3 offers No Fold, Half Fold, Quarter Fold and Z-Fold. Additional charges may apply for folded formats. Flat no-fold is usually the most economical choice.',
      },
    },
    {
      '@type': 'Question',
      name: 'What paper weights can I choose for A6, A4 and A3 leaflets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'All three catalogue sizes run from 90 gsm to 350 gsm with uncoated, silk, gloss and matt finishes, plus optional matt or gloss lamination. Everyday Irish flyers often sit at 130 gsm; step to 170 gsm for a heavier brochure feel and 250–350 gsm for card-like pieces.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order for leaflet printing in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Minimum order is 100 leaflets for A6, A4 and A3. Lead time is 3–5 business days after artwork is ready. Nationwide delivery is available from Ashbourne, Co. Meath to Dublin, Cork, Galway and every county.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver A6, A4 and A3 leaflets to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack prints leaflets for nationwide Irish delivery from Ashbourne, Co. Meath — including Dublin, Cork, Galway and every county. Local buyers can arrange collection. UK or Europe postage is confirmed on the quote when needed.',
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
      name: 'A4 vs A6 vs A3 Leaflets Ireland Sizes Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'A6',
    dims: '105 × 148 mm',
    from: 'From €0.05',
    use: 'Pocket vouchers, appointment cards, high-volume inserts',
  },
  {
    size: 'A4',
    dims: '210 × 297 mm',
    from: 'From €0.12',
    use: 'Detailed brochures, menus, service catalogues',
  },
  {
    size: 'A3',
    dims: '297 × 420 mm',
    from: 'From €0.20',
    use: 'Large display leaflets, exhibition handouts, folded presentations',
  },
];

const foldRows = [
  {
    size: 'A6',
    folds: 'No Fold · Half Fold · Tri-Fold',
    note: 'Half fold finishes about 52.5 × 148 mm; tri-fold about 35 × 148 mm',
  },
  {
    size: 'A4',
    folds: 'No Fold · Half Fold · Tri-Fold · Z-Fold',
    note: 'Half fold finishes about 105 × 297 mm; tri-fold about 70 × 297 mm',
  },
  {
    size: 'A3',
    folds: 'No Fold · Half Fold · Quarter Fold · Z-Fold',
    note: 'Half fold finishes about 148.5 × 420 mm; quarter fold packs eight panels',
  },
];

export default function A4A6A3LeafletsIrelandSizesBuyingGuide() {
  const title = 'A4 vs A6 vs A3 Leaflets Ireland: Sizes Buying Guide';
  const description =
    'How to choose leaflet sizes in Ireland — A6 105×148 mm from €0.05, A4 210×297 mm from €0.12, A3 297×420 mm from €0.20, MOQ 100, folds and 90–350 gsm, printed for Dublin, Cork and Galway from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="a4 leaflets ireland, a6 leaflets ireland, a3 leaflets ireland, leaflet sizes ireland, flyer printing dublin, a4 brochure printing cork, a6 leaflets galway, leaflet moq ashbourne, leaflet printing ireland buying guide, custom leaflets ireland sizes"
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
          content="A4 leaflets Ireland — full-size flyer print for Dublin menus and service brochures"
        />
        <meta property="article:published_time" content="2027-01-02" />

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
          <span className="text-slate-900">A4 vs A6 vs A3 Leaflets Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">2 Jan 2027 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          A4 vs A6 vs A3 Leaflets Ireland: Sizes Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="A4 leaflets Ireland — full-size flyer print for Dublin menus and service brochures"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={A6_IMAGE}
                alt="A6 leaflets Ireland — pocket-size flyers for Cork event vouchers"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={A3_IMAGE}
                alt="A3 leaflets Ireland — large format flyers for Galway exhibition displays"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Choosing leaflet size is the first buying decision for Irish cafés, clinics, retailers and
            event teams — before gsm, laminate or fold. PrintNPack prints{' '}
            <Link href={A6_HREF} className="text-blue-600 hover:underline">
              A6 leaflets
            </Link>{' '}
            at <strong>105 × 148 mm from €0.05</strong>,{' '}
            <Link href={A4_HREF} className="text-blue-600 hover:underline">
              A4 leaflets
            </Link>{' '}
            at <strong>210 × 297 mm from €0.12</strong>, and{' '}
            <Link href={A3_HREF} className="text-blue-600 hover:underline">
              A3 leaflets
            </Link>{' '}
            at <strong>297 × 420 mm from €0.20</strong>. All three share a{' '}
            <strong>minimum of 100</strong>, full-colour double-sided print, stocks from{' '}
            <strong>90–350 gsm</strong>, and a <strong>3–5 business day</strong> lead time from
            Ashbourne.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide is the size-comparison path after the broader{' '}
            <Link
              href="/blog/leaflet-printing-ireland-guide"
              className="text-blue-600 hover:underline"
            >
              leaflet printing Ireland guide
            </Link>{' '}
            and the A5-specific{' '}
            <Link
              href="/blog/a5-leaflets-ireland-folds-gsm-laminate-buying-guide"
              className="text-blue-600 hover:underline"
            >
              A5 folds vs gsm vs laminate guide
            </Link>
            . It focuses on when to pick pocket A6, standard A4 or large A3 — not special metallic or
            PVC stocks, which live on{' '}
            <Link href={PREMIUM_HREF} className="text-blue-600 hover:underline">
              premium leaflets Ireland
            </Link>
            . Facts come from the live catalogue — confirm your exact quote on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys A6, A4 and A3 leaflets in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match size to how the piece will be handed over, posted or displayed:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin cafés and takeaways using A6 for vouchers, loyalty cards and till inserts — or
              A4 for full menus and multi-offer flyers
            </li>
            <li>
              Cork and Galway clinics, salons and retailers explaining services on A4 brochures, with
              A6 appointment or discount cards as a follow-up piece
            </li>
            <li>
              Exhibition, college and conference teams needing A3 display leaflets or half-fold A3
              presentations that open to A4-scale panels
            </li>
            <li>
              Estate agents, trades and local SMEs who already use A5 for letterbox door drops and
              want a larger A4 leave-behind for showrooms
            </li>
            <li>
              Meath buyers collecting a mixed print kit — leaflets plus{' '}
              <Link href={BUSINESS_CARDS_HREF} className="text-blue-600 hover:underline">
                business cards
              </Link>{' '}
              or posters — from Ashbourne on one trip
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Size comparison — A6 vs A4 vs A3 at a glance
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A6 is a quarter of A4 and half of A5. A3 is twice A4. Catalogue starting prices and
            typical jobs:
          </p>
          <div className="overflow-x-auto mb-4 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Size</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Dimensions</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From price</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sizeRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.dims}</td>
                    <td className="px-4 py-3 text-slate-700">{row.from}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            If you mainly need a letterbox-friendly mid-size flyer, start with{' '}
            <Link href={A5_HREF} className="text-blue-600 hover:underline">
              A5 leaflets
            </Link>{' '}
            instead — A5 is still the everyday Irish door-drop size. Use this A6 / A4 / A3 guide when
            the job is clearly smaller (pocket) or larger (brochure / display) than A5.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            A6 leaflets — pocket size for vouchers and inserts
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            At <strong>105 × 148 mm</strong>, A6 is PrintNPack’s most compact standard leaflet —
            roughly a postcard that fits wallets, till drawers and event goody bags. Catalogue
            pricing starts from <strong>€0.05</strong> with MOQ <strong>100</strong>, so it suits
            high-volume promotions where every cent of paper area matters.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Keep copy short: offer, date, QR or address, and a clear brand mark. Design tips on the
            A6 product page include a 3 mm safe margin, minimum 8 pt body / 10 pt headings, 300 dpi
            artwork, CMYK colour and 3 mm bleed for edge-to-edge colour. Fold options are No Fold,
            Half Fold and Tri-Fold (fold charges may apply).
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Typical Irish A6 jobs: discount vouchers, appointment cards, loyalty inserts, product
            info cards and event tickets. Pair A6 with an A4 menu or service brochure when you need
            both a leave-behind detail sheet and a pocket reminder.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={A6_IMAGE}
                alt="A6 leaflets Ireland — compact flyer size for Dublin café vouchers"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={HALF_FOLD_IMAGE}
                alt="Half fold leaflets Ireland — booklet-style A4 flyers for Cork events"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            A4 leaflets — the detailed brochure size
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A4 at <strong>210 × 297 mm</strong> is the familiar desk and printer size — room for
            longer service lists, photo grids and multi-column menus without shrinking type. Catalogue
            pricing starts from <strong>€0.12</strong>, MOQ <strong>100</strong>, with listed bulk
            discounts at 500 (10%), 1,000 (15%), 2,500 (20%) and 5,000 (25%).
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Fold types on A4 are No Fold, Half Fold, Tri-Fold and Z-Fold. Flat A4 maximises one sheet
            for information sheets and posters-at-hand. Half fold creates a four-page booklet finishing
            about 105 × 297 mm — useful for menus and event programmes. Tri-fold and Z-fold organise
            six panels into a narrower finished pack for handouts.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Design tips for A4 include a 3 mm edge margin, minimum 9 pt body / 12 pt headings, 300 dpi
            CMYK artwork and 3 mm bleed where colour runs to the trim. Configure fold, gsm, finish and
            laminate on the{' '}
            <Link href={A4_HREF} className="text-blue-600 hover:underline">
              A4 leaflets
            </Link>{' '}
            product page — the quote is the source of truth for your exact unit rate.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            A3 leaflets — large format impact
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A3 at <strong>297 × 420 mm</strong> is twice A4 — the size for bold visuals, exhibition
            handouts, technical layouts and presentations that need breathing room. Catalogue pricing
            starts from <strong>€0.20</strong> with the same <strong>MOQ 100</strong> and{' '}
            <strong>3–5 business day</strong> lead time.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Fold options are No Fold, Half Fold, Quarter Fold and Z-Fold. Flat A3 works as a large
            information sheet or temporary display leaflet. Half fold opens like a large booklet
            finishing about 148.5 × 420 mm. Quarter fold packs eight panels into a more portable
            finished size for detailed guides.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            For wall or window display that must stay up for weeks, compare A3 leaflets with dedicated{' '}
            <Link href={POSTERS_HREF} className="text-blue-600 hover:underline">
              posters
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/custom-posters-ireland-sizes-gsm-laminate-buying-guide"
              className="text-blue-600 hover:underline"
            >
              custom posters Ireland sizes guide
            </Link>
            . Leaflets stay the better choice when the piece must fold, stack or travel in a bag.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={A3_IMAGE}
                alt="A3 leaflets Ireland — large format print for Dublin trade show handouts"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={TRI_FOLD_IMAGE}
                alt="Tri-fold leaflets Ireland — six-panel A4 brochures for Galway SMEs"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Folds by size — what each catalogue lists
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Start with how people will open the piece, then match a fold. Flat no-fold is usually the
            fastest and most economical option on every size. Additional charges may apply for folded
            formats:
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Size</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Fold options</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {foldRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.folds}</td>
                    <td className="px-4 py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Paper weight, finishes and laminate
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A6, A4 and A3 all list stocks from <strong>90 gsm</strong> (ultra light mass mailings)
            through <strong>130 gsm</strong> flyers, <strong>170 gsm</strong> professional brochures,
            then <strong>250 / 300 / 350 gsm</strong> for premium and ultra-premium feel. Finishes
            include uncoated, silk, gloss and matt, with optional matt or gloss lamination.
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              <strong>130 gsm</strong> — everyday Irish flyers and high-volume handouts
            </li>
            <li>
              <strong>170 gsm</strong> — menus and service brochures that should feel substantial
            </li>
            <li>
              <strong>250–350 gsm</strong> — card-like presentations and premium leave-behinds
            </li>
            <li>
              <strong>No laminate</strong> — most economical and writeable; add matt or gloss laminate
              for counter stock that is handled often
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Price, MOQ and turnaround — catalogue facts only
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Published starting prices are <strong>A6 from €0.05</strong>,{' '}
            <strong>A4 from €0.12</strong> and <strong>A3 from €0.20</strong>. Minimum order is{' '}
            <strong>100</strong> on each size. Lead time is <strong>3–5 business days</strong>. A4
            lists bulk discounts at 500 / 1,000 / 2,500 / 5,000 (10% / 15% / 20% / 25%). A5 — the
            mid-size door-drop format — starts from €0.08 with the same MOQ and similar bulk steps.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Do not invent mid-tier unit rates beyond those published from-prices and listed discount
            tiers. Configure size, fold, gsm, finish, laminate and quantity on the product pages or
            start from the{' '}
            <Link href={LEAFLETS_HREF} className="text-blue-600 hover:underline">
              leaflets Ireland
            </Link>{' '}
            service hub. Sample packs of stocks, finishes and folds are available on request.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Leaflets ship
            as made-to-print jobs after artwork and production. Many Irish buyers pair a leaflet run
            with business cards or a poster set so one Ashbourne pickup covers the full campaign kit.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe postage is confirmed on the quote when needed; this guide focuses on Irish
            buyers, which is the core leaflet service from Ashbourne. Prefer print-ready PDF with
            embedded fonts or outlined type at 300 dpi CMYK; high-resolution JPEG is accepted, but PDF
            keeps layout more reliable at press.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to choose and order the right size
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide pocket (A6), detailed brochure (A4) or large display leaflet (A3) — use A5 for letterbox mid-size</li>
            <li>Pick No Fold or a listed fold for that size (fold charges may apply)</li>
            <li>Choose gsm — 130 for everyday handouts, 170+ for a heavier brochure feel</li>
            <li>Select uncoated, silk, gloss or matt — add laminate only if the piece is handled often</li>
            <li>Supply print-ready PDF at 300 dpi CMYK with the safe margins and bleed listed for that size</li>
            <li>Order from 100 upwards and use listed A4 bulk tiers where useful</li>
            <li>Approve production, then take nationwide delivery or collect from Ashbourne</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to print the right leaflet size?</p>
            <p className="text-slate-400 text-sm mb-4">
              A6 from €0.05, A4 from €0.12, A3 from €0.20 — MOQ 100, 90–350 gsm, delivered across
              Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={A4_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Order A4 Leaflets Ireland →
              </Link>
              <Link
                href={A6_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare A6 Leaflets
              </Link>
              <Link
                href={A3_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Compare A3 Leaflets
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
                q: 'Which leaflet size should I buy in Ireland — A6, A4 or A3?',
                a: 'A6 (105 × 148 mm from €0.05) for pocket vouchers and inserts, A4 (210 × 297 mm from €0.12) for detailed brochures and menus, A3 (297 × 420 mm from €0.20) for large display leaflets. Use A5 for everyday letterbox door drops. MOQ 100 and 3–5 business days on each size.',
              },
              {
                q: 'What are the starting prices for A6, A4 and A3 leaflets in Ireland?',
                a: 'Catalogue from-prices are A6 €0.05, A4 €0.12 and A3 €0.20. A4 lists bulk discounts at 500, 1,000, 2,500 and 5,000. Confirm the live quote on each product page.',
              },
              {
                q: 'What fold options are available on A6, A4 and A3 leaflets?',
                a: 'A6: No Fold, Half Fold, Tri-Fold. A4: No Fold, Half Fold, Tri-Fold, Z-Fold. A3: No Fold, Half Fold, Quarter Fold, Z-Fold. Additional charges may apply for folded formats.',
              },
              {
                q: 'What paper weights can I choose for A6, A4 and A3 leaflets?',
                a: '90–350 gsm with uncoated, silk, gloss and matt finishes, plus optional matt or gloss laminate. 130 gsm suits everyday flyers; 170 gsm feels more like a brochure; 250–350 gsm is card-like.',
              },
              {
                q: 'What is the minimum order for leaflet printing in Ireland?',
                a: 'Minimum order is 100 for A6, A4 and A3. Lead time is 3–5 business days after artwork is ready.',
              },
              {
                q: 'Do you deliver A6, A4 and A3 leaflets to Dublin, Cork and Galway?',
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
              href: '/blog/a5-leaflets-ireland-folds-gsm-laminate-buying-guide',
              src: A5_IMAGE,
              title: 'A5 Leaflets Ireland: Folds vs GSM vs Laminate',
            },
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
