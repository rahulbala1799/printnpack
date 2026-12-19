import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/company-logo-stamps-ireland-invoice-artwork-buying-guide`;
const HUB_HREF = '/company-logo-stamps-ireland';
const STAMPS_HUB = '/rubber-stamps-ireland';
const SELF_INKING_HREF = '/self-inking-stamps-ireland';
const SEAL_HREF = '/company-seal-stamps-ireland';
const NCR_HREF = '/ncr-pads-ireland';

const HERO_IMAGE = '/images/rubber-stamps/RubberStamp_10.jpg';
const STAMP_DETAIL = '/images/rubber-stamps/RubberStamp_15.jpg';
const STAMP_MOUNT = '/images/rubber-stamps/RubberStamp_12.jpg';
const STAMP_ALT = '/images/rubber-stamps/Rubberstam_8.jpg';
const STAMP_OFFICE = '/images/rubber-stamps/RubberStamp_11.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Company Logo Stamps Ireland: Invoice & Letterhead Artwork Buying Guide',
  description:
    'How to buy a company logo stamp in Ireland — PDF, PNG or AI artwork, proof before engraving, self-inking vs wooden mounts from around €20–€45, for Dublin, Cork and Galway invoices and letterheads.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy a company logo stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack engraves company logo stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the company logo stamps Ireland page. Local buyers in Meath and Dublin can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much is a company logo stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Logo stamps start around €20. A full company layout with logo and several lines of text is usually €25–€45. Price depends on impression size and whether you choose a self-inking mount or a wooden handle. There is no minimum order.',
      },
    },
    {
      '@type': 'Question',
      name: 'What artwork file should I send for a logo stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A vector file (PDF, AI or SVG) gives the cleanest die. A high-resolution PNG also works. Very fine lines and tiny type drop out of a rubber impression, so we simplify artwork on the proof rather than engraving a file that will not stamp clearly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a company logo stamp the same as a company seal stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A company logo stamp brands invoices, letterheads, delivery notes and goods-in paperwork. A company seal or certified-copy stamp is a separate mount for solicitor and accountant wording. Company stamps are standard practice on Irish invoices, but they are not a legal requirement.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I choose self-inking or a wooden handle for a logo stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose self-inking when staff stamp invoices every day — the pad sits inside the mount. Choose a wooden handle when use is occasional. Most logo stamps land between €20 and €45 either way; a compact office self-inking stamp without a logo starts from around €15.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver company logo stamps to Dublin, Cork and Galway?',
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
      name: 'Company Logo Stamps Ireland Invoice Artwork Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Accounts and SMEs',
    use: 'Trading name, logo and address on invoices, delivery notes and letterheads',
  },
  {
    buyer: 'Reception and warehouse',
    use: '“Received” plus company name for goods-in, or a return-address impression',
  },
  {
    buyer: 'Directors and owners',
    use: 'Wordmark or logo above address lines for correspondence leaving the office',
  },
  {
    buyer: 'Multi-desk teams',
    use: 'Matching second stamp so two people share the same layout',
  },
];

const layoutRows = [
  {
    layout: 'Logo centred above three address lines',
    best: 'Everyday invoice and letterhead stamping',
    note: 'Usually €25–€45 with a self-inking mount',
  },
  {
    layout: 'Wordmark only, no fine illustration',
    best: 'Clean brand mark when the logo is complex',
    note: 'Simplifies fine lines that would drop out',
  },
  {
    layout: '“Received” plus company name',
    best: 'Goods-in desks and warehouse paperwork',
    note: 'Shorter text; often toward the lower price band',
  },
  {
    layout: 'Logo plus name, phone, CRO or VAT',
    best: 'Full company block on Irish invoices',
    note: 'Confirm exact CRO/VAT text before engraving',
  },
];

const compareRows = [
  {
    option: 'Company logo stamp',
    best: 'Brand mark on invoices, letterheads and delivery notes',
    note: 'Typically €20–€45; proof of artwork before engraving',
  },
  {
    option: 'Company seal / solicitor stamp',
    best: 'Certified true copy, signature and formal seals',
    note: '€20–€45 or €50–€80; not a logo invoice stamp',
  },
  {
    option: 'Loyalty card stamp',
    best: 'Café “buy nine, get one” till cards',
    note: 'From around €15; 10–12mm icon, wrong size for invoices',
  },
  {
    option: 'Rocker packaging stamp',
    best: 'Branding plain kraft bags and boxes',
    note: 'Typically €50–€80; retail packaging, not letterheads',
  },
];

export default function CompanyLogoStampsIrelandInvoiceArtworkBuyingGuide() {
  const title =
    'Company Logo Stamps Ireland: Invoice & Letterhead Artwork Buying Guide';
  const description =
    'Buy a company logo stamp in Ireland with confidence — PDF, PNG or AI artwork, proof before engraving, self-inking vs wooden mounts from around €20–€45, with same-day dispatch from Ashbourne for Dublin, Cork, Galway and nationwide offices.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="company logo stamps ireland, company stamp ireland, logo stamp for business dublin, invoice stamp cork, letterhead stamp galway, company stamp ashbourne, self-inking logo stamp ireland, rubber company logo stamp, CRO number stamp ireland, business logo stamp nationwide"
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
          content="Company logo stamps Ireland — custom invoice and letterhead rubber stamp for Dublin offices"
        />
        <meta property="article:published_time" content="2026-12-19" />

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
          <span className="text-slate-900">Company Logo Stamps Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">19 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Company Logo Stamps Ireland: Invoice & Letterhead Artwork Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Company logo stamps Ireland — custom invoice rubber stamp for Dublin offices"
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
                alt="Logo stamp Ireland — engraved die detail for Cork company invoices"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={STAMP_MOUNT}
                alt="Self-inking company logo stamp Ireland — office mount for Galway letterheads"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish SMEs stamp invoices, letterheads and delivery notes every day. A{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              company logo stamp in Ireland
            </Link>{' '}
            puts your mark, trading name and address in one impression — without rewriting the same
            block by hand. This guide covers artwork files that engrave cleanly, layouts that stamp
            well, self-inking versus wooden mounts, and the published price bands from Ashbourne.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack laser-engraves the rubber die in Ashbourne. Logo stamps start around{' '}
            <strong>€20</strong>. A full company layout with logo and several lines of text is usually{' '}
            <strong>€25–€45</strong>. There is no minimum order. That is a different product from a
            solicitor{' '}
            <Link href={SEAL_HREF} className="text-blue-600 hover:underline">
              company seal stamp
            </Link>
            , a café{' '}
            <Link href="/loyalty-card-stamps-ireland" className="text-blue-600 hover:underline">
              loyalty card stamp
            </Link>{' '}
            or a packaging{' '}
            <Link href="/rocker-stamps-ireland" className="text-blue-600 hover:underline">
              rocker stamp
            </Link>
            . For the broader office overview see the{' '}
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
            Who buys company logo stamps in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most logo-stamp orders come from offices that need a consistent brand block on paperwork
            leaving the desk. Dublin city teams often collect or take next-day courier from Ashbourne;
            Cork and Galway offices order the same mounts for accounts and reception.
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
            Artwork that stamps cleanly: PDF, PNG or AI
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A vector file (PDF, AI or SVG) gives the cleanest die. A high-resolution PNG also works.
            Very fine lines and tiny type drop out of a rubber impression, so we simplify artwork on
            the proof rather than engraving a file that will not stamp clearly. Keep the logo to one
            colour in the impression — black ink is the default for accounts; blue is common when
            the stamp sits next to a handwritten signature.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Email the logo and the exact text you want under it. We send a proof before manufacturing
            so you can check spelling, CRO or VAT number, and how the logo sits in the impression.
            Company stamps are standard practice on Irish invoices and delivery notes, but they are
            not a legal requirement. If you need a certified-copy or seal layout for a solicitor or
            accountant, that is a separate mount on the company seal page.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={STAMP_OFFICE}
              alt="Company stamp Ireland — office rubber stamps for nationwide invoice desks"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Layouts that work on Irish invoices
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Two to five lines is the usual company block: trading name, address, phone, and a CRO or
            VAT number if you want it on invoices. “Received”, “Paid” and short return-address stamps
            use the same mounts with less text.
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Layout</th>
                  <th className="py-3 pr-4 font-semibold text-slate-900">Best for</th>
                  <th className="py-3 font-semibold text-slate-900">Repo facts</th>
                </tr>
              </thead>
              <tbody>
                {layoutRows.map((row) => (
                  <tr key={row.layout} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800">{row.layout}</td>
                    <td className="py-3 pr-4 text-slate-700">{row.best}</td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Directors who want the logo and a signature on one die should say so early — we will say
            if the impression size needs to grow. Matching a second till or desk stamp uses the same
            artwork, so reorders stay straightforward.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Self-inking vs wooden handle for logo stamps
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Self-inking mounts are the usual choice for a busy accounts desk — the pad sits inside
            the mount in black, blue or red. A traditional wooden hand stamp fits occasional use when
            you do not want a self-inking body on the desk. Most logo stamps land between €20 and €45;
            a compact office self-inking stamp without a logo starts from around €15.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">Self-inking makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Staff stamp invoices every day
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want a built-in pad (black, blue or red)
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The layout is logo plus a few address lines
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need same-day dispatch after proof approval
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">A wooden handle fits when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Use is occasional rather than every invoice
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You already keep a separate ink pad
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The logo layout is still in the €20–€45 band
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You prefer a hand stamp over a self-inking body
                </li>
              </ul>
            </div>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Everyday Paid / Received and address-only stamps also sit on the{' '}
            <Link href={SELF_INKING_HREF} className="text-blue-600 hover:underline">
              self-inking stamps Ireland
            </Link>{' '}
            page. Impression sizes for those office mounts typically run from about 40×20 mm to
            70×30 mm — say if you need a larger logo field when you send the artwork.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Logo stamps vs seal, loyalty and rocker mounts
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Irish offices often need more than one stamp. Keep the jobs separate so a café loyalty
            die or a bag rocker never lands on an invoice block.
          </p>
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
                    <td className="py-3 pr-4 font-medium text-slate-800">{row.option}</td>
                    <td className="py-3 pr-4 text-slate-700">{row.best}</td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Deep-dives for the other mounts are in the{' '}
            <Link
              href="/blog/company-seal-stamps-ireland-solicitor-buying-guide"
              className="text-blue-600 hover:underline"
            >
              company seal stamps solicitor buying guide
            </Link>
            , the{' '}
            <Link
              href="/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide"
              className="text-blue-600 hover:underline"
            >
              loyalty card stamps buying guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide"
              className="text-blue-600 hover:underline"
            >
              rocker stamps buying guide
            </Link>
            . Offices that also print duplicate invoices or receipt pads can browse{' '}
            <Link href={NCR_HREF} className="text-blue-600 hover:underline">
              NCR pads Ireland
            </Link>{' '}
            separately — that is printed stationery, not a logo die.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_ALT}
                alt="Business logo stamp Ireland — rubber stamps engraved in Ashbourne Co Meath"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_DETAIL}
                alt="Invoice stamp Ireland — company logo die for Dublin letterheads"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Same-day dispatch and Ireland delivery
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Dies are laser-engraved in <strong>Ashbourne, Co. Meath</strong>. Same-day dispatch is
            available once the artwork and text are approved, with next-day courier across Ireland.
            We deliver to <strong>Dublin, Cork, Galway</strong> and every Irish county; local buyers
            can collect from Ashbourne Business Centre.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Call <strong>+353 89 415 7369</strong> if you need the stamp today so we can confirm
            workload before you send the logo. UK and EU postage is available when you need it, with
            the cost confirmed in the quote — it is not the default Ireland path. Browse all stamp
            types from the{' '}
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
            How to order a company logo stamp in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the company logo stamps Ireland page</li>
            <li>Send the logo as PDF, AI, SVG or high-resolution PNG, plus the exact text lines</li>
            <li>Say if you need self-inking or a wooden handle, and ink colour if not black</li>
            <li>Approve the proof — check spelling, CRO/VAT and how the logo sits</li>
            <li>Confirm Ireland delivery or Ashbourne collection</li>
            <li>Order a matching second stamp if two desks need the same impression</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready for a company logo stamp?</p>
            <p className="text-slate-400 text-sm mb-4">
              Logo stamps from around €20 · full layouts usually €25–€45 · proof before engraving ·
              Ireland delivery from Ashbourne · same-day dispatch after artwork is approved.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Company Logo Stamps Ireland →
              </Link>
              <Link
                href={STAMPS_HUB}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                All Rubber Stamps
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
                q: 'Where can I buy a company logo stamp in Ireland?',
                a: 'PrintNPack engraves company logo stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the company logo stamps Ireland page. Local buyers in Meath and Dublin can collect. UK and EU postage is quoted when needed.',
              },
              {
                q: 'How much is a company logo stamp in Ireland?',
                a: 'Logo stamps start around €20. A full company layout with logo and several lines of text is usually €25–€45. Price depends on impression size and whether you choose a self-inking mount or a wooden handle. There is no minimum order.',
              },
              {
                q: 'What artwork file should I send for a logo stamp?',
                a: 'A vector file (PDF, AI or SVG) gives the cleanest die. A high-resolution PNG also works. Very fine lines and tiny type drop out of a rubber impression, so we simplify artwork on the proof rather than engraving a file that will not stamp clearly.',
              },
              {
                q: 'Is a company logo stamp the same as a company seal stamp?',
                a: 'No. A company logo stamp brands invoices, letterheads, delivery notes and goods-in paperwork. A company seal or certified-copy stamp is a separate mount for solicitor and accountant wording. Company stamps are standard practice on Irish invoices, but they are not a legal requirement.',
              },
              {
                q: 'Should I choose self-inking or a wooden handle for a logo stamp?',
                a: 'Choose self-inking when staff stamp invoices every day — the pad sits inside the mount. Choose a wooden handle when use is occasional. Most logo stamps land between €20 and €45 either way; a compact office self-inking stamp without a logo starts from around €15.',
              },
              {
                q: 'Do you deliver company logo stamps to Dublin, Cork and Galway?',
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
              href: '/blog/company-seal-stamps-ireland-solicitor-buying-guide',
              src: HERO_IMAGE,
              title: 'Company Seal Stamps Ireland: Solicitor & Accountant Buying Guide',
            },
            {
              href: '/blog/business-stamps-ireland-guide',
              src: HERO_IMAGE,
              title: 'Business Stamps Ireland | Custom Rubber & Company Stamps from €15',
            },
            {
              href: '/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide',
              src: '/images/rubber-stamps/RubberStamp_13.jpg',
              title: 'Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide',
            },
            {
              href: '/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide',
              src: HERO_IMAGE,
              title: 'Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide',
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
