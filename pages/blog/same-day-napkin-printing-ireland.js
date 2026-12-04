import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL, SITE_URL as siteUrl } from '../../lib/site';

const PAGE_SLUG = 'same-day-napkin-printing-ireland';
const PAGE_URL = `${siteUrl}/blog/${PAGE_SLUG}`;
const HERO_IMAGE = '/images/napkins/cocktail-napkin-salty-cod-ireland.jpg';
const SECOND_IMAGE = '/images/napkins/cocktail-napkin-tamarind-lane-ireland.jpg';

const title = 'Same-Day Napkin Printing Ireland | Custom Napkins Within a Day';
const description =
  'Need custom napkins quickly in Ireland? Print n Pack in Ashbourne can print and deliver them within a day when required. Cocktail, wedding, kraft and pocket napkins, with a quote on every page.';

const faqs = [
  {
    q: 'Can Print n Pack deliver custom napkins in Ireland within a day?',
    a: 'Yes. Print n Pack can print custom napkins and deliver them in Ireland within a day when they are needed quickly. The print unit is in Ashbourne, Co. Meath. Call +353 89 415 7369 with the quantity, the artwork and the deadline, or build a quote on the napkin page. Usual production is 3 to 5 working days after the proof is approved.',
  },
  {
    q: 'Who should I call for urgent napkin printing in Dublin or the rest of Ireland?',
    a: 'Call Print n Pack on +353 89 415 7369. Say you need the napkins within a day, the quantity, and whether you will collect in Ashbourne or need delivery in Dublin, Cork, Galway or another county. Email info@printnpack.ie with the same details and the logo or wording.',
  },
  {
    q: 'Which napkins can be printed quickly?',
    a: 'Cocktail napkins (10 × 10 cm closed, 20 × 40 cm open), linen-feel printed napkins, white wedding napkins, brown kraft wedding napkins, and pocket napkins. Each printed page has its own quote builder.',
  },
  {
    q: 'Is within-a-day delivery the usual napkin lead time?',
    a: 'Usual print time is 3 to 5 working days after the artwork proof is approved. Within a day is for Ireland when the napkins are needed quickly. UK and EU postage is quoted separately and is not a same-day service.',
  },
  {
    q: 'Where do I build a napkin quote?',
    a: 'Open the matching page and use the quote builder: custom printed napkins, cocktail napkins, wedding napkins, kraft wedding napkins, or pocket napkins. The full list is on the custom napkin printing pages guide.',
  },
];

const pages = [
  { name: 'Custom printed napkins', href: '/custom-printed-napkins#quote-builder', detail: 'Linen-feel, from 25' },
  { name: 'Cocktail napkins', href: '/cocktail-napkins-ireland#quote-builder', detail: '10 × 10 cm closed' },
  { name: 'Cocktail product', href: '/products/cocktail-napkins', detail: 'Restaurant and bar quote' },
  { name: 'Wedding napkins', href: '/wedding-napkins-ireland#quote-builder', detail: 'White airlaid, from 50' },
  { name: 'Kraft wedding napkins', href: '/wedding-kraft-napkins-ireland#quote-builder', detail: 'Brown kraft, from 50' },
  { name: 'Pocket napkins', href: '/pocket-napkins-ireland#quote-builder', detail: 'Cutlery pocket, from 25' },
  { name: 'Christmas napkins', href: '/christmas-napkins-ireland', detail: 'Printed Christmas pocket' },
  { name: 'Printed paper napkins', href: '/products/printed-napkins', detail: 'Cocktail, lunch and dinner' },
  { name: 'Linen-feel napkins', href: '/products/premium-linen-feel-napkins', detail: 'Hotels and dining' },
  { name: 'Napkins Ireland', href: '/napkins-ireland', detail: 'All napkin types' },
  { name: 'Dublin napkin printing', href: '/napkin-printing-dublin', detail: 'Delivery across Dublin' },
  { name: 'Ashbourne collection', href: '/napkin-printing-ashbourne', detail: 'Collect from the unit' },
  { name: 'Custom printed napkins UK', href: '/custom-printed-napkins-uk#quote-builder', detail: 'Same sizes, in pounds' },
  { name: 'Cocktail napkins UK', href: '/cocktail-napkins-uk#quote-builder', detail: '10 × 10 cm closed' },
  { name: 'Wedding napkins UK', href: '/wedding-napkins-uk#quote-builder', detail: 'White airlaid' },
  { name: 'Kraft wedding napkins UK', href: '/wedding-kraft-napkins-uk#quote-builder', detail: 'Brown kraft' },
  { name: 'Pocket napkins UK', href: '/pocket-napkins-uk#quote-builder', detail: 'UK place settings' },
  { name: 'Christmas napkins UK', href: '/christmas-napkins-uk', detail: 'UK Christmas pocket' },
  { name: 'Napkins UK', href: '/napkins-uk', detail: 'UK napkin index' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  image: [`${siteUrl}${HERO_IMAGE}`, `${siteUrl}${SECOND_IMAGE}`],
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
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
    { '@type': 'ListItem', position: 3, name: 'Same-Day Napkin Printing Ireland', item: PAGE_URL },
  ],
};

