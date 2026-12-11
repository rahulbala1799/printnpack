import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide`;
const HUB_HREF = '/rocker-stamps-ireland';
const STAMPS_HUB = '/rubber-stamps-ireland';
const LOYALTY_HREF = '/loyalty-card-stamps-ireland';
const FLAT_HANDLE_HREF = '/flat-handle-paper-bags';
const SOS_HREF = '/sos-grab-bags';

const HERO_IMAGE = '/images/rubber-stamps/RubberStamp_10.jpg';
const STAMP_DETAIL = '/images/rubber-stamps/RubberStamp_11.jpg';
const STAMP_MOUNT = '/images/rubber-stamps/RubberStamp_12.jpg';
const STAMP_ALT = '/images/rubber-stamps/Rubberstam_6.jpg';
const FLAT_HANDLE_IMAGE = '/images/products/flat-handle-bags/1.png';
const SOS_IMAGE = '/images/products/sos-bags/1.png';
const KRAFT_IMAGE = '/images/plain-packaging/199962.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide',
  description:
    'How to buy a custom rocker stamp in Ireland — €50–€80 for branding plain kraft bags and boxes, vs printed flat-handle bags from 25, vs self-inking loyalty stamps from €15, with nationwide delivery from Ashbourne for cafés and boutiques.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy a rocker stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack engraves custom rocker stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the rocker stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a custom rocker stamp cost in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most custom rocker stamps are €50–€80 depending on width and logo detail. That is a different product from a small self-inking office or loyalty stamp, which starts around €15.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy a rocker stamp or printed paper bags?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose a rocker stamp when you want to brand plain kraft bags, SOS bags or box lids week by week with one-colour ink. Choose custom printed flat handle bags when you need full-colour logo print on every bag from 25 units — those start at €0.80 single-sided or €1.00 double-sided at 25 bags.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will a rocker stamp work on plain kraft bags?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Black ink on brown or white kraft is the usual combination. Tell us the bag width so the rocker clears the gusset in one motion. Very glossy or heavily coated board can resist ink — send a sample bag if the surface is unusual.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a rocker stamp the same as a loyalty card stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A loyalty card stamp is a tiny 10–12mm self-inking till stamp from around €15 for paper reward cards. A rocker stamp is a wide curved wooden block for bags, boxes and tissue — typically €50–€80.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver rocker stamps to Dublin, Cork and Galway?',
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
      name: 'Rocker Stamps Ireland Bags vs Printed Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Cafés & coffee trucks',
    use: 'One-colour logo on kraft takeaway bags and pastry boxes',
  },
  {
    buyer: 'Bakeries & delis',
    use: 'Brand plain SOS bags and cardboard box lids at the counter',
  },
  {
    buyer: 'Boutiques & gift shops',
    use: 'Stamp tissue, bands and small kraft carriers without a print run',
  },
  {
    buyer: 'Food trucks & markets',
    use: 'Brand only the bags used each week — no leftover printed stock',
  },
];

const compareRows = [
  {
    option: 'Rocker stamp',
    best: 'Brand plain kraft bags and boxes as you go',
    note: 'Typically €50–€80; one-colour ink; separate pad',
  },
  {
    option: 'Printed flat handle bags',
    best: 'Full-colour logo on every carrier bag',
    note: 'From 25 bags; €0.80 single-sided / €1.00 double-sided at 25',
  },
  {
    option: 'Plain SOS / kraft bags only',
    best: 'Cheapest bulk bag stock with no branding',
    note: 'Case packs online; add a rocker later if you need a mark',
  },
  {
    option: 'Loyalty / office self-inking',
    best: 'Till cards, invoices and paperwork',
    note: 'From around €15; wrong tool for a bag face',
  },
];

export default function RockerStampsIrelandBagsVsPrintedBuyingGuide() {
  const title =
    'Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide';
  const description =
    'Buy a custom rocker stamp in Ireland with confidence — typically €50–€80 to brand plain kraft bags and boxes, vs printed flat-handle bags from 25, vs self-inking loyalty stamps from €15, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="rocker stamps ireland, packaging stamp ireland, paper bag stamp dublin, brand kraft bags cork, custom rocker stamp galway, cafe packaging stamp ashbourne, rocker stamp vs printed bags, boutique bag stamp ireland, rubber rocker stamp ireland, plain bag branding ireland"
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
          content="Rocker stamps Ireland — custom packaging stamp for branding kraft bags in Dublin cafés"
        />
        <meta property="article:published_time" content="2026-12-11" />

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
          <span className="text-slate-900">Rocker Stamps Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">11 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Rocker Stamps Ireland: Brand Plain Bags vs Printed Packaging Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Rocker stamps Ireland — custom rubber packaging stamp for Dublin café kraft bags"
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
                alt="Custom rocker stamp Ireland — engraved die detail for Cork boutique packaging"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={FLAT_HANDLE_IMAGE}
                alt="Printed flat handle bags Ireland — full-colour alternative often compared with a rocker stamp"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A rocker stamp is a wide curved wooden block. You ink it, rock once across a plain kraft
            bag or box lid, and the logo lands in a single pass. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              rocker stamps in Ireland
            </Link>
            : when the stamp beats a short printed-bag run, how it differs from a tiny till stamp,
            what artwork survives kraft, and how delivery from Ashbourne covers Dublin, Cork, Galway
            and every county.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack engraves the rubber die in Ashbourne. Most custom rocker stamps are{' '}
            <strong>€50–€80</strong> depending on width and logo detail. Self-inking office and{' '}
            <Link href={LOYALTY_HREF} className="text-blue-600 hover:underline">
              loyalty card stamps
            </Link>{' '}
            start around €15 — useful for paperwork and reward cards, not for a bag face. For a wider
            stamp overview see the{' '}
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
            Who buys rocker stamps in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most orders come from independents who already buy plain bags and want a mark without
            committing to a full-colour print run. Dublin cafés and coffee trucks brand takeaway
            kraft; Cork bakeries stamp box lids; Galway boutiques mark tissue and carriers at the
            till.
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
            Rocker stamp vs printed bags — which to buy?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Both put a brand on packaging. The economics and the look are different.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">A rocker stamp makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You already stock plain kraft or SOS bags
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>One-colour branding is enough
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Volume changes week to week
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The same die must mark bags, lids and tissue
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">Printed bags make sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need full-colour CMYK on every bag
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You can order from 25 flat handle bags
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>The bag itself is the advert leaving the shop
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>Staff should not ink and rock each pack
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
            Custom{' '}
            <Link href={FLAT_HANDLE_HREF} className="text-blue-600 hover:underline">
              flat handle paper bags
            </Link>{' '}
            start from 25 bags at <strong>€0.80 single-sided or €1.00 double-sided at 25</strong>.
            Plain{' '}
            <Link href={SOS_HREF} className="text-blue-600 hover:underline">
              SOS grab bags
            </Link>{' '}
            stay cheapest by the case when you only need unbranded kraft. Cost detail sits in the{' '}
            <Link
              href="/blog/printed-paper-bag-cost-ireland"
              className="text-blue-600 hover:underline"
            >
              printed paper bag cost guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/flat-handle-paper-bags-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              flat handle bags buying guide
            </Link>
            .
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={SOS_IMAGE}
              alt="SOS grab bags Ireland — plain kraft takeaway bags often branded with a rocker stamp in Dublin"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Price, mount and ink — what you actually get
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Expect <strong>€50–€80</strong> for most custom rocker stamps. Width and how detailed the
            logo is set the price. The mount is a wide curved wooden block with a separate ink pad —
            black is standard on brown kraft. It is not a self-inking desk stamp.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            The impression is <strong>one colour</strong>. Fine gradients, tiny type and photo detail
            do not survive a rock across kraft. We proof a bold logo and a short line of text — the
            name, or “packed by” — and drop anything that will blur. Tell us the bag width so the
            rocker is long enough to clear the gusset in one motion.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Pair the stamp with stock you already buy from PrintNPack: plain paper bags,{' '}
            <Link
              href="/blog/sos-grab-bags-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              SOS grab bags
            </Link>
            ,{' '}
            <Link
              href="/blog/flat-kraft-food-bags-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              flat kraft food bags
            </Link>
            , or plain burger boxes. Very glossy or heavily coated board can resist ink — send a
            sample bag if the surface looks unusual.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_MOUNT}
                alt="Rocker stamp mount Ireland — wide curved wooden packaging stamp for Galway bakeries"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={KRAFT_IMAGE}
                alt="Flat kraft food bags Ireland — brown kraft bags ready for café rocker branding nationwide"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Rocker vs loyalty vs company self-inking stamps
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Irish hospitality often needs more than one stamp. Keep the jobs separate:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              <strong>Rocker stamp (€50–€80)</strong> — bags, box lids, tissue and bands
            </li>
            <li>
              <strong>Loyalty card stamp (from around €15)</strong> — 10–12mm self-inking mark for
              paper reward cards at the till
            </li>
            <li>
              <strong>Company / invoice self-inking (from around €15)</strong> — letterheads,
              dockets and “Paid / Received” marks — covered in the business stamps guide
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A loyalty die will not cover a kraft bag face. A rocker will not fit a tiny loyalty box.
            Order the tool that matches the surface.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Artwork that survives a rock across kraft
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Send a vector logo or a sharp PNG with a clear silhouette. Solid fills print cleaner than
            thin outlined type. If your mark has a long trading name, keep a short version for the
            stamp — the full address belongs on a company self-inking stamp, not on a bag rocker. We
            will flag anything that will smear on kraft before the die is engraved.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Black ink on brown kraft is the everyday café look. White kraft and some cardboard lids
            take the same pad. If you also need{' '}
            <Link
              href="/blog/paper-bags-with-logo-ireland"
              className="text-blue-600 hover:underline"
            >
              paper bags with a full-colour logo
            </Link>{' '}
            for retail carriers, that is a separate print job — the rocker does not replace CMYK bag
            printing, it fills the gap when plain case stock is already on the shelf.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-48 mb-8 not-prose">
            <Image
              src={STAMP_ALT}
              alt="Rubber stamps Ireland — custom packaging and office stamps engraved in Ashbourne for nationwide cafés"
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
            How to order a rocker stamp in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the rocker stamps Ireland page and confirm a packaging rocker, not a till stamp</li>
            <li>Send a bold one-colour logo plus any short line of text</li>
            <li>Tell us the bag or box width so the rocker clears the gusset</li>
            <li>Approve the proof — artwork that will blur on kraft gets simplified</li>
            <li>Confirm Ireland delivery or Ashbourne collection after engraving</li>
            <li>Keep plain bag stock on hand — stamp only what you pack this week</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to brand plain bags with a rocker stamp?</p>
            <p className="text-slate-400 text-sm mb-4">
              Typically €50–€80 · one-colour kraft branding · Ireland delivery from Ashbourne ·
              same-day dispatch after proof.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Rocker Stamps Ireland →
              </Link>
              <Link
                href={FLAT_HANDLE_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Printed Flat Handle Bags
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
                q: 'Where can I buy a rocker stamp in Ireland?',
                a: 'PrintNPack engraves custom rocker stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the rocker stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
              },
              {
                q: 'How much does a custom rocker stamp cost in Ireland?',
                a: 'Most custom rocker stamps are €50–€80 depending on width and logo detail. That is a different product from a small self-inking office or loyalty stamp, which starts around €15.',
              },
              {
                q: 'Should I buy a rocker stamp or printed paper bags?',
                a: 'Choose a rocker stamp when you want to brand plain kraft bags, SOS bags or box lids week by week with one-colour ink. Choose custom printed flat handle bags when you need full-colour logo print on every bag from 25 units — those start at €0.80 single-sided or €1.00 double-sided at 25 bags.',
              },
              {
                q: 'Will a rocker stamp work on plain kraft bags?',
                a: 'Yes. Black ink on brown or white kraft is the usual combination. Tell us the bag width so the rocker clears the gusset in one motion. Very glossy or heavily coated board can resist ink — send a sample bag if the surface is unusual.',
              },
              {
                q: 'Is a rocker stamp the same as a loyalty card stamp?',
                a: 'No. A loyalty card stamp is a tiny 10–12mm self-inking till stamp from around €15 for paper reward cards. A rocker stamp is a wide curved wooden block for bags, boxes and tissue — typically €50–€80.',
              },
              {
                q: 'Do you deliver rocker stamps to Dublin, Cork and Galway?',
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
              href: '/blog/business-stamps-ireland-guide',
              src: STAMP_ALT,
              title: 'Business Stamps Ireland | Custom Rubber & Company Stamps from €15',
            },
            {
              href: '/blog/flat-handle-paper-bags-ireland-sizes-buying-guide',
              src: FLAT_HANDLE_IMAGE,
              title: 'Flat Handle Paper Bags Ireland: Sizes, MOQ & Café Buying Guide',
            },
            {
              href: '/blog/sos-grab-bags-ireland-sizes-buying-guide',
              src: SOS_IMAGE,
              title: 'SOS Grab Bags Ireland: Sizes, Plain vs Printed Buying Guide',
            },
            {
              href: '/blog/printed-paper-bag-cost-ireland',
              src: KRAFT_IMAGE,
              title: 'How Much Do Printed Paper Bags Cost in Ireland?',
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
