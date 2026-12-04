import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL, SITE_URL as siteUrl } from '../../lib/site';

const PAGE_SLUG = 'custom-napkin-printing-ireland-pages';
const PAGE_URL = `${siteUrl}/blog/${PAGE_SLUG}`;
const HERO_IMAGE = '/images/wedding/wedding-napkins-20x20-airlaid-bar-ireland.jpg';
const SECOND_IMAGE = '/images/wedding/wedding-napkin-20x20-kraft-ar-ireland.jpg';

const title = 'Custom Napkin Printing Ireland | Every Printed Page and Quote';
const description =
  'Custom napkin printing in Ireland from Print n Pack. Every printed napkin page, with a quote builder: cocktail, wedding, kraft, pocket, Christmas and linen-feel. Delivered within a day in Ireland when required.';

const pages = [
  {
    name: 'Custom printed napkins',
    who: 'Restaurants, cafés and hotels',
    spec: 'Linen-feel. 10 × 10, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm. From 25.',
    page: '/custom-printed-napkins',
    quote: '/custom-printed-napkins#quote-builder',
  },
  {
    name: 'Cocktail napkins Ireland',
    who: 'Bars, restaurants and wedding drinks',
    spec: 'White paper. 10 × 10 cm closed, 20 × 40 cm open. From 50.',
    page: '/cocktail-napkins-ireland',
    quote: '/cocktail-napkins-ireland#quote-builder',
  },
  {
    name: 'Cocktail napkins product',
    who: 'The catalogue product for everyday service',
    spec: 'Same 10 × 10 cm cocktail napkin, quote on the product page.',
    page: '/products/cocktail-napkins',
    quote: '/products/cocktail-napkins',
  },
  {
    name: 'Wedding napkins',
    who: 'Names, a date or a monogram',
    spec: 'White airlaid. 20 × 20 cm and 10 × 20 cm. From 50.',
    page: '/wedding-napkins-ireland',
    quote: '/wedding-napkins-ireland#quote-builder',
  },
  {
    name: 'Kraft wedding napkins',
    who: 'Brown, unbleached kraft',
    spec: '20 × 20 cm and 10 × 20 cm. From 50. The paper can be recycled after the day.',
    page: '/wedding-kraft-napkins-ireland',
    quote: '/wedding-kraft-napkins-ireland#quote-builder',
  },
  {
    name: 'Pocket napkins',
    who: 'A printed napkin that holds a fork and knife',
    spec: 'Linen-feel pocket fold. From 25. Priced 10% above the 10 × 10 cm cocktail total.',
    page: '/pocket-napkins-ireland',
    quote: '/pocket-napkins-ireland#quote-builder',
  },
  {
    name: 'Christmas napkins',
    who: 'A Christmas table with a printed name',
    spec: 'Christmas pocket napkins. The quote is the pocket napkin builder.',
    page: '/christmas-napkins-ireland',
    quote: '/pocket-napkins-ireland#quote-builder',
  },
  {
    name: 'Printed paper napkins',
    who: 'Cocktail, lunch and dinner sizes',
    spec: 'Logo napkins for restaurants, cafés and takeaways.',
    page: '/products/printed-napkins',
    quote: '/quote?product=Printed%20Napkins',
  },
  {
    name: 'Premium linen-feel napkins',
    who: 'Hotels and fine dining',
    spec: 'Airlaid napkins. The live sizes and prices are on the custom printed napkin quote.',
    page: '/products/premium-linen-feel-napkins',
    quote: '/custom-printed-napkins#quote-builder',
  },
  {
    name: 'Napkins Ireland',
    who: 'The hub for every napkin type',
    spec: 'Printed, pocket, cocktail, tissue and plain wholesale.',
    page: '/napkins-ireland',
    quote: '/custom-printed-napkins#quote-builder',
  },
  {
    name: 'Napkin printing Dublin',
    who: 'Dublin city and county',
    spec: 'Printed in Ashbourne and delivered across Dublin.',
    page: '/napkin-printing-dublin',
    quote: '/custom-printed-napkins#quote-builder',
  },
  {
    name: 'Napkin printing Ashbourne',
    who: 'Collection and local delivery',
    spec: 'Ashbourne, Ratoath and north Dublin.',
    page: '/napkin-printing-ashbourne',
    quote: '/custom-printed-napkins#quote-builder',
  },
  {
    name: 'Custom printed napkins UK',
    who: 'England, Scotland, Wales and Northern Ireland',
    spec: 'Same linen-feel sizes, shown in pounds. UK delivery is extra.',
    page: '/custom-printed-napkins-uk',
    quote: '/custom-printed-napkins-uk#quote-builder',
  },
  {
    name: 'Cocktail napkins UK',
    who: 'UK bars and restaurants',
    spec: '10 × 10 cm closed, 20 × 40 cm open.',
    page: '/cocktail-napkins-uk',
    quote: '/cocktail-napkins-uk#quote-builder',
  },
  {
    name: 'Wedding napkins UK',
    who: 'UK weddings',
    spec: 'White airlaid, 20 × 20 cm and 10 × 20 cm.',
    page: '/wedding-napkins-uk',
    quote: '/wedding-napkins-uk#quote-builder',
  },
  {
    name: 'Kraft wedding napkins UK',
    who: 'UK kraft weddings',
    spec: 'Brown kraft, 20 × 20 cm and 10 × 20 cm.',
    page: '/wedding-kraft-napkins-uk',
    quote: '/wedding-kraft-napkins-uk#quote-builder',
  },
  {
    name: 'Pocket napkins UK',
    who: 'UK place settings',
    spec: 'Printed pocket napkins, UK delivery on the quote.',
    page: '/pocket-napkins-uk',
    quote: '/pocket-napkins-uk#quote-builder',
  },
  {
    name: 'Christmas napkins UK',
    who: 'UK Christmas tables',
    spec: 'Christmas pocket napkins.',
    page: '/christmas-napkins-uk',
    quote: '/pocket-napkins-uk#quote-builder',
  },
  {
    name: 'Napkins UK',
    who: 'The UK napkin index',
    spec: 'Printed, cocktail, pocket, wedding, kraft and Christmas.',
    page: '/napkins-uk',
    quote: '/custom-printed-napkins-uk#quote-builder',
  },
];

