import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/company-seal-stamps-ireland-solicitor-buying-guide`;
const HUB_HREF = '/company-seal-stamps-ireland';
const STAMPS_HUB = '/rubber-stamps-ireland';
const LOGO_HREF = '/company-logo-stamps-ireland';
const SELF_INKING_HREF = '/self-inking-stamps-ireland';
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
    'Company Seal Stamps Ireland: Solicitor & Accountant Buying Guide',
  description:
    'How to buy company seal and solicitor stamps in Ireland — certified true copy, signature and heavy wooden seals from around €20–€45 or €50–€80, same-day dispatch from Ashbourne for Dublin, Cork and Galway practices.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-17',
  dateModified: '2026-12-17',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy a company seal stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack engraves company seals, certified-copy stamps and signature stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the company seal stamps Ireland page. Practices in Meath and Dublin can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much is a company seal or solicitor stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Signature and certified-copy stamps start around €20–€45. Larger company seals and heavy wooden mounts are typically €50–€80. A basic office self-inking stamp without a seal layout starts from around €15.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you make certified true copy stamps for solicitors and accountants?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. “Certified true copy”, “copy” and similar wording are routine orders. You provide the exact sentence your firm uses. Self-inking mounts are the usual choice for a busy office.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a company seal stamp by law in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Company stamps are standard practice on Irish invoices and delivery notes, but they are not a legal requirement. Your firm confirms which stamp a filing needs — PrintNPack engraves the wording you supply and does not advise on legal use.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can a solicitor stamp be dispatched for a filing deadline?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Same-day dispatch from Ashbourne when the wording is approved and the mount is a standard self-inking or wooden handle. A complex seal with a crest needs a proof first, which can move dispatch to the next morning. Call +353 89 415 7369 if a document has to go out today.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver company seal stamps to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the wording is confirmed, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
      name: 'Company Seal Stamps Ireland Solicitor Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Solicitors',
    use: 'Certified true copy, company impressions and named signature stamps for documents leaving the office',
  },
  {
    buyer: 'Accountants',
    use: 'Company name and number seals, copy/draft marks and engagement paperwork',
  },
  {
    buyer: 'Notaries',
    use: 'Authorised signatory stamps and firm wording that must match the practice style',
  },
  {
    buyer: 'Company secretaries',
    use: 'Registered name, number and address layouts for board packs and filings',
  },
];

const stampTypeRows = [
  {
    type: 'Certified true copy / copy / draft',
    best: 'Documents leaving a busy office',
    note: 'Around €20–€45; self-inking is the usual mount',
  },
  {
    type: 'Signature stamp',
    best: 'Named fee earner or authorised signatory',
    note: 'Around €20–€45; signature plus name and title',
  },
  {
    type: 'Larger company seal',
    best: 'Name, number, crest or formal company impression',
    note: 'Typically €50–€80; often a heavy wooden mount',
  },
  {
    type: 'Office self-inking (non-seal)',
    best: 'Invoice, Paid, Received or return address',
    note: 'From around €15; see company logo / self-inking pages',
  },
];

const compareRows = [
  {
    option: 'Company seal / solicitor stamp',
    best: 'Legal and accounting wording, seals and certified copies',
    note: '€20–€45 or €50–€80 depending on mount',
  },
  {
    option: 'Company logo stamp',
    best: 'Brand mark on invoices and letterheads',
    note: 'Typically €20–€45; not a certified-copy mount',
  },
  {
    option: 'Loyalty card stamp',
    best: 'Café “buy nine, get one” till cards',
    note: 'From around €15; 10–12mm icon, wrong tool for filings',
  },
  {
    option: 'Rocker packaging stamp',
    best: 'Branding plain kraft bags and boxes',
    note: 'Typically €50–€80; retail packaging, not practice seals',
  },
];

export default function CompanySealStampsIrelandSolicitorBuyingGuide() {
  const title =
    'Company Seal Stamps Ireland: Solicitor & Accountant Buying Guide';
  const description =
    'Buy company seal and solicitor stamps in Ireland with confidence — certified true copy, signature and heavy wooden seals from around €20–€45 or €50–€80, same-day dispatch from Ashbourne for Dublin, Cork, Galway and nationwide practices.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="company seal stamps ireland, solicitor stamp ireland, certified true copy stamp dublin, accountant stamp cork, notary stamp galway, company seal ashbourne, signature stamp ireland, heavy wooden company seal ireland, solicitor stamps nationwide, rubber company seal ireland"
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
          content="Company seal stamps Ireland — solicitor and accountant rubber stamp for Dublin practices"
        />
        <meta property="article:published_time" content="2026-12-17" />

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
          <span className="text-slate-900">Company Seal Stamps Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">17 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Company Seal Stamps Ireland: Solicitor & Accountant Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Company seal stamps Ireland — custom solicitor rubber stamp for Dublin law firms"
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
                alt="Solicitor stamp Ireland — engraved die detail for Cork certified copy marks"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={STAMP_MOUNT}
                alt="Self-inking company seal Ireland — office mount for Galway accounting practices"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish solicitors, accountants and notaries stamp documents every day — company details,
            “certified true copy”, “copy” and named signature marks for authorised signatories. This
            guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              company seal stamps in Ireland
            </Link>
            : which stamp type fits a filing desk, when a self-inking mount beats a heavy wooden
            seal, what the published price bands are, and how same-day dispatch from Ashbourne
            covers Dublin, Cork, Galway and every county.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack laser-engraves the rubber die in Ashbourne. Signature and certified-copy
            stamps start around <strong>€20–€45</strong>. Larger company seals and heavy wooden
            mounts are typically <strong>€50–€80</strong>. That is a different product from a café{' '}
            <Link href="/loyalty-card-stamps-ireland" className="text-blue-600 hover:underline">
              loyalty card stamp
            </Link>{' '}
            or a packaging{' '}
            <Link href="/rocker-stamps-ireland" className="text-blue-600 hover:underline">
              rocker stamp
            </Link>
            . For everyday invoice and logo stamps see the{' '}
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
            Who buys company seal stamps in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most seal and certified-copy orders come from practices that need exact wording on
            documents leaving the office. Dublin city firms often collect or take next-day courier
            from Ashbourne; Cork and Galway offices order the same mounts for filing desks and
            reception.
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
            Seal vs certified copy vs signature stamp
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            We engrave the wording you supply. We do not advise which stamp a filing needs — your
            firm confirms the text. Common orders are a company impression for engagements, a
            certified-copy stamp for documents leaving the office, and a signature stamp so a named
            person is not signing every copy by hand.
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Stamp type</th>
                  <th className="py-3 pr-4 font-semibold text-slate-900">Best for</th>
                  <th className="py-3 font-semibold text-slate-900">Repo facts</th>
                </tr>
              </thead>
              <tbody>
                {stampTypeRows.map((row) => (
                  <tr key={row.type} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800">{row.type}</td>
                    <td className="py-3 pr-4 text-slate-700">{row.best}</td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Typical layouts include company name, number and registered address; the sentence
            “Certified a true copy of the original”; signature plus name and title; or a second
            identical stamp for another fee earner. Send the exact company name, number and any crest
            or wording the seal must carry — we proof the layout before engraving on larger seals.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={STAMP_OFFICE}
              alt="Accountant stamp Ireland — office rubber stamps for nationwide practice desks"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Self-inking vs heavy wooden company seals
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Self-inking mounts are the usual choice for a busy solicitor or accountant desk —
            certified-copy and signature stamps sit in this band around €20–€45. Larger company
            seals and heavy wooden mounts typically land at €50–€80 when the impression is bigger or
            a crest needs space.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">Self-inking makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Staff stamp copies all day
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want a built-in pad (black, blue or red)
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The wording is short certified-copy text
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need a named signature stamp quickly
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">A heavy wooden seal fits when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The company seal is larger or formal
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>A crest or full name/number layout needs room
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Use is occasional rather than every file
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You expect the €50–€80 mount band
                </li>
              </ul>
            </div>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Everyday invoice, Paid / Received and logo-only stamps sit on the{' '}
            <Link href={SELF_INKING_HREF} className="text-blue-600 hover:underline">
              self-inking stamps Ireland
            </Link>{' '}
            and{' '}
            <Link href={LOGO_HREF} className="text-blue-600 hover:underline">
              company logo stamps Ireland
            </Link>{' '}
            pages — from around €15 for a compact self-inking mount, with most logo stamps between
            €20 and €45. Those are not certified-copy or heavy seal mounts.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Seal stamps vs logo, loyalty and rocker mounts
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Irish offices often need more than one stamp. Keep the jobs separate so a café loyalty
            die or a bag rocker never lands on a certified copy.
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
              href="/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide"
              className="text-blue-600 hover:underline"
            >
              loyalty card stamps buying guide
            </Link>
            , the{' '}
            <Link
              href="/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide"
              className="text-blue-600 hover:underline"
            >
              rocker stamps buying guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/clothing-name-stamps-ireland-school-uniform-buying-guide"
              className="text-blue-600 hover:underline"
            >
              clothing name stamps guide
            </Link>
            . Practices that also print duplicate dockets or receipt pads can browse{' '}
            <Link href={NCR_HREF} className="text-blue-600 hover:underline">
              NCR pads Ireland
            </Link>{' '}
            separately — that is printed stationery, not a seal die.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_ALT}
                alt="Notary stamp Ireland — rubber stamps engraved in Ashbourne Co Meath"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_DETAIL}
                alt="Certified true copy stamp Ireland — short wording die for Dublin solicitor desks"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Filing deadlines and same-day dispatch
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Call with the deadline before you assume same-day. If the text is final and the mount is
            a standard self-inking or wooden handle, we engrave and dispatch the same day. A complex
            seal with a crest needs a proof first, which can move dispatch to the next morning.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            For a document that has to go out today, call{' '}
            <strong>+353 89 415 7369</strong> so we can confirm workload before you send wording.
            Practices in Meath and Dublin often collect from Ashbourne Business Centre; firms
            elsewhere in Ireland get next-day courier after same-day dispatch.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Ireland delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Dies are laser-engraved in <strong>Ashbourne, Co. Meath</strong>. Same-day dispatch is
            available once the wording is confirmed, with next-day courier across Ireland. We
            deliver to <strong>Dublin, Cork, Galway</strong> and every Irish county; local buyers
            can collect.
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
            How to order a company seal stamp in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the company seal stamps Ireland page and choose seal, certified-copy or signature</li>
            <li>Send the exact wording — company name and number, crest, or the firm’s certified-copy sentence</li>
            <li>Say if you need self-inking or a heavy wooden mount, and ink colour if not black</li>
            <li>Approve the proof on larger seals or crest layouts before engraving</li>
            <li>Confirm Ireland delivery or Ashbourne collection and any filing deadline</li>
            <li>Order a second identical stamp for another fee earner if two desks need the same mark</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready for a company seal or solicitor stamp?</p>
            <p className="text-slate-400 text-sm mb-4">
              Certified copy and signature from around €20–€45 · larger seals typically €50–€80 ·
              Ireland delivery from Ashbourne · same-day dispatch after wording is confirmed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Company Seal Stamps Ireland →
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
                q: 'Where can I buy a company seal stamp in Ireland?',
                a: 'PrintNPack engraves company seals, certified-copy stamps and signature stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the company seal stamps Ireland page. Practices in Meath and Dublin can collect. UK and EU postage is quoted when needed.',
              },
              {
                q: 'How much is a company seal or solicitor stamp in Ireland?',
                a: 'Signature and certified-copy stamps start around €20–€45. Larger company seals and heavy wooden mounts are typically €50–€80. A basic office self-inking stamp without a seal layout starts from around €15.',
              },
              {
                q: 'Do you make certified true copy stamps for solicitors and accountants?',
                a: 'Yes. “Certified true copy”, “copy” and similar wording are routine orders. You provide the exact sentence your firm uses. Self-inking mounts are the usual choice for a busy office.',
              },
              {
                q: 'Do I need a company seal stamp by law in Ireland?',
                a: 'Company stamps are standard practice on Irish invoices and delivery notes, but they are not a legal requirement. Your firm confirms which stamp a filing needs — PrintNPack engraves the wording you supply and does not advise on legal use.',
              },
              {
                q: 'How fast can a solicitor stamp be dispatched for a filing deadline?',
                a: 'Same-day dispatch from Ashbourne when the wording is approved and the mount is a standard self-inking or wooden handle. A complex seal with a crest needs a proof first, which can move dispatch to the next morning. Call +353 89 415 7369 if a document has to go out today.',
              },
              {
                q: 'Do you deliver company seal stamps to Dublin, Cork and Galway?',
                a: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the wording is confirmed, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
            {
              href: '/blog/clothing-name-stamps-ireland-school-uniform-buying-guide',
              src: '/images/rubber-stamps/RubberStamp_14.jpg',
              title: 'Clothing Name Stamps Ireland: School Uniform & Kit Labelling Buying Guide',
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
