import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/layout/Layout';
import GenericQuoteModule from '../components/quote/modules/GenericQuoteModule';
import RelatedSeoLinks from '../components/seo/RelatedSeoLinks';
import { getQuoteCatalogItem } from '../data/quote-modules';
import {
  BALLOON_ALIASES,
  BALLOON_COLOURS,
  BALLOON_EXTRAS,
  BALLOON_FAQS,
  BALLOON_ID,
  BALLOON_IMAGES,
  BALLOON_PATH,
  BALLOON_PRINT,
  BALLOON_SIZES,
} from '../data/printed-balloons';
import { useQuoteCart } from '../lib/quote-cart-context';
import { SITE_URL } from '../lib/site';

const PAGE_URL = `${SITE_URL}${BALLOON_PATH}`;
const title = 'Printed Balloons Ireland | Logo Latex Balloons | PrintNPack';
const description = 'Custom printed latex balloons in Ireland. 33 cm, 60 cm and 90 cm rounds, plus a 44 cm heart, on 1 mm biodegradable latex. One colour, one side or both. No price on this page.';

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: BALLOON_FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
    { '@type': 'ListItem', position: 3, name: 'Printed balloons', item: PAGE_URL },
  ],
};

const productLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Printed balloons',
  description,
  url: PAGE_URL,
  sku: BALLOON_ID,
  category: 'Balloons',
  brand: { '@type': 'Brand', name: 'PrintNPack Ireland' },
  alternateName: BALLOON_ALIASES,
  ...(BALLOON_IMAGES[0] ? { image: `${SITE_URL}${BALLOON_IMAGES[0].src}` } : {}),
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Material', value: '1 mm biodegradable latex' },
    { '@type': 'PropertyValue', name: 'Print', value: 'Screen printed in one colour, one side or both' },
    { '@type': 'PropertyValue', name: 'Sizes', value: BALLOON_SIZES.map((size) => `${size.label} (${size.print})`).join(', ') },
    { '@type': 'PropertyValue', name: 'Colours', value: `${BALLOON_COLOURS.length} colours. The heart is red, white or baby pink.` },
  ],
};

function Gallery() {
  const image = BALLOON_IMAGES[0];
  if (!image) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-stone-200 bg-stone-50 px-8 text-center">
        <p className="max-w-xs text-sm leading-relaxed text-stone-500">
          33 cm, 60 cm and 90 cm rounds, and a 44 cm heart. Latex, printed in one colour.
        </p>
      </div>
    );
  }
  return (
    <figure>
      <img src={image.src} alt={image.alt || 'Printed latex balloon'} className="w-full rounded-2xl border border-stone-200" />
    </figure>
  );
}

export default function PrintedBalloonsIreland() {
  const { addItem } = useQuoteCart();
  const catalogItem = getQuoteCatalogItem(BALLOON_ID);

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="printed balloons Ireland, custom balloons, logo balloons, latex balloons, branded balloons, heart balloons, promotional balloons Dublin" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        {BALLOON_IMAGES[0] ? <meta property="og:image" content={`${SITE_URL}${BALLOON_IMAGES[0].src}`} /> : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </Head>

      <nav className="border-b border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-stone-500">
            <li><Link href="/" className="hover:text-stone-800">Home</Link></li>
            <li>/</li>
            <li><Link href="/products" className="hover:text-stone-800">Products</Link></li>
            <li>/</li>
            <li className="font-medium text-stone-800">Printed balloons</li>
          </ol>
        </div>
      </nav>

      <section className="border-b border-stone-100 bg-white">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">Events · Ireland</p>
            <h1 className="mb-4 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
              Printed balloons
            </h1>
            <p className="mb-4 text-lg leading-relaxed text-stone-600">
              Latex balloons with your logo, for a launch, a wedding, a shop opening or a match day.
            </p>
            <p className="mb-4 leading-relaxed text-stone-600">
              The balloon is <strong>1 mm biodegradable latex</strong>. The logo is screen printed in <strong>one colour</strong>, on one side or both. A round balloon is 33 cm, 60 cm or 90 cm. The heart is 44 cm, in red, white or baby pink.
            </p>
            <p className="mb-6 leading-relaxed text-stone-600">
              There is no price on this page. Choose the options and we reply with a quote, then deliver them in Ireland.
            </p>
            <p className="text-sm text-stone-500">
              For the bar, the thicker mats are on{' '}
              <Link href="/beer-mats-ireland" className="text-blue-600 hover:underline">printed beer mats</Link>.
              A feather flag for the same event is on{' '}
              <Link href="/beach-flags-ireland" className="text-blue-600 hover:underline">beach flags</Link>.
            </p>
            <div className="mt-6">
              <Gallery />
            </div>
          </div>
          <div id="configure" className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-1 text-lg font-bold text-stone-900">Choose the balloons</h2>
            <p className="mb-4 text-sm text-stone-500">No prices here. Add a second size as another line.</p>
            {catalogItem && <GenericQuoteModule catalogItem={catalogItem} onSave={addItem} />}
          </div>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-stone-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-xl font-bold text-stone-900">Names people search</h2>
          <ul className="flex flex-wrap gap-2">
            {BALLOON_ALIASES.map((name) => (
              <li key={name} className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-700">{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-stone-900">Sizes and print</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BALLOON_SIZES.map((size) => (
              <article key={size.id} className="rounded-2xl border border-stone-200 p-5">
                <h3 className="font-bold text-stone-900">{size.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {size.print}. From {size.min}. {size.heart ? 'Red, white or baby pink.' : 'Any colour in the list.'}
                </p>
              </article>
            ))}
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 p-5">
              <dt className="text-sm font-semibold text-stone-900">Print</dt>
              <dd className="mt-1 text-sm text-stone-600">{BALLOON_PRINT.map((item) => item.label).join('. ')}.</dd>
            </div>
            <div className="rounded-2xl border border-stone-200 p-5">
              <dt className="text-sm font-semibold text-stone-900">Supplied with</dt>
              <dd className="mt-1 text-sm text-stone-600">{BALLOON_EXTRAS.map((item) => item.label).join('. ')}.</dd>
            </div>
            <div className="rounded-2xl border border-stone-200 p-5">
              <dt className="text-sm font-semibold text-stone-900">Colours</dt>
              <dd className="mt-1 text-sm text-stone-600">{BALLOON_COLOURS.length} colours, in pastel, clear, metallic and mixed. The heart is three of them.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-stone-900">Balloon questions</h2>
          <dl className="space-y-5">
            {BALLOON_FAQS.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-stone-900">{item.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-600">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RelatedSeoLinks
        title="More for the event"
        links={[
          { href: '/beer-mats-ireland', label: 'Printed Beer Mats', desc: '1.4 mm bar mats, from 500' },
          { href: '/beach-flags-ireland', label: 'Beach Flags', desc: 'Feather flags for the entrance' },
          { href: '/custom-printed-napkins', label: 'Printed Napkins', desc: 'Logo napkins for the bar' },
          { href: '/products', label: 'All Products', desc: 'Print and packaging catalogue' },
        ]}
      />
    </Layout>
  );
}