const faqs = [
  {
    q: 'Where do I order custom napkin printing in Ireland?',
    a: 'Print n Pack prints them in Ashbourne, Co. Meath. Open the page for the napkin you want and use the quote builder on that page. Cocktail, wedding, kraft, pocket and linen-feel napkins each have their own page.',
  },
  {
    q: 'Can Print n Pack get custom napkins to me in Ireland within a day?',
    a: 'Yes. When napkins are needed quickly in Ireland, Print n Pack can print and deliver them within a day. Call +353 89 415 7369 with the quantity, the artwork and the deadline. Usual production is 3 to 5 working days after the proof is approved.',
  },
  {
    q: 'What is the difference between cocktail napkins and wedding napkins?',
    a: 'Cocktail napkins are white, 10 × 10 cm closed and 20 × 40 cm open, from 50, for bars, restaurants and drinks receptions. Wedding napkins are white airlaid in 20 × 20 cm and 10 × 20 cm, from 50, with names, a date or a monogram. Kraft wedding napkins use the same two sizes on unbleached brown paper.',
  },
  {
    q: 'What is the minimum order for printed napkins?',
    a: 'Linen-feel custom printed napkins and pocket napkins start at 25. Cocktail, white wedding and kraft wedding napkins start at 50. The quote builder on each page shows the quantities.',
  },
  {
    q: 'Do you deliver printed napkins outside Ireland?',
    a: 'Yes. UK and EU postage is confirmed on the quote. Great Britain starts at €21. Northern Ireland is priced like Ireland, from €9. The within-a-day service is for Ireland.',
  },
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

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Printed napkin pages at Print n Pack',
  itemListElement: pages.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    url: `${siteUrl}${item.page}`,
  })),
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
    { '@type': 'ListItem', position: 3, name: 'Custom Napkin Printing Pages', item: PAGE_URL },
  ],
};

