import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/kraft-paper-cutlery-ireland-vs-wooden-buying-guide`;
const CUTLERY_HUB = '/plain-packaging?category=Cutlery+%26+Stirrers';
const FORK_HREF =
  '/plain-packaging/heavy-duty-kraft-paper-fork-10-x-100s-140092';
const SPOON_HREF =
  '/plain-packaging/heavy-duty-kraft-paper-spoon-10-x-100s-140093';
const KNIFE_HREF =
  '/plain-packaging/heavy-duty-kraft-paper-knife-10-x-100s-140094';
const WOOD_FORK_HREF =
  '/plain-packaging/160mm-greenspirit-wooden-fork-10x100-140010';
const WOOD_KNIFE_HREF =
  '/plain-packaging/160mm-greenspirit-wooden-knife-10x100-140009';
const WOOD_SPOON_HREF =
  '/plain-packaging/160mm-greenspirit-wooden-dessert-spoon-10x100-140011';
const CHIP_FORK_HREF =
  '/plain-packaging/85mm-greenspirit-chip-fork-10x1000-140040';
const SET_HREF =
  '/plain-packaging/3-in-1-wooden-cutlery-set-fork-knife-and-napkin-20x50s-140046';
const MEAL_BOXES_HUB = '/plain-packaging?category=Meal+Boxes';

const HERO_IMAGE = '/images/plain-packaging/140092.webp';
const SPOON_IMAGE = '/images/plain-packaging/140093.webp';
const KNIFE_IMAGE = '/images/plain-packaging/140094.webp';
const WOOD_FORK_IMAGE = '/images/plain-packaging/140010.webp';
const CHIP_FORK_IMAGE = '/images/plain-packaging/140040.webp';
const SET_IMAGE = '/images/plain-packaging/140046.webp';
const MEAL_BOX_IMAGE = '/images/plain-packaging/120158.webp';
const NESTED_BOX_IMAGE = '/images/plain-packaging/120227.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Kraft Paper Cutlery Ireland: Heavy Duty vs Wooden Wholesale Buying Guide',
  description:
    'A practical buying guide to plain heavy duty kraft paper cutlery in Ireland — fork, spoon and knife in 10×100 cases, vs Greenspirit wooden cutlery and chip forks, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy kraft paper cutlery wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks Heavy Duty Kraft Paper Fork, Spoon and Knife (10 × 100) as plain Cutlery & Stirrers warehouse stock, with four-tier volume pricing from €45.77 ex VAT at 1–3 cases. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What pack size is heavy duty kraft paper cutlery?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Each kraft paper fork, spoon and knife SKU ships as 10 × 100 — one thousand pieces per case — so Dublin takeaways and catering kitchens can restock matching pieces on the same volume tiers.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is kraft paper cutlery the same as wooden cutlery?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Heavy duty kraft paper fork, spoon and knife are pressed kraft paper pieces. Greenspirit wooden knife, fork and dessert spoon are birch-style wooden pieces on the same Cutlery & Stirrers shelf — different material, feel and list rates for the same 10×100 pack style.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does kraft paper cutlery pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Four-tier volume pricing applies by case count (1–3, 4–6, 7–9 and 10+ cases). The published 1–3 case list rate for each kraft fork, spoon and knife is €45.77 ex VAT, stepping to €35.33 at 10+ cases. Always check the live tier table on the product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver kraft paper cutlery to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers kraft paper cutlery and related wooden cutlery, chip forks and meal boxes to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Kraft Paper Cutlery Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'Heavy Duty Kraft Paper Fork',
    pack: '10 × 100',
    fromPrice: '€45.77',
    use: 'Meal boxes and salad packs needing a kraft fork',
  },
  {
    product: 'Heavy Duty Kraft Paper Spoon',
    pack: '10 × 100',
    fromPrice: '€45.77',
    use: 'Soups, desserts and saucy takeaway serves',
  },
  {
    product: 'Heavy Duty Kraft Paper Knife',
    pack: '10 × 100',
    fromPrice: '€45.77',
    use: 'Serrated kraft knife for wraps, baguettes and boxed meals',
  },
  {
    product: '160mm Greenspirit Wooden Fork',
    pack: '10×100',
    fromPrice: '€15.08',
    use: 'Lower-cost wooden fork on the same shelf',
  },
];

export default function KraftPaperCutleryIrelandVsWoodenBuyingGuide() {
  const title =
    'Kraft Paper Cutlery Ireland: Heavy Duty vs Wooden Wholesale Buying Guide';
  const description =
    'Buy heavy duty kraft paper cutlery in Ireland — fork, spoon and knife in 10×100 cases from €45.77 ex VAT, vs Greenspirit wooden cutlery and chip forks, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="kraft paper cutlery ireland, heavy duty kraft fork dublin, kraft paper spoon wholesale cork, kraft paper knife galway, plain paper cutlery ashbourne, kraft vs wooden cutlery ireland, compostable cutlery wholesale ireland, takeaway cutlery ireland, catering cutlery ireland, paper fork spoon knife ireland"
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
          content="Kraft paper cutlery Ireland — heavy duty kraft paper fork wholesale for Dublin takeaways"
        />
        <meta property="article:published_time" content="2026-12-14" />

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
          <span className="text-slate-900">Kraft Paper Cutlery Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">14 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Kraft Paper Cutlery Ireland: Heavy Duty vs Wooden Wholesale Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Kraft paper cutlery Ireland — heavy duty kraft paper fork wholesale for Dublin takeaways"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={SPOON_IMAGE}
                alt="Kraft paper spoon Ireland — heavy duty kraft spoon wholesale for Cork catering"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={KNIFE_IMAGE}
                alt="Kraft paper knife Ireland — serrated heavy duty kraft knife wholesale for Galway meal boxes"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Takeaways, salad bars and catering kitchens that want a kraft look at the counter need
            more than a wooden chip fork. PrintNPack stocks{' '}
            <Link href={FORK_HREF} className="text-blue-600 hover:underline">
              Heavy Duty Kraft Paper Fork
            </Link>
            ,{' '}
            <Link href={SPOON_HREF} className="text-blue-600 hover:underline">
              Spoon
            </Link>{' '}
            and{' '}
            <Link href={KNIFE_HREF} className="text-blue-600 hover:underline">
              Knife
            </Link>{' '}
            as plain{' '}
            <Link href={CUTLERY_HUB} className="text-blue-600 hover:underline">
              Cutlery &amp; Stirrers
            </Link>{' '}
            warehouse stock — matching 10 × 100 cases, tiered pricing and delivery from Ashbourne
            across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers the three heavy duty kraft paper pieces, how they differ from
            Greenspirit wooden cutlery and chip forks, when a 3-in-1 wooden set is the better buy,
            and how Dublin, Cork and Galway sites plan case counts. Facts and list rates come from
            the live plain-packaging catalogue — always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys kraft paper cutlery wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These pieces are warehouse stock for food businesses that want a kraft paper cutlery set
            without waiting on artwork:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin salad bars and meal-prep counters packing kraft bowls with a matching fork</li>
            <li>Cork and Galway takeaways pairing kraft knives with wraps, baguettes and boxed lunches</li>
            <li>Hotel and corporate catering kitchens that want paper cutlery on buffet and garden service</li>
            <li>Ghost kitchens and delivery brands matching kraft cutlery to kraft meal boxes</li>
            <li>Meath buyers who collect Cutlery &amp; Stirrers with meal boxes on one Ashbourne pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Heavy duty kraft paper fork, spoon and knife — what the packs actually are
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The catalogue lines are three matching <strong>heavy duty kraft paper</strong> pieces —
            fork, spoon and serrated knife — each sold as <strong>10 × 100</strong> (1,000 pieces per
            case). The kraft finish sits naturally next to kraft meal boxes and nested takeaway boxes
            when you want one visual language from box to utensil.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Choose this ladder when the brand look is kraft paper rather than birch wood. At{' '}
            <strong>€45.77</strong> ex VAT for 1–3 cases (10+ cases <strong>€35.33</strong>), each
            SKU shares the same four-tier table so you can mix fork, spoon and knife cases without
            juggling different brackets. Always confirm live tiers on the{' '}
            <Link href={FORK_HREF} className="text-blue-600 hover:underline">
              kraft fork
            </Link>
            ,{' '}
            <Link href={SPOON_HREF} className="text-blue-600 hover:underline">
              spoon
            </Link>{' '}
            and{' '}
            <Link href={KNIFE_HREF} className="text-blue-600 hover:underline">
              knife
            </Link>{' '}
            product pages.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            The heavy duty build is meant for boxed meals and catering trays — not for chips alone.
            If your only utensil need is a short chip fork, skip kraft and use the Greenspirit chip
            fork below instead of over-buying full-size cutlery.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">Product</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Case pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3 cases, ex VAT)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {productRows.map((row) => (
                  <tr key={row.product}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.product}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Kraft paper cutlery vs Greenspirit wooden cutlery
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Kraft paper and wooden cutlery sit on the same Cutlery &amp; Stirrers shelf but solve
            different buying briefs. Match the material to brand look and budget:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Heavy duty kraft paper fork / spoon / knife</strong> —{' '}
              <Link href={FORK_HREF} className="text-blue-600 hover:underline">
                10 × 100 per case
              </Link>{' '}
              from <strong>€45.77</strong> ex VAT at 1–3 cases when you want a kraft paper aesthetic
              next to kraft boxes
            </li>
            <li>
              <strong>160mm Greenspirit wooden fork</strong> —{' '}
              <Link href={WOOD_FORK_HREF} className="text-blue-600 hover:underline">
                10×100 per case
              </Link>{' '}
              from <strong>€15.08</strong> ex VAT at 1–3 cases for a lower-cost wooden fork at the
              same pack size
            </li>
            <li>
              <strong>160mm Greenspirit wooden knife</strong> —{' '}
              <Link href={WOOD_KNIFE_HREF} className="text-blue-600 hover:underline">
                10×100
              </Link>{' '}
              from <strong>€13.20</strong> and{' '}
              <strong>wooden dessert spoon</strong>{' '}
              <Link href={WOOD_SPOON_HREF} className="text-blue-600 hover:underline">
                10×100
              </Link>{' '}
              from <strong>€15.60</strong> ex VAT at 1–3 cases
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish kitchens stock wooden cutlery for everyday volume and reserve kraft paper
            pieces for menus that already ship in kraft packaging. Putting a birch fork in a kraft
            meal box still works — it just reads as mixed materials. The{' '}
            <Link
              href="/blog/wooden-cutlery-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              wooden cutlery Ireland sizes guide
            </Link>{' '}
            covers chip forks, teaspoons and 3-in-1 sets in depth — this post stays on the kraft
            paper ladder and how it compares.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WOOD_FORK_IMAGE}
                alt="Greenspirit wooden fork Ireland — 160mm wooden cutlery wholesale for Dublin cafés"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={CHIP_FORK_IMAGE}
                alt="Greenspirit chip fork Ireland — 85mm chip fork wholesale for Cork chippers"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Kraft cutlery vs chip forks and 3-in-1 wooden sets
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Not every order needs a full-size kraft fork, spoon and knife. Use the right utensil for
            the serve:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>85mm Greenspirit chip fork</strong> —{' '}
              <Link href={CHIP_FORK_HREF} className="text-blue-600 hover:underline">
                10×1000 per case
              </Link>{' '}
              from <strong>€49.47</strong> ex VAT at 1–3 cases when chips and fry boxes only need a
              short fork
            </li>
            <li>
              <strong>3-in-1 wooden cutlery set</strong> —{' '}
              <Link href={SET_HREF} className="text-blue-600 hover:underline">
                fork, knife and napkin, 20×50 per case
              </Link>{' '}
              from <strong>€81.35</strong> ex VAT at 1–3 cases when delivery bags need a sealed set
              rather than loose pieces
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use kraft paper cutlery when the meal needs a full fork, spoon or knife and you want the
            kraft look. Use chip forks for chips only. Use the 3-in-1 set when napkin-plus-cutlery
            in one pack speeds packing. Salad and meal-box sites often buy kraft forks with{' '}
            <Link href={MEAL_BOXES_HUB} className="text-blue-600 hover:underline">
              Meal Boxes
            </Link>{' '}
            on the same Ashbourne order — see the{' '}
            <Link
              href="/blog/bagasse-meal-boxes-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              bagasse meal boxes Ireland sizes guide
            </Link>{' '}
            and the{' '}
            <Link
              href="/blog/nested-kraft-takeaway-boxes-ireland-sizes-buying-guide"
              className="text-blue-600 hover:underline"
            >
              nested kraft takeaway boxes guide
            </Link>{' '}
            for the boxes that sit beside the cutlery.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={SET_IMAGE}
                alt="Wooden cutlery set Ireland — 3-in-1 fork knife napkin wholesale for Dublin delivery"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={MEAL_BOX_IMAGE}
                alt="Bagasse meal boxes Ireland — compostable meal box wholesale for Cork takeaways"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Plain kraft cutlery vs printed pocket napkins
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Heavy duty kraft paper cutlery is <strong>unprinted warehouse stock</strong> — ordered by
            the case, with no artwork proof and no custom-print minimum. That keeps busy Friday
            restocking fast when a Dublin kitchen empties every fork sleeve.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Branding still belongs on high-visibility lines such as printed pocket napkins or custom
            napkins — not on every disposable fork. Pair plain kraft cutlery with a printed pocket
            napkin on the same order when you want logo presence without a printed-cutlery MOQ. See
            the{' '}
            <Link
              href="/blog/pocket-napkins-ireland-cutlery-moq-buying-guide"
              className="text-blue-600 hover:underline"
            >
              pocket napkins Ireland cutlery fold guide
            </Link>{' '}
            for napkin-plus-cutlery table set-ups.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin salad bar often starts on 1–3 cases of kraft forks (1,000 pieces),
            then adds spoons or knives as the menu needs them. Cork and Galway takeaways with heavier
            footfall may mix kraft knives with wooden dessert spoons or chip forks on the same order.
            Multi-site groups consolidate Cutlery &amp; Stirrers with meal boxes into higher tiers on
            one Ashbourne delivery.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={FORK_HREF} className="text-blue-600 hover:underline">
              Heavy Duty Kraft Paper Fork
            </Link>{' '}
            and the related product pages. Do not invent mid-tier rates from memory; the product page
            is the source of truth when you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Kraft paper
            cutlery moves as warehouse stock, not made-to-print jobs. Local buyers who can collect
            often combine Cutlery &amp; Stirrers with meal boxes or nested kraft takeaway boxes on one
            Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, bank holidays and festival weekends are where cutlery runs dry — sending
            boxed meals without a fork slows the counter and frustrates delivery customers. Plan case
            counts around your busiest week, not a quiet midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for plain Cutlery &amp; Stirrers
            stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order kraft paper cutlery in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Confirm you need full-size fork, spoon or knife — not only a short chip fork</li>
            <li>Choose kraft paper when the brand look matches kraft meal boxes; choose wooden for lower list rates</li>
            <li>Use the 3-in-1 wooden set when napkin-plus-cutlery in one pack speeds packing</li>
            <li>
              Open{' '}
              <Link href={FORK_HREF} className="text-blue-600 hover:underline">
                Heavy Duty Kraft Paper Fork
              </Link>
              , spoon or knife and add the plain SKU
            </li>
            <li>Match the 10 × 100 case count to your busiest delivery week</li>
            <li>Add meal boxes or wooden chip forks if one delivery can cover the full menu</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock kraft paper cutlery?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain heavy duty kraft fork, spoon and knife by the case — 10 × 100, tiered wholesale
              pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={FORK_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Kraft Paper Fork →
              </Link>
              <Link
                href={CUTLERY_HUB}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Cutlery &amp; Stirrers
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
                q: 'Where can I buy kraft paper cutlery wholesale in Ireland?',
                a: 'PrintNPack stocks Heavy Duty Kraft Paper Fork, Spoon and Knife (10 × 100) as plain Cutlery & Stirrers stock from €45.77 ex VAT at 1–3 cases, with delivery from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What pack size is heavy duty kraft paper cutlery?',
                a: 'Each kraft paper fork, spoon and knife SKU ships as 10 × 100 — one thousand pieces per case — so takeaways can restock matching pieces on the same volume tiers.',
              },
              {
                q: 'Is kraft paper cutlery the same as wooden cutlery?',
                a: 'No. Heavy duty kraft paper pieces are pressed kraft paper. Greenspirit wooden knife, fork and dessert spoon are wooden pieces on the same shelf — different material and list rates for a similar 10×100 pack style.',
              },
              {
                q: 'How does kraft paper cutlery pricing work?',
                a: 'Four-tier volume pricing applies by case count. The published 1–3 case list rate for each kraft fork, spoon and knife is €45.77 ex VAT, stepping to €35.33 at 10+ cases. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver kraft paper cutlery to Dublin, Cork and Galway?',
                a: 'Yes. We deliver kraft paper cutlery and related wooden cutlery, chip forks and meal boxes to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/wooden-cutlery-ireland-sizes-buying-guide',
              src: SET_IMAGE,
              title: 'Wooden Cutlery Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/bagasse-meal-boxes-ireland-sizes-buying-guide',
              src: MEAL_BOX_IMAGE,
              title: 'Bagasse Meal Boxes Ireland: Sizes Buying Guide',
            },
            {
              href: '/blog/nested-kraft-takeaway-boxes-ireland-sizes-buying-guide',
              src: NESTED_BOX_IMAGE,
              title: 'Nested Kraft Takeaway Boxes Ireland: Sizes Guide',
            },
            {
              href: '/blog/pocket-napkins-ireland-cutlery-moq-buying-guide',
              src: '/images/pocket-napkins/pocket-napkin-oakridge-cutlery-christmas-ireland.jpg',
              title: 'Pocket Napkins Ireland: Cutlery Fold Buying Guide',
            },
          ].map(({ href, src, title: relatedTitle }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="relative w-16 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                <Image src={src} alt={relatedTitle} fill className="object-contain p-1" sizes="64px" />
              </div>
              <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {relatedTitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/blog" className="text-sm text-slate-500 hover:text-slate-700">
            ← Back to all guides
          </Link>
        </div>
      </main>
    </Layout>
  );
}
