import React from 'react';
import Layout from '../components/layout/Layout';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL } from '../lib/site';
import { buildCatalogOffer } from '../lib/schema';
import { HreflangLinks, LanguageBar, OgLocaleAlternates } from '../components/seo/LanguageAlternates';
import { MOST_ASKED_NAPKIN_FAQS } from '../data/napkin-faq';

const PAGE_URL = `${SITE_URL}/napkins-ireland`;
const HERO_IMAGE = '/images/napkins/cocktail-napkin-salty-cod-ireland.webp';

const napkinTypes = [
  { title: 'Personalised Napkins', desc: 'Custom printed napkins for restaurants, cafés and weddings. 10 × 10 cm cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm, from 25.', href: '/custom-printed-napkins', price: '0.24', priceLabel: 'From €0.24' },
  { title: 'Pocket Napkins', desc: 'Printed napkins folded for a fork and knife. Priced at the cocktail napkin total plus 10%. 500 are €286 ex VAT.', href: '/pocket-napkins-ireland', price: '0.29', priceLabel: '500 for €286' },
  { title: 'Cocktail Napkins', desc: 'White logo napkins for restaurants, bars and cafés. 10 × 10 cm closed, 20 × 40 cm open.', href: '/products/cocktail-napkins', priceLabel: '10 × 10 cm' },
  { title: 'Luxury Tissue Paper', desc: 'Plain acid-free colour tissue, 500 × 750 mm. 480 sheets per case, 15 colours.', href: '/luxury-tissue-paper-ireland', price: '29.99', priceLabel: '€29.99 + VAT per case' },
  { title: 'Plain Wholesale Napkins', desc: 'Bulk white napkins without printing, sold by the case.', href: '/plain-napkins-tableware-ireland', priceLabel: 'Priced by the case' },
];

const localPages = [
  { href: '/napkin-printing-ashbourne', title: 'Napkin Printing Ashbourne', desc: 'Local collection and weekly delivery — Ashbourne, Ratoath & north Dublin.' },
  { href: '/napkin-printing-dublin', title: 'Napkin Printing Dublin', desc: 'Branded restaurant and wedding napkins delivered across Dublin.' },
];

