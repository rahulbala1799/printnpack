import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/layout/Layout';
import GenericQuoteModule from '../components/quote/modules/GenericQuoteModule';
import RelatedSeoLinks from '../components/seo/RelatedSeoLinks';
import { getQuoteCatalogItem } from '../data/quote-modules';
import {
  BEER_MAT_ALIASES,
  BEER_MAT_BOARD,
  BEER_MAT_FAQS,
  BEER_MAT_ID,
  BEER_MAT_IMAGES,
  BEER_MAT_PATH,
  BEER_MAT_QTY,
  BEER_MAT_SIZES,
  formatBeerQty,
} from '../data/beer-mats';
import { useQuoteCart } from '../lib/quote-cart-context';
import { SITE_URL } from '../lib/site';

const PAGE_URL = `${SITE_URL}${BEER_MAT_PATH}`;
const title = 'Printed Beer Mats Ireland | 1.4 mm Bar Mats | PrintNPack';
const description = 'Custom printed beer mats in Ireland. 1.4 mm absorbent board in square, round, oval, heart and bottle-cap shapes. Full colour, one side or both, from 500. No price on this page.';

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: BEER_MAT_FAQS.map(({ q, a }) => ({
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
    { '@type': 'ListItem', position: 3, name: 'Printed beer mats', item: PAGE_URL },
  ],
};

const productLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Printed beer mats',
  description,
  url: PAGE_URL,
  sku: BEER_MAT_ID,
  category: 'Coasters',
  brand: { '@type': 'Brand', name: 'PrintNPack Ireland' },
  alternateName: BEER_MAT_ALIASES,
  ...(BEER_MAT_IMAGES[0] ? { image: `${SITE_URL}${BEER_MAT_IMAGES[0].src}` } : {}),
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Board', value: BEER_MAT_BOARD },
    { '@type': 'PropertyValue', name: 'Print', value: 'Full colour, one side or both' },
    { '@type': 'PropertyValue', name: 'Bleed', value: '3 mm' },
    { '@type': 'PropertyValue', name: 'Quantities', value: BEER_MAT_QTY.map(formatBeerQty).join(', ') },
  ],
};

function Gallery() {
  const image = BEER_MAT_IMAGES[0];
  if (!image) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-stone-200 bg-stone-50 px-8 text-center">
        <p className="max-w-xs text-sm leading-relaxed text-stone-500">
          Square, round, oval, heart and bottle-cap beer mats on 1.4 mm board.
        </p>
      </div>
    );
  }
  return (
    <figure>
      <img src={image.src} alt={image.alt || 'Printed beer mat'} className="w-full rounded-2xl border border-stone-200" />
    </figure>
  );
}

export default function BeerMatsIreland() {
  const { addItem } = useQuoteCart();
  const catalogItem = getQuoteCatalogItem(BEER_MAT_ID);

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="printed beer mats Ireland, custom beer mats, bar mats, pub mats, logo beer mats, square beer mats, round beer mats, heart beer mats Dublin" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        {BEER_MAT_IMAGES[0] ? <meta property="og:image" content={`${SITE_URL}${BEER_MAT_IMAGES[0].src}`} /> : null}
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
            <li className="font-medium text-stone-800">Printed beer mats</li>
          </ol>
        </div>
      </nav>

      <section className="border-b border-stone-100 bg-white">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">Bars · Ireland</p>
            <h1 className="mb-4 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
              Printed beer mats
            </h1>
            <p className="mb-4 text-lg leading-relaxed text-stone-600">
              Absorbent bar mats with your logo, for a pub, a brewery, a wedding drinks reception or a product launch.
            </p>
            <p className="mb-4 leading-relaxed text-stone-600">
              The board is <strong>{BEER_MAT_BOARD}</strong>. Print is full colour, on one side or both. Shapes run from a square 93 mm mat with rounded corners to a round, an oval, a heart, a double circle, a bottle cap, or a shape you draw yourself.
            </p>
            <p className="mb-6 leading-relaxed text-stone-600">
              There is no price on this page. Orders start at 500, in the steps shown in the form. Up to 50 designs can sit in one order. We quote it, then deliver in Ireland.
            </p>
            <p className="text-sm text-stone-500">
              A smaller round coaster, 9 × 9 cm on 8 ply from 50, is on{' '}
              <Link href="/printed-coasters-ireland" className="text-blue-600 hover:underline">printed coasters</Link>.
              Names and a date on that same round coaster are on{' '}
              <Link href="/wedding-coasters-ireland" className="text-blue-600 hover:underline">wedding coasters</Link>.
            </p>
            <div className="mt-6">
              <Gallery />
            </div>
          </div>
          <div id="configure" className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-1 text-lg font-bold text-stone-900">Choose the mats</h2>
            <p className="mb-4 text-sm text-stone-500">No prices here. Add a second shape as another line.</p>
            {catalogItem && <GenericQuoteModule catalogItem={catalogItem} onSave={addItem} />}
          </div>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-stone-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-xl font-bold text-stone-900">Names people search</h2>
          <ul className="flex flex-wrap gap-2">
            {BEER_MAT_ALIASES.map((name) => (
              <li key={name} className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-700">{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-stone-900">Shapes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BEER_MAT_SIZES.map((size) => (
              <article key={size.id} className="rounded-2xl border border-stone-200 p-5">
                <h3 className="font-bold text-stone-900">{size.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{size.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-stone-600">
            Quantities are {BEER_MAT_QTY.map(formatBeerQty).join(', ')}. Gold or silver foil is on the front of a shrink-wrapped mat. The 85 × 55 mm sizes and a custom shape are packed loose.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-stone-900">Beer mat questions</h2>
          <dl className="space-y-5">
            {BEER_MAT_FAQS.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-stone-900">{item.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-600">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RelatedSeoLinks
        title="More for the bar"
        links={[
          { href: '/printed-coasters-ireland', label: 'Printed Coasters', desc: 'Round 9 × 9 cm, 8 ply, from 50' },
          { href: '/wedding-coasters-ireland', label: 'Wedding Coasters', desc: 'Names, a date or a monogram' },
          { href: '/custom-printed-napkins', label: 'Printed Napkins', desc: 'Logo napkins for bars and cafés' },
          { href: '/printed-balloons-ireland', label: 'Printed Balloons', desc: 'Latex balloons with a one-colour logo' },
        ]}
      />
    </Layout>
  );
}
