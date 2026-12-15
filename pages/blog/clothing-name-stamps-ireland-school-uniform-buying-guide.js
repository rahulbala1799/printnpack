import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/clothing-name-stamps-ireland-school-uniform-buying-guide`;
const HUB_HREF = '/clothing-name-stamps-ireland';
const STAMPS_HUB = '/rubber-stamps-ireland';
const LOYALTY_HREF = '/loyalty-card-stamps-ireland';
const SPORTSWEAR_HREF = '/clothing/custom-sportswear-ireland';
const SPORTSWEAR_IMAGE =
  '/images/apparel/custom-printed-sportswear-ireland-dublin-running-club.jpg';

const HERO_IMAGE = '/images/rubber-stamps/RubberStamp_14.jpg';
const STAMP_DETAIL = '/images/rubber-stamps/RubberStamp_15.jpg';
const STAMP_MOUNT = '/images/rubber-stamps/RubberStamp_12.jpg';
const STAMP_ALT = '/images/rubber-stamps/Rubberstam_7.jpg';
const FLAG_IMAGE =
  '/images/products/custom-printed-flags/custom-printed-flags-ireland-gaa-club.jpg';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Clothing Name Stamps Ireland: School Uniform & Kit Labelling Buying Guide',
  description:
    'How to buy a clothing name stamp in Ireland — school uniform labels, PE kit and lunch bags from around €15–€25, July–August back-to-school rush, vs loyalty and company stamps, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy a clothing name stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack engraves clothing name stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the clothing name stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much is a school uniform name stamp in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most clothing name stamps are around €15–€25. The price depends on mount size and whether you need a second stamp for another child. Two children usually means two stamps, or one stamp with both names if they still fit the label.',
      },
    },
    {
      '@type': 'Question',
      name: 'When should I order a school uniform name stamp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'July and August are the busy months in Ireland before term starts. Ordering in June avoids the queue. Same-day dispatch is still available closer to term if the name spelling is confirmed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will a clothing name stamp print directly onto a jumper?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use it on sew-in labels, stick-on name labels, tags and the inside of a bag. It is a rubber die in a self-inking mount, not an iron-on transfer. If you need ink meant for fabric itself, say so when you order and we will confirm what we can supply with the mount.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do schools and teachers order name stamps too?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. School offices order clothing name stamps for families plus teacher marking stamps, library stamps and reward stamps for the same term-start deadline. Those can ship together if you send both lists in one order.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver clothing name stamps to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the name is confirmed, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
      name: 'Clothing Name Stamps Ireland School Uniform Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const buyerRows = [
  {
    buyer: 'Parents & guardians',
    use: 'First name and surname on jumper labels, PE bags and lunch bags',
  },
  {
    buyer: 'Families with two+ children',
    use: 'Two stamps, or one die with both names if the label still fits',
  },
  {
    buyer: 'Primary school offices',
    use: 'Batch name stamps for families plus library and reward stamps',
  },
  {
    buyer: 'Teachers & SNA rooms',
    use: 'Marking and reward stamps ordered with the uniform name list',
  },
];

const compareRows = [
  {
    option: 'Clothing name stamp',
    best: 'Uniform labels, bag tags and PE kit',
    note: 'Around €15–€25; short name (optional phone)',
  },
  {
    option: 'Loyalty card stamp',
    best: 'Café “buy nine, get one” paper cards',
    note: 'From around €15; 10–12mm icon, not a child’s name',
  },
  {
    option: 'Company / invoice self-inking',
    best: 'Letterheads, dockets and Paid / Received marks',
    note: 'From around €15; address text, wrong tool for labels',
  },
  {
    option: 'Iron-on name labels',
    best: 'Heat-bonded fabric transfers',
    note: 'Different product — we make a rubber stamp, not a transfer',
  },
];

const layoutRows = [
  {
    layout: 'One line',
    example: 'Aoife Murphy',
    note: 'Best fit for a woven jumper label',
  },
  {
    layout: 'Two lines',
    example: 'Name + Rang 2 or a mobile number',
    note: 'Useful when bags and coats get mixed at after-school',
  },
  {
    layout: 'Two children',
    example: 'Separate stamp per child',
    note: 'Or one stamp with both names if they still fit',
  },
];

export default function ClothingNameStampsIrelandSchoolUniformBuyingGuide() {
  const title =
    'Clothing Name Stamps Ireland: School Uniform & Kit Labelling Buying Guide';
  const description =
    'Buy a clothing name stamp in Ireland with confidence — school uniform labels, PE kit and lunch bags from around €15–€25, July–August back-to-school rush vs loyalty stamps, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="clothing name stamps ireland, school uniform stamp ireland, name stamp for clothes dublin, kids name stamp cork, clothing name stamp galway, back to school name stamp ireland, self-inking uniform stamp ashbourne, pe kit name stamp ireland, school bag name stamp, rubber name stamp ireland"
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
          content="Clothing name stamps Ireland — school uniform name stamp for Dublin back-to-school labels"
        />
        <meta property="article:published_time" content="2026-12-15" />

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
          <span className="text-slate-900">Clothing Name Stamps Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Buying Guide
          </span>
          <span className="text-slate-400 text-sm">15 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Clothing Name Stamps Ireland: School Uniform & Kit Labelling Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2">
            <Image
              src={HERO_IMAGE}
              alt="Clothing name stamps Ireland — custom school uniform name stamp for Dublin parents"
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
                alt="School name stamp Ireland — engraved die detail for Cork uniform labels"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1">
              <Image
                src={STAMP_MOUNT}
                alt="Self-inking name stamp Ireland — compact mount for Galway PE kit labels"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A clothing name stamp is a small self-inking stamp with a child’s name — used to mark
            school uniform labels, lunch bags and PE kit before Irish term starts. Parents search for
            them hardest in late July and August. This guide explains how to buy{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              clothing name stamps in Ireland
            </Link>
            : what wording fits a woven label, how the July–August rush works, how a name stamp
            differs from a café loyalty die, and how delivery from Ashbourne covers Dublin, Cork,
            Galway and every county.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            PrintNPack engraves the rubber die in Ashbourne. A name stamp starts around{' '}
            <strong>€15–€25</strong>. Two children usually means two stamps, or one stamp with both
            names if they still fit the label. That is a different product from a{' '}
            <Link href={LOYALTY_HREF} className="text-blue-600 hover:underline">
              loyalty card stamp
            </Link>{' '}
            (from around €15 for a 10–12mm till icon) — covered in the{' '}
            <Link
              href="/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide"
              className="text-blue-600 hover:underline"
            >
              loyalty card stamps buying guide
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
            Who buys clothing name stamps in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Most orders come from parents labelling jumpers before September. Dublin primary schools
            also batch family name stamps with library and reward stamps; Cork secondary offices
            reorder when PE bags pile up unnamed; Galway after-school rooms want a short name that
            still reads on a coat tag.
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
            July–August rush — order before term starts
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Demand for clothing name stamps in Ireland jumps before the new school year. Ordering in
            June avoids the queue. Same-day dispatch is still available closer to term when the name
            spelling is confirmed — useful when a jumper arrives late or a second child needs a
            matching stamp overnight.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The useful stamp is short: first name and surname, optionally a mobile number. Long
            addresses do not fit a uniform label. Keep class names short too — “Rang 2” reads; a
            full school address does not.
          </p>

          <div className="relative rounded-2xl overflow-hidden h-56 mb-8 not-prose">
            <Image
              src={FLAG_IMAGE}
              alt="Irish school and club kit Ireland — name stamps sit beside uniforms and PE bags nationwide"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Wording that fits a woven label
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            This is a rubber name stamp for labels, tags and bags — not an iron-on transfer. Use it
            on sew-in labels, stick-on name labels and the inside of a bag. If you need ink that is
            meant for fabric itself, say so when you order and we will confirm what we can supply
            with the mount.
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-900">Layout</th>
                  <th className="py-3 pr-4 font-semibold text-slate-900">Example</th>
                  <th className="py-3 font-semibold text-slate-900">Why it works</th>
                </tr>
              </thead>
              <tbody>
                {layoutRows.map((row) => (
                  <tr key={row.layout} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium text-slate-800 whitespace-nowrap">
                      {row.layout}
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{row.example}</td>
                    <td className="py-3 text-slate-700">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Name stamp vs loyalty vs company self-inking
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Irish households and schools often need more than one stamp type. Keep the jobs separate
            so the wrong die does not land on a jumper label or a café reward card.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6 not-prose">
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
              <p className="font-bold text-slate-900 mb-3">A clothing name stamp makes sense when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need a child’s name on uniform labels
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>PE bags and lunch bags need a short mark
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want a self-inking mount, not a pad hunt
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>July–August back-to-school timing matters
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="font-bold text-slate-900 mb-3">Choose something else when:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need a café loyalty icon — use a till
                  stamp
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need company address or invoice text
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You want a heat-bonded iron-on transfer
                </li>
                <li className="flex gap-2">
                  <span className="text-slate-400">→</span>You need to brand kraft bags — use a rocker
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
            A loyalty die will not mark a jumper label. A company address stamp will not fit a woven
            name tag. Order the tool that matches the surface. If the school also needs printed PE
            tops for a team or sports day, that is a separate product — see{' '}
            <Link href={SPORTSWEAR_HREF} className="text-blue-600 hover:underline">
              custom sportswear Ireland
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/custom-sportswear-ireland-sizes-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              sportswear sizes and MOQ guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Price, mount and ink — what you actually get
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Expect around <strong>€15–€25</strong> for a clothing name stamp. The mount is
            self-inking and sized for a label or bag tag, so you are not hunting for a separate pad.
            Black ink is the usual choice for cream and white labels; tell us if you need another
            colour when you order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            We make the stamp — you stamp the labels at home or in the school office. Double-check
            spelling before we engrave. Irish names with fadas are fine; send the exact characters
            you want on the die so the proof matches the register.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_ALT}
                alt="Rubber stamps Ireland — school and office stamps engraved in Ashbourne Co Meath"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={STAMP_DETAIL}
                alt="Name stamp die Ireland — short text layout for Dublin school bag tags"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Schools, teachers and reward stamps
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            School offices also order marking stamps, library stamps and reward stamps for the same
            term-start deadline. Those can ship with the family name stamps if you send both lists
            together — one courier, one proof cycle, one Ashbourne dispatch.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Teacher reward stamps follow the same self-inking format as café loyalty icons: short,
            bold artwork. Keep the uniform name stamp for names and the reward stamp for stars or
            “well done” marks so staff do not mix them up in September.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Ireland delivery from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Dies are laser-engraved in <strong>Ashbourne, Co. Meath</strong>. Same-day dispatch is
            available once the name is confirmed, with next-day courier across Ireland. We deliver to{' '}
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
            . Packaging stamp options for bags are covered in the{' '}
            <Link
              href="/blog/rocker-stamps-ireland-bags-vs-printed-buying-guide"
              className="text-blue-600 hover:underline"
            >
              rocker stamps buying guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order a clothing name stamp in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Open the clothing name stamps Ireland page and confirm a self-inking name stamp</li>
            <li>Send the exact name spelling (including fadas) and optional class or phone line</li>
            <li>Tell us if you need a second stamp for another child</li>
            <li>Approve the proof — long addresses get shortened to fit a label</li>
            <li>Confirm Ireland delivery or Ashbourne collection after engraving</li>
            <li>Stamp sew-in or stick-on labels, bag tags and PE kit before term starts</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready for a school uniform name stamp?</p>
            <p className="text-slate-400 text-sm mb-4">
              From around €15–€25 · self-inking · Ireland delivery from Ashbourne · same-day
              dispatch after the name is confirmed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Clothing Name Stamps Ireland →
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
                q: 'Where can I buy a clothing name stamp in Ireland?',
                a: 'PrintNPack engraves clothing name stamps in Ashbourne, Co. Meath and delivers across Ireland — Dublin, Cork, Galway and every county. Order from the clothing name stamps Ireland page. Local buyers can collect. UK and EU postage is quoted when needed.',
              },
              {
                q: 'How much is a school uniform name stamp in Ireland?',
                a: 'Most clothing name stamps are around €15–€25. The price depends on mount size and whether you need a second stamp for another child. Two children usually means two stamps, or one stamp with both names if they still fit the label.',
              },
              {
                q: 'When should I order a school uniform name stamp?',
                a: 'July and August are the busy months in Ireland before term starts. Ordering in June avoids the queue. Same-day dispatch is still available closer to term if the name spelling is confirmed.',
              },
              {
                q: 'Will a clothing name stamp print directly onto a jumper?',
                a: 'Use it on sew-in labels, stick-on name labels, tags and the inside of a bag. It is a rubber die in a self-inking mount, not an iron-on transfer. If you need ink meant for fabric itself, say so when you order and we will confirm what we can supply with the mount.',
              },
              {
                q: 'Do schools and teachers order name stamps too?',
                a: 'Yes. School offices order clothing name stamps for families plus teacher marking stamps, library stamps and reward stamps for the same term-start deadline. Those can ship together if you send both lists in one order.',
              },
              {
                q: 'Do you deliver clothing name stamps to Dublin, Cork and Galway?',
                a: 'Yes. Stamps are engraved in Ashbourne, Co. Meath. Same-day dispatch is available once the name is confirmed, with next-day courier across Ireland. You can also collect locally. UK and EU postage is confirmed in the quote when needed.',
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
              href: '/blog/loyalty-card-stamps-ireland-10-12mm-buying-guide',
              src: '/images/rubber-stamps/RubberStamp_13.jpg',
              title: 'Loyalty Card Stamps Ireland: 10–12mm Café Till Buying Guide',
            },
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
              href: '/blog/custom-sportswear-ireland-sizes-moq-buying-guide',
              src: SPORTSWEAR_IMAGE,
              title: 'Custom Sportswear Ireland: Sizes, MOQ & Buying Guide',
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