const guides = [
  { href: '/blog/same-day-napkin-printing-ireland', title: 'Same-Day Napkin Printing Ireland', desc: 'Custom napkins printed and delivered in Ireland within a day when you need them quickly.' },
  { href: '/blog/custom-napkin-printing-ireland-pages', title: 'Every Printed Napkin Page', desc: 'Cocktail, wedding, kraft, pocket and linen-feel, each with a quote builder.' },
  { href: '/blog/custom-printed-napkins', title: 'Custom Printed Napkins', desc: '10 × 10 cm cocktail, white wedding napkins and brown kraft, from 50.' },
  { href: '/napkin-faq-ireland', title: 'Napkin FAQ', desc: '25+ instant answers on pricing, sizes, materials & delivery.' },
  { href: '/blog/custom-napkins-uk-ireland-europe', title: 'Custom Napkins UK, Ireland & Europe', desc: 'Printed napkins for restaurants, weddings and hotels — Ireland, UK and EU delivery.' },
  { href: '/blog/personalised-napkins-ireland-guide', title: 'Personalised Napkins Guide', desc: 'Sizes, materials, wedding napkins & branding tips for Irish businesses.' },
  { href: '/wedding-kraft-napkins-ireland', title: 'Brown, Eco-Friendly and Recycled Wedding Napkins', desc: 'Unbleached kraft napkins with names, a date or a monogram. Delivered across Ireland.' },
];

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Napkins Ireland', item: PAGE_URL },
  ],
};

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Napkins Ireland',
  itemListElement: napkinTypes.filter((item) => item.price).map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: buildCatalogOffer(item.title, `${SITE_URL}${item.href}`, { price: item.price }).itemOffered,
  })),
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: MOST_ASKED_NAPKIN_FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function NapkinsIreland() {
  const title = 'Personalised Napkins Ireland | Custom Printed Napkins | Print n Pack';
  const description =
    'Personalised napkins and custom printed napkins for restaurants, cafés and weddings. Printed in Ashbourne and shipped across Ireland and Europe. From 25 napkins, from €0.24.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="cocktail napkins ireland, cocktail napkin printing ireland, printed cocktail napkins, wedding cocktail napkins, restaurant cocktail napkins, napkins ireland, printed napkins ireland, personalised napkins ireland, napkin printing ireland, wedding napkins ireland, custom napkins ireland" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href={PAGE_URL} />
        <link rel="alternate" hrefLang="en-gb" href={`${SITE_URL}/napkins-uk`} />
        <meta property="og:locale" content="en_IE" />
        <HreflangLinks cluster="napkins" />
        <OgLocaleAlternates cluster="napkins" currentOg="en_IE" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`${SITE_URL}${HERO_IMAGE}`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      </Head>

      <LanguageBar cluster="napkins" locale="en" />

      <nav className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-gray-700">Home</Link></li>
            <li>/</li>
            <li className="text-gray-800 font-medium">Napkins Ireland</li>
          </ol>
        </div>
      </nav>

      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-3">Custom napkin printing</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">Personalised Napkins Ireland</h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                <Link href="/custom-printed-napkins" className="font-semibold text-amber-700 hover:underline">Personalised napkins</Link> and custom printed napkins for restaurants, cafés, weddings and bars.
                We print them in Ashbourne and ship them across Ireland and Europe.
                Cocktail napkins, linen-feel napkins from 25, and plain wholesale napkins are all on this page.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/custom-printed-napkins" className="inline-flex items-center bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors">
                  Personalised napkins
                </Link>
                <Link href="/products/cocktail-napkins" className="inline-flex items-center bg-white text-gray-800 font-semibold px-6 py-3 rounded-xl border border-gray-300 hover:border-gray-400 transition-colors">
                  Cocktail napkins
                </Link>
                <Link href="/napkin-faq-ireland" className="inline-flex items-center bg-white text-gray-800 font-semibold px-6 py-3 rounded-xl border border-gray-300 hover:border-gray-400 transition-colors">
                  Napkin FAQ
                </Link>
                <Link href="/custom-printed-napkins-uk" className="inline-flex items-center bg-white text-gray-800 font-semibold px-6 py-3 rounded-xl border border-gray-300 hover:border-gray-400 transition-colors">
                  UK prices in GBP
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-amber-50">
              <Image
                src={HERO_IMAGE}
                alt="Printed cocktail napkin in Ireland for a fish and chips restaurant"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-3">Cocktail napkins</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Printed cocktail napkins for restaurants and bars</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mb-8">
            White cocktail napkins with your logo. Closed, 10 × 10 cm. Open, 20 × 40 cm.
            Order from 50 for a restaurant, bar or café. Wedding artwork can be added on the cocktail napkin printing page.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <Image src="/images/napkins/cocktail-napkin-salty-cod-ireland.webp" alt="Printed cocktail napkin in Ireland for a fish and chips restaurant" width={1024} height={936} className="w-full h-auto" />
            <Image src="/images/napkins/cocktail-napkin-tamarind-lane-ireland.webp" alt="Custom cocktail napkin printed with an Indian restaurant logo" width={1024} height={936} className="w-full h-auto" />
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products/cocktail-napkins" className="inline-flex items-center bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors">
              Cocktail napkin product
            </Link>
            <Link href="/cocktail-napkins-ireland" className="inline-flex items-center bg-white text-gray-800 font-semibold px-6 py-3 rounded-xl border border-gray-300 hover:border-gray-400 transition-colors">
              Cocktail napkin printing page
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Napkins and luxury tissue paper</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {napkinTypes.map((item) => (
              <Link key={item.title} href={item.href} className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-amber-300 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                <span className="text-amber-600 font-semibold text-sm">{item.priceLabel || `From €${item.price}`} — order now →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Local napkin printing</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {localPages.map((item) => (
              <Link key={item.href} href={item.href} className="group bg-slate-50 rounded-2xl border border-gray-200 p-6 hover:border-amber-300 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Guides &amp; resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {guides.map((item) => (
              <Link key={item.href} href={item.href} className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-amber-300 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Most asked questions</h2>
          <p className="text-gray-500 text-sm mb-8">Quick answers to the top napkin printing questions from Irish businesses.</p>
          <div className="space-y-4">
            {MOST_ASKED_NAPKIN_FAQS.map((faq) => (
              <details key={faq.q} className="group bg-slate-50 rounded-xl border border-gray-200 p-5 open:shadow-sm">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                  {faq.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-3 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center">
            <Link href="/napkin-faq-ireland" className="text-amber-600 hover:underline font-medium">View detailed FAQ — 25+ questions →</Link>
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-amber-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to order branded napkins?</h2>
          <p className="text-amber-100 mb-6">From €0.24. The price depends on the quantity and the design. From 25 napkins.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/custom-printed-napkins" className="inline-flex items-center bg-white text-amber-600 font-semibold px-6 py-3 rounded-xl hover:bg-amber-50 transition-colors">Custom printed napkins</Link>
            <a href="tel:+353894157369" className="inline-flex items-center bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl border border-amber-400 hover:bg-amber-400 transition-colors">Call +353 89 415 7369</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