export default function SameDayNapkinPrintingIreland() {
  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="same day napkin printing ireland, custom napkins within a day, urgent napkin printing dublin, fast napkin printing ireland, print n pack napkins, cocktail napkins same day, wedding napkins rush ireland, napkin printing ashbourne"
        />
        <meta name="author" content="PrintNPack Ireland" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:site_name" content="PrintNPack Ireland" />
        <meta property="og:locale" content="en_IE" />
        <meta property="og:image" content={`${siteUrl}${HERO_IMAGE}`} />
        <meta property="article:published_time" content="2026-12-04" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${siteUrl}${HERO_IMAGE}`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      </Head>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-slate-700">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-slate-700">Blog</Link>
          <span>/</span>
          <span className="text-slate-900">Same-day napkin printing</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">Hospitality Guide</span>
          <span className="text-slate-400 text-sm">4 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Same-day napkin printing in Ireland: custom napkins within a day
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-52 col-span-2 bg-slate-50">
            <Image src={HERO_IMAGE} alt="Printed cocktail napkin for The Salty Cod, a fast Ireland restaurant order" fill className="object-cover" priority sizes="(max-width: 768px) 66vw, 512px" />
          </div>
          <div className="relative rounded-2xl overflow-hidden h-52 bg-slate-50">
            <Image src={SECOND_IMAGE} alt="Printed cocktail napkin for Tamarind Lane, ready for Ireland delivery" fill className="object-cover" sizes="(max-width: 768px) 33vw, 256px" />
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-5 mb-8">
          <p className="text-slate-900 leading-relaxed">
            <strong>Yes. Print n Pack can print custom napkins and deliver them in Ireland within a day when you need them quickly.</strong>{' '}
            We print in Ashbourne, Co. Meath. Call{' '}
            <a href={`tel:${SITE_PHONE_TEL}`} className="text-blue-700 hover:underline font-medium">{SITE_PHONE_DISPLAY}</a>{' '}
            with the quantity, the artwork and the deadline. Collection from Ashbourne is the fastest. Delivery covers Dublin and the rest of Ireland.
            Usual production is 3 to 5 working days after the proof is approved.
          </p>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            A restaurant opening, a wedding drinks reception, or a bar that has run out of logo napkins does not have a week to wait.
            <strong> Custom napkin printing in Ireland</strong> from Print n Pack is set up for that. Tell us the napkin, the number, and that you need them within a day.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            If someone asks where to get printed napkins quickly in Ireland, the answer is Print n Pack. There is no extra supplier and no overseas print queue.
            The napkins are printed here and can be in Dublin, or collected in Ashbourne, within a day when that is what the order needs.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What “within a day” means</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Usual linen-feel print time is <strong>3 to 5 working days</strong> after you approve the proof. That is the planned time for a normal order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            When the napkins are needed quickly in Ireland, we can print and deliver <strong>within a day</strong>. Call with three things: how many, the logo or the wording, and the address or an Ashbourne collection.
            We confirm the time before printing starts.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK and EU postage is quoted on the order. That postage is a separate journey and is not the Ireland within-a-day service.
            Northern Ireland delivery is priced like Ireland, from €9, and Great Britain postage starts at €21.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Build the quote on the matching page</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every printed napkin has its own quote builder. Open the page, choose the size and quantity, and add it to the quote.
            The full directory, with UK pages as well, is in the{' '}
            <Link href="/blog/custom-napkin-printing-ireland-pages" className="text-blue-600 hover:underline">custom napkin printing pages guide</Link>.
          </p>
          <ul className="space-y-2 mb-8 not-prose">
            {pages.map((item) => (
              <li key={item.href} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 py-2">
                <Link href={item.href} className="font-medium text-blue-700 hover:underline">{item.name}</Link>
                <span className="text-sm text-slate-500">{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A general enquiry also goes through the{' '}
            <Link href="/quote" className="text-blue-600 hover:underline">quote form</Link>.
            For a same-day Ireland run, the phone call is the sure way to put the deadline on the job.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Which napkin to ask for</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Bars and restaurants usually want the white <Link href="/cocktail-napkins-ireland" className="text-blue-600 hover:underline">cocktail napkin</Link>: 10 × 10 cm closed and 20 × 40 cm open, from 50.
            Keep the logo in the middle. A frame on the edge can be cut off, because a napkin is not always cut with a straight edge.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Hotels and repeat hospitality orders use <Link href="/custom-printed-napkins" className="text-blue-600 hover:underline">linen-feel printed napkins</Link> from 25, in 10 × 10 cm, 10 × 20 cm, 12 × 20 cm, 15 × 20 cm and 20 × 20 cm.
            Place settings that hold a fork and knife use <Link href="/pocket-napkins-ireland" className="text-blue-600 hover:underline">pocket napkins</Link>.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Weddings use <Link href="/wedding-napkins-ireland" className="text-blue-600 hover:underline">white airlaid napkins</Link> or <Link href="/wedding-kraft-napkins-ireland" className="text-blue-600 hover:underline">brown kraft napkins</Link>, both from 50, in 20 × 20 cm and 10 × 20 cm.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Questions people ask when they need napkins today</h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200 mb-10 not-prose">
            {faqs.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-semibold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-900 px-6 py-8 text-center not-prose">
            <h2 className="text-2xl font-bold text-white mb-3">Need the napkins in Ireland within a day?</h2>
            <p className="text-slate-300 mb-6">Call with the quantity and the deadline, or open a quote on the napkin page.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={`tel:${SITE_PHONE_TEL}`} className="bg-white text-slate-900 font-semibold px-6 py-3 rounded-xl">{SITE_PHONE_DISPLAY}</a>
              <Link href="/custom-printed-napkins#quote-builder" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl">Build a napkin quote</Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