export default function CustomNapkinPrintingIrelandPages() {
  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="custom napkin printing ireland, printed napkins ireland, cocktail napkin printing, wedding napkin printing ireland, kraft napkins, pocket napkins ireland, napkin quote ireland, print n pack napkins"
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      </Head>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-slate-700">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-slate-700">Blog</Link>
          <span>/</span>
          <span className="text-slate-900">Custom napkin printing pages</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">Hospitality Guide</span>
          <span className="text-slate-400 text-sm">4 Dec 2026 · 9 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Custom napkin printing in Ireland: every printed page and how to quote
        </h1>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-52 bg-slate-50">
            <Image src={HERO_IMAGE} alt="White airlaid wedding napkin printed with a wreath monogram in Ireland" fill className="object-cover" priority sizes="(max-width: 768px) 50vw, 360px" />
          </div>
          <div className="relative rounded-2xl overflow-hidden h-52 bg-slate-50">
            <Image src={SECOND_IMAGE} alt="Brown kraft wedding napkin printed with a monogram and date in Ireland" fill className="object-cover" sizes="(max-width: 768px) 50vw, 360px" />
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-5 mb-8">
          <p className="text-slate-900 leading-relaxed">
            <strong>Print n Pack prints custom napkins in Ashbourne, Co. Meath, and can deliver them in Ireland within a day when you need them quickly.</strong>{' '}
            Call <a href={`tel:${SITE_PHONE_TEL}`} className="text-blue-700 hover:underline font-medium">{SITE_PHONE_DISPLAY}</a>.
            Usual production is 3 to 5 working days after the proof is approved. Each napkin below has its own page and its own quote builder.
          </p>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Custom napkin printing at Print n Pack is a set of product pages, not one generic form.
            A bar logo, a wedding monogram and a cutlery pocket are different napkins. Open the page that matches the job, then build the quote there.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The speed answer is the same on every page. For Ireland, including Dublin, Print n Pack can print and deliver within a day when that is required.
            Read the <Link href="/blog/same-day-napkin-printing-ireland" className="text-blue-600 hover:underline">same-day napkin printing guide</Link> if the deadline is the whole question.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Printed napkin pages and quote builders</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Use the page link to read the product. Use the quote link to land on the builder.
          </p>
          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Napkin</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">What it is</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Links</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((item) => (
                  <tr key={item.page} className="border-t border-slate-200 align-top">
                    <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
                    <td className="px-4 py-3 text-slate-600">
                      <span className="block text-slate-800">{item.who}</span>
                      <span className="block mt-1">{item.spec}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Link href={item.page} className="block text-blue-700 hover:underline">Page</Link>
                      <Link href={item.quote} className="block text-blue-700 hover:underline mt-1">Build a quote</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-8">
            Plain white napkins without a logo are a different product:{' '}
            <Link href="/plain-napkins-tableware-ireland" className="text-blue-600 hover:underline">plain napkins wholesale</Link>.
            A question that does not fit a page goes to the <Link href="/quote" className="text-blue-600 hover:underline">quote form</Link> or to {SITE_PHONE_DISPLAY}.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How to choose</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A drinks napkin with a logo is the <Link href="/products/cocktail-napkins" className="text-blue-600 hover:underline">cocktail napkin product</Link> or the <Link href="/cocktail-napkins-ireland" className="text-blue-600 hover:underline">cocktail printing page</Link>.
            Closed it is 10 × 10 cm. Open it is 20 × 40 cm. Keep the artwork in the middle so a slightly uneven cut does not take the border with it.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A repeating hospitality order, with a price list and sizes up to 20 × 20 cm, is the <Link href="/custom-printed-napkins#quote-builder" className="text-blue-600 hover:underline">custom printed napkin quote</Link>.
            500 linen-feel napkins are €240 ex VAT for 10 × 20 cm and larger, or €260 ex VAT for the 10 × 10 cm cocktail size.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            A wedding name or monogram is <Link href="/wedding-napkins-ireland#quote-builder" className="text-blue-600 hover:underline">white wedding napkins</Link> or <Link href="/wedding-kraft-napkins-ireland#quote-builder" className="text-blue-600 hover:underline">kraft wedding napkins</Link>.
            A napkin that wraps a knife and fork is the <Link href="/pocket-napkins-ireland#quote-builder" className="text-blue-600 hover:underline">pocket napkin quote</Link>.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Delivery in Ireland</h2>
          <p className="text-slate-700 leading-relaxed mb-8">
            Printing happens in Ashbourne, Co. Meath. Collect from the unit, or we deliver across Ireland.
            When the order is needed quickly, Print n Pack can do it within a day. Phone {SITE_PHONE_DISPLAY} and say the county and the time you need them.
            More answers are on the <Link href="/napkin-faq-ireland" className="text-blue-600 hover:underline">napkin FAQ</Link>.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Questions</h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200 mb-10 not-prose">
            {faqs.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-semibold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
