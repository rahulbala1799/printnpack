import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/disposable-glassware-ireland-shot-flute-wine-flexi-buying-guide`;
const HUB_HREF = '/plain-packaging?category=Cold+Cups+%26+Lids';
const SHOT_HREF =
  '/plain-packaging/2cl-to-line3cl-to-rim-shot-glasses-eu-30x40-100349';
const FLUTE_HREF = '/plain-packaging/10cl-champagne-flute-eu-20x6s-100350';
const WINE_HREF = '/plain-packaging/200ml-ps-wine-glass-g600097-40x10s-100335';
const FLEXI_HALF_HREF =
  '/plain-packaging/white-hat-flexi-half-pint-glass-to-rim-25x50s-120117wh';
const FLEXI_PINT_HREF =
  '/plain-packaging/pint-flexi-glass-to-rim-16-x-50-e300492-12012';
const PARTY_CUP_HREF =
  '/plain-packaging/20oz-568ml-spiritpak-red-paper-party-sw-cup-20x25s-100469';

const HERO_IMAGE = '/images/plain-packaging/100349.webp';
const FLUTE_IMAGE = '/images/plain-packaging/100350.webp';
const WINE_IMAGE = '/images/plain-packaging/100335.webp';
const FLEXI_HALF_IMAGE = '/images/plain-packaging/120117WH.webp';
const FLEXI_PINT_IMAGE = '/images/plain-packaging/12012.webp';
const PARTY_CUP_IMAGE = '/images/plain-packaging/100469.webp';
const WATERCONE_IMAGE = '/images/plain-packaging/10443.webp';
const STRAW_IMAGE = '/images/plain-packaging/140044.webp';
const STIRRER_IMAGE = '/images/plain-packaging/140080.webp';
const COCKTAIL_NAPKIN_IMAGE = '/images/plain-packaging/160028.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Disposable Glassware Ireland: Shot Glasses vs Champagne Flutes vs Wine vs Flexi Pints Buying Guide',
  description:
    'How to buy plain disposable glassware in Ireland — EU shot glasses from €32.30 ex VAT, 10cl champagne flutes from €31.95, 200ml PS wine glasses from €123.76, flexi half-pint and pint glasses from €62.94, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy disposable glassware wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain Cold Cups & Lids disposable glassware — EU shot glasses (30×40), 10cl champagne flutes (20×6), 200ml PS wine glasses (40×10), White Hat flexi half-pint (25×50) and pint flexi glasses to rim (16×50) — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a shot glass and a champagne flute?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'EU shot glasses are marked 2cl to the line / 3cl to the rim for spirits and short measures. 10cl champagne flutes are taller stemmed glasses for prosecco and sparkling toasts. They are different capacities and pack sizes — not interchangeable on a wedding drinks table.',
      },
    },
    {
      '@type': 'Question',
      name: 'When should I choose flexi pint glasses instead of wine glasses or party cups?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose flexi half-pint or pint glasses to rim when guests expect a glass-shaped beer or soft-drink serve at festivals, race days and outdoor bars. Choose 200ml PS wine glasses for table wine service. Choose a 20oz / 568ml paper party cup when you need a tall soft-drink vessel without a glass silhouette.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does disposable glassware pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: EU shot glasses from €32.30, 10cl champagne flutes from €31.95, 200ml PS wine glasses from €123.76, White Hat flexi half-pint from €62.94 and pint flexi to rim from €65.81. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver disposable glassware to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers Cold Cups & Lids disposable glassware to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Disposable Glassware Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const sizeRows = [
  {
    size: 'EU shot glasses (2cl line / 3cl rim)',
    pack: '30 × 40',
    fromPrice: '€32.30',
    use: 'Spirits, short measures and tasting flights',
  },
  {
    size: '10cl champagne flute EU',
    pack: '20 × 6',
    fromPrice: '€31.95',
    use: 'Prosecco, sparkling toasts and reception trays',
  },
  {
    size: '200ml PS wine glass',
    pack: '40 × 10',
    fromPrice: '€123.76',
    use: 'Table wine, outdoor dining and wedding meals',
  },
  {
    size: 'White Hat flexi half pint (to rim)',
    pack: '25 × 50',
    fromPrice: '€62.94',
    use: 'Beer, cider and soft drinks at festivals and bars',
  },
  {
    size: 'Pint flexi glass to rim',
    pack: '16 × 50',
    fromPrice: '€65.81',
    use: 'Full-pint beer and soft-drink bar service',
  },
];

export default function DisposableGlasswareIrelandShotFluteWineFlexiBuyingGuide() {
  const title =
    'Disposable Glassware Ireland: Shot Glasses vs Champagne Flutes vs Wine vs Flexi Pints Buying Guide';
  const description =
    'Buy disposable glassware in Ireland with confidence — EU shot glasses from €32.30 ex VAT, 10cl champagne flutes from €31.95, 200ml PS wine glasses from €123.76, flexi half-pint and pint glasses from €62.94, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="disposable glassware ireland, shot glasses wholesale dublin, champagne flutes cork, plastic wine glasses galway, flexi pint glasses ireland, half pint glasses ashbourne, disposable wine glasses ireland, festival beer glasses ireland, catering glassware ireland, plain cold cups lids ireland"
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
          content="Disposable glassware Ireland — EU shot glasses wholesale for Dublin bars and catering"
        />
        <meta property="article:published_time" content="2027-01-01" />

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
          <span className="text-slate-900">Disposable Glassware Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">1 Jan 2027 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Disposable Glassware Ireland: Shot Glasses vs Champagne Flutes vs Wine vs Flexi Pints
          Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Disposable glassware Ireland — EU shot glasses wholesale for Dublin bars and catering"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={FLUTE_IMAGE}
                alt="Champagne flutes Ireland — 10cl disposable flutes wholesale for Cork weddings"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={FLEXI_PINT_IMAGE}
                alt="Flexi pint glasses Ireland — to-rim beer glasses wholesale for Galway festivals"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish bars, wedding caterers and festival organisers need the right glass silhouette for
            each drink — a 2cl/3cl shot measure is not a 10cl prosecco flute, and neither replaces a
            flexi pint on a race-day beer bar. PrintNPack stocks plain{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cold Cups &amp; Lids
            </Link>{' '}
            <strong>disposable glassware</strong> — <strong>EU shot glasses</strong>,{' '}
            <strong>10cl champagne flutes</strong>, <strong>200ml PS wine glasses</strong> and{' '}
            <strong>flexi half-pint / pint glasses to rim</strong> — with tiered case pricing and
            delivery from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers when a shot glass beats a flute, when wine service needs a 200ml PS
            stem and when Dublin, Cork and Galway buyers should lead with flexi pints instead of
            paper party cups. Facts and list rates come from the live plain-packaging catalogue —
            always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys disposable glassware wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Disposable glassware is warehouse stock for sites that serve spirits, sparkling wine,
            table wine and beer without washing glass every hour:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>
              Dublin bars and hotels running tasting flights, after-dinner spirits and short measures
              on EU shot glasses
            </li>
            <li>
              Cork and Galway wedding caterers pouring prosecco toasts on 10cl champagne flutes and
              table wine on 200ml PS glasses
            </li>
            <li>
              Festival, race-day and outdoor bars leading with flexi half-pint or pint glasses to rim
              for beer and soft drinks
            </li>
            <li>
              Multi-site groups standardising one Ashbourne order for glassware, paper straws and
              cocktail stirrers
            </li>
            <li>
              Meath buyers who collect Cold Cups &amp; Lids with napkins or condiment sachets on one
              pickup
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Shot glasses vs champagne flutes vs wine glasses Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match capacity and shape to the drink first, then pick the case pack that covers your
            busiest service. All lines below are plain Cold Cups &amp; Lids warehouse stock:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>EU shot glasses (2cl to line / 3cl to rim)</strong> —{' '}
              <Link href={SHOT_HREF} className="text-blue-600 hover:underline">
                30 × 40 per case
              </Link>{' '}
              from <strong>€32.30</strong> ex VAT at 1–3 cases. Marked short measures for spirits,
              tasting flights and bar shots where a flute or wine glass looks oversized
            </li>
            <li>
              <strong>10cl champagne flute EU</strong> —{' '}
              <Link href={FLUTE_HREF} className="text-blue-600 hover:underline">
                20 × 6 per case
              </Link>{' '}
              from <strong>€31.95</strong> ex VAT for prosecco, sparkling toasts and reception trays
              that need a stemmed flute silhouette
            </li>
            <li>
              <strong>200ml PS wine glass</strong> —{' '}
              <Link href={WINE_HREF} className="text-blue-600 hover:underline">
                40 × 10 per case
              </Link>{' '}
              from <strong>€123.76</strong> ex VAT when table wine, outdoor dining and wedding meals
              need a proper wine-glass shape rather than a flat cold cup
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Case packs matter as much as capacity. Shot glasses ship <strong>1,200 pieces</strong>{' '}
            per case (30 × 40), champagne flutes ship <strong>120 pieces</strong> per case (20 × 6),
            and 200ml PS wine glasses ship <strong>400 pieces</strong> per case (40 × 10). A Dublin
            cocktail bar often leans on the large shot-glass case for weekly service; a Cork wedding
            planner may lead with flutes for the toast and wine glasses for the meal so reception
            trays and dining tables stay correctly dressed.
          </p>

          <div className="overflow-x-auto mb-8 not-prose">
            <table className="min-w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-900">SKU</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Case pack</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">From (1–3 cases, ex VAT)</th>
                  <th className="px-4 py-3 font-semibold text-slate-900">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sizeRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-3 text-slate-900 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-slate-700">{row.pack}</td>
                    <td className="px-4 py-3 text-slate-700">{row.fromPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Flexi half-pint and pint glasses vs party cups
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Beer and soft-drink bars need a glass-shaped serve that guests recognise from across the
            queue — that is where flexi glasses sit in Cold Cups &amp; Lids:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>White Hat flexi half pint (to rim)</strong> —{' '}
              <Link href={FLEXI_HALF_HREF} className="text-blue-600 hover:underline">
                25 × 50 per case
              </Link>{' '}
              from <strong>€62.94</strong> ex VAT for half-pint beer, cider and soft drinks at
              festivals, outdoor bars and race days
            </li>
            <li>
              <strong>Pint flexi glass to rim</strong> —{' '}
              <Link href={FLEXI_PINT_HREF} className="text-blue-600 hover:underline">
                16 × 50 per case
              </Link>{' '}
              from <strong>€65.81</strong> ex VAT when the bar list is full-pint beer and soft drinks
              and guests expect a pint silhouette
            </li>
            <li>
              <strong>20oz / 568ml Spiritpak red paper party SW cup</strong> —{' '}
              <Link href={PARTY_CUP_HREF} className="text-blue-600 hover:underline">
                20 × 25 per case
              </Link>{' '}
              from <strong>€44.82</strong> ex VAT when you need a tall soft-drink vessel without a
              glass shape — useful for kids&apos; parties, casual outdoor soft drinks and high-volume
              non-beer service
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            A Galway race bar usually leads with flexi half-pints or pints so beer looks like beer.
            A Dublin office summer party may mix flexi pints for the beer tent with red paper party
            cups for soft drinks. Do not swap a flexi pint for a wine glass or shot glass — capacity
            and silhouette tell guests what they are drinking before they taste it.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WINE_IMAGE}
                alt="Plastic wine glasses Ireland — 200ml PS wine glass wholesale for Dublin wedding meals"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={FLEXI_HALF_IMAGE}
                alt="Flexi half pint glasses Ireland — White Hat to-rim wholesale for Cork outdoor bars"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Glassware vs watercones, cold cups, straws and stirrers
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain disposable glassware is <strong>unprinted warehouse stock</strong> — ordered by the
            case, with no artwork proof and no custom-print minimum. That keeps wedding bars and
            festival taps moving when a busy Saturday empties every sleeve of glasses.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Related Cold Cups &amp; Lids and drink-service lines that often share the same Ashbourne
            delivery:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Paper watercones</strong> — compostable 4.5oz pointed cups for water stations
              and gym coolers; see the{' '}
              <Link
                href="/blog/paper-watercones-ireland-compostable-vs-cold-cups-buying-guide"
                className="text-blue-600 hover:underline"
              >
                paper watercones Ireland buying guide
              </Link>
            </li>
            <li>
              <strong>Cocktail stirrers</strong> — bamboo, wooden paddle and black stirrers for
              coffee and cocktails; see the{' '}
              <Link
                href="/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cocktail stirrers Ireland buying guide
              </Link>
            </li>
            <li>
              <strong>Paper straws</strong> — Greenspirit cocktail and drinking straws beside flexi
              pints and soft drinks; see the{' '}
              <Link
                href="/blog/paper-straws-ireland-sizes-wrapped-buying-guide"
                className="text-blue-600 hover:underline"
              >
                paper straws Ireland sizes guide
              </Link>
            </li>
            <li>
              <strong>Cocktail napkins</strong> — short plain or printed napkins for the bar tray;
              see the{' '}
              <Link
                href="/blog/cocktail-napkins-ireland-10x10-moq-buying-guide"
                className="text-blue-600 hover:underline"
              >
                cocktail napkins Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={HUB_HREF} className="text-blue-600 hover:underline">
                Cold Cups &amp; Lids
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites keep print budget on napkins or branded cups and buy plain disposable
            glassware for the drink itself — guests notice the flute or pint for a second, then the
            branded napkin for the rest of the event.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin cocktail bar often starts on 1–3 cases of EU shot glasses, then adds
            champagne flutes if the weekend list needs prosecco. Cork and Galway wedding planners may
            lead with flutes plus 200ml wine glasses so toast and meal service stay correctly
            glassed. Festival organisers consolidate flexi half-pints or pints with{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cold Cups &amp; Lids
            </Link>{' '}
            straws and party cups into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={HUB_HREF} className="text-blue-600 hover:underline">
              Cold Cups &amp; Lids
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath
            collections, with nationwide dispatch for Cork, Galway, Limerick and every other county.
            Disposable glassware moves as warehouse stock, not made-to-print jobs. Local buyers who
            can collect often combine shot, flute or flexi cases with paper straws, cocktail
            stirrers or cocktail napkins on one Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Wedding season, Christmas parties and summer outdoor festivals are where glassware
            stockouts show — improvising with the wrong capacity slows the bar and looks wrong on
            photos. Plan case counts around your busiest toast, beer and wine calendar, not a quiet
            midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for Cold Cups &amp; Lids disposable
            glassware.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order disposable glassware in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>List the drinks you serve — spirits, prosecco, table wine, beer or soft drinks</li>
            <li>Choose EU shot glasses for 2cl/3cl measures, or 10cl flutes for sparkling toasts</li>
            <li>Add 200ml PS wine glasses for meal wine service</li>
            <li>Lead with flexi half-pint or pint to rim for beer bars; use party cups for casual soft drinks</li>
            <li>Do not order watercones or flat cold cups when you need a glass silhouette</li>
            <li>Open Cold Cups &amp; Lids and pick the plain glassware lines you need</li>
            <li>Match case packs — 30×40 shots, 20×6 flutes, 40×10 wine, 25×50 / 16×50 flexi</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock disposable glassware?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain EU shot glasses, champagne flutes, 200ml wine glasses and flexi half-pint / pint
              glasses by the case — tiered wholesale pricing, delivered across Ireland from
              Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop Cold Cups &amp; Lids →
              </Link>
              <Link
                href={SHOT_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View EU Shot Glasses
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
                q: 'Where can I buy disposable glassware wholesale in Ireland?',
                a: 'PrintNPack stocks plain Cold Cups & Lids — EU shot glasses (30×40), 10cl champagne flutes (20×6), 200ml PS wine glasses (40×10), White Hat flexi half-pint (25×50) and pint flexi to rim (16×50) — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'What is the difference between a shot glass and a champagne flute?',
                a: 'EU shot glasses are marked 2cl to the line / 3cl to the rim for spirits and short measures. 10cl champagne flutes are taller stemmed glasses for prosecco and sparkling toasts. Different capacities and case packs — not the same SKU.',
              },
              {
                q: 'When should I choose flexi pint glasses instead of wine glasses or party cups?',
                a: 'Choose flexi half-pint or pint glasses to rim when guests expect a glass-shaped beer or soft-drink serve. Choose 200ml PS wine glasses for table wine. Choose a 20oz / 568ml paper party cup when you need a tall soft-drink vessel without a glass silhouette.',
              },
              {
                q: 'How does disposable glassware pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: EU shot glasses from €32.30, 10cl champagne flutes from €31.95, 200ml PS wine glasses from €123.76, White Hat flexi half-pint from €62.94 and pint flexi to rim from €65.81. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver disposable glassware to Dublin, Cork and Galway?',
                a: 'Yes. We deliver Cold Cups & Lids disposable glassware to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/paper-watercones-ireland-compostable-vs-cold-cups-buying-guide',
              src: WATERCONE_IMAGE,
              title: 'Paper Watercones Ireland: Compostable vs Cold Cups',
            },
            {
              href: '/blog/cocktail-stirrers-ireland-bamboo-wooden-black-buying-guide',
              src: STIRRER_IMAGE,
              title: 'Cocktail Stirrers Ireland: Bamboo vs Wooden vs Black',
            },
            {
              href: '/blog/paper-straws-ireland-sizes-wrapped-buying-guide',
              src: STRAW_IMAGE,
              title: 'Paper Straws Ireland: Sizes & Wrapped Buying Guide',
            },
            {
              href: '/blog/cocktail-napkins-ireland-10x10-moq-buying-guide',
              src: COCKTAIL_NAPKIN_IMAGE,
              title: 'Cocktail Napkins Ireland: 10×10 MOQ Buying Guide',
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
          <Link href="/blog" className="text-slate-500 hover:text-slate-700 text-sm font-medium">
            ← Back to all guides
          </Link>
        </div>
      </main>
    </Layout>
  );
}
