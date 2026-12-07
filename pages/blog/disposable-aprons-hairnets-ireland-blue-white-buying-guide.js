import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout/Layout';
import { SITE_URL as siteUrl } from '../../lib/site';

const PAGE_URL = `${siteUrl}/blog/disposable-aprons-hairnets-ireland-blue-white-buying-guide`;
const PPE_HUB_HREF = '/plain-packaging?category=PPE';
const SPIRITPAK_PPE_HUB = '/plain-packaging?category=Personal+Protective+Equipment';
const HAIRNETS_HREF = '/plain-packaging/blue-hairnets-9-x-48-200021';
const BLUE_APRONS_HREF =
  '/plain-packaging/aprons-blue-on-roll-27-x-46-5x200-2000642h';
const WHITE_APRONS_HREF =
  '/plain-packaging/spiritpak-white-aprons-on-a-roll-28-x-46-5-x-200-170037';
const WHITE_DISPENSER_BAG_HREF =
  '/plain-packaging/white-aprons-dispenser-bag-27x46-10x100-200063';
const APRON_DISPENSER_HREF =
  '/plain-packaging/14-white-apron-dispenser-1-20105h';
const GLOVES_HUB = '/plain-packaging?category=Gloves';
const REFUSE_HUB = '/plain-packaging?category=Refuse+Sack';
const CLOTHS_HUB = '/plain-packaging?category=Wipes%2C+Cloths%2C+Pads';
const PAPER_HYGIENE_HUB = '/plain-packaging?category=Paper+Hygiene';

const HERO_IMAGE = '/images/plain-packaging/2000642H.webp';
const HAIRNET_IMAGE = '/images/plain-packaging/200021.webp';
const WHITE_APRON_IMAGE = '/images/plain-packaging/170037.webp';
const GLOVES_IMAGE = '/images/plain-packaging/122090.webp';
const REFUSE_IMAGE = '/images/plain-packaging/150003.webp';
const CLOTHS_IMAGE = '/images/plain-packaging/12206.webp';
const HAND_TOWEL_IMAGE = '/images/plain-packaging/107067.webp';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline:
    'Disposable Aprons & Hairnets Ireland: Blue Roll vs White Spiritpak Buying Guide',
  description:
    'A practical buying guide to plain disposable aprons and blue hairnets in Ireland — blue aprons on roll, Spiritpak white aprons, dispenser-bag packs and hairnet cases, with nationwide delivery from Ashbourne.',
  image: `${siteUrl}${HERO_IMAGE}`,
  author: { '@type': 'Organization', name: 'PrintNPack Ireland', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: 'PrintNPack Ireland',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.ico` },
  },
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I buy disposable aprons and hairnets wholesale in Ireland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PrintNPack stocks plain PPE lines — blue hairnets (9×48), blue aprons on roll 27×46″ (5×200), Spiritpak white aprons on roll 28×46″ (5×200), white aprons in dispenser bags and a 14″ white apron dispenser — with four-tier volume pricing. Delivery from Ashbourne, Co. Meath to Dublin, Cork, Galway and nationwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy blue or white disposable aprons for an Irish kitchen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose blue aprons on roll when you want a highly visible food-service colour that stands out on the floor. Choose Spiritpak white aprons on roll when you prefer a classic white bib look at a lower case list rate. Many Irish sites stock both — blue for prep and white for front-of-house or lighter jobs.',
      },
    },
    {
      '@type': 'Question',
      name: 'What blue hairnet case pack does PrintNPack stock?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Warehouse stock covers Blue hairnets (9×48) — nine packs of 48 per case — from €66.67 ex VAT at the 1–3 case tier. Pair hairnets with disposable aprons and gloves on the same Ashbourne restock.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does disposable apron and hairnet pricing work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every SKU in this guide uses four-tier volume pricing by case count (1–3, 4–6, 7–9 and 10+ cases). Example 1–3 case list prices ex VAT: Spiritpak white aprons on roll from €32.65, white aprons dispenser bag from €36.10, blue aprons on roll from €44.56, and blue hairnets from €66.67. Always check the live tier table on each product page.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you deliver disposable aprons and hairnets to Dublin, Cork and Galway?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. PrintNPack delivers PPE and Personal Protective Equipment stock to Dublin, Cork, Galway and every Irish county from Ashbourne. Local buyers can also collect from Co. Meath.',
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
      name: 'Disposable Aprons & Hairnets Ireland Buying Guide',
      item: PAGE_URL,
    },
  ],
};

const productRows = [
  {
    product: 'Spiritpak white aprons on roll',
    pack: '5×200 · 28″ × 46″',
    fromPrice: '€32.65',
    use: 'Classic white bib aprons for kitchens and light prep',
  },
  {
    product: 'White aprons dispenser bag',
    pack: '10×100 · 27″ × 46″',
    fromPrice: '€36.10',
    use: 'Bagged white aprons for wall-dispenser restocks',
  },
  {
    product: 'Blue aprons on roll',
    pack: '5×200 · 27″ × 46″',
    fromPrice: '€44.56',
    use: 'High-visibility blue film aprons for food-prep floors',
  },
  {
    product: 'Blue hairnets',
    pack: '9×48',
    fromPrice: '€66.67',
    use: 'Mesh hairnets for catering and production hygiene',
  },
];

export default function DisposableApronsHairnetsIrelandBlueWhiteBuyingGuide() {
  const title =
    'Disposable Aprons & Hairnets Ireland: Blue Roll vs White Spiritpak Buying Guide';
  const description =
    'Buy disposable aprons and hairnets in Ireland with confidence — blue aprons on roll from €44.56 ex VAT, Spiritpak white aprons from €32.65, blue hairnets 9×48 from €66.67, with delivery to Dublin, Cork, Galway and nationwide from Ashbourne.';

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="disposable aprons ireland, blue hairnets wholesale ireland, blue aprons on roll dublin, spiritpak white aprons cork, catering PPE galway, disposable hairnets ashbourne, white apron dispenser ireland, food service aprons ireland, kitchen PPE wholesale ireland, plain disposable aprons ireland"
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
          content="Disposable aprons Ireland — blue aprons on roll wholesale for Dublin kitchens"
        />
        <meta property="article:published_time" content="2026-12-07" />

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
          <span className="text-slate-900">Disposable Aprons &amp; Hairnets Ireland</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            Wholesale Guide
          </span>
          <span className="text-slate-400 text-sm">7 Dec 2026 · 8 min read</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          Disposable Aprons &amp; Hairnets Ireland: Blue Roll vs White Spiritpak Buying Guide
        </h1>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-48 col-span-2 bg-slate-50">
            <Image
              src={HERO_IMAGE}
              alt="Disposable aprons Ireland — blue aprons on roll wholesale for Dublin kitchens"
              fill
              className="object-contain p-4"
              priority
              sizes="(max-width: 768px) 66vw, 512px"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={HAIRNET_IMAGE}
                alt="Blue hairnets Ireland — mesh hairnet wholesale for Cork catering kitchens"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden flex-1 bg-slate-50">
              <Image
                src={WHITE_APRON_IMAGE}
                alt="Spiritpak white disposable aprons Ireland — bib apron wholesale for Galway cafés"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 33vw, 256px"
              />
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Irish cafés, delis and catering kitchens need quick-change protection that does not wait
            on a print proof. PrintNPack stocks plain{' '}
            <Link href={PPE_HUB_HREF} className="text-blue-600 hover:underline">
              PPE
            </Link>{' '}
            and{' '}
            <Link href={SPIRITPAK_PPE_HUB} className="text-blue-600 hover:underline">
              Personal Protective Equipment
            </Link>{' '}
            — starting with <strong>blue hairnets</strong>, <strong>blue aprons on roll</strong> and{' '}
            <strong>Spiritpak white aprons on roll</strong> — with tiered case pricing and delivery
            from Ashbourne across Ireland.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            This guide covers how to choose blue vs white disposable aprons, when a dispenser bag or
            wall dispenser helps, how hairnet case packs land for Dublin, Cork and Galway buyers, and
            how aprons and hairnets sit beside gloves, cleaning cloths and refuse sacks on one
            wholesale order. Facts and list rates come from the live plain-packaging catalogue —
            always confirm the tier table on each product page.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Who buys disposable aprons and hairnets wholesale in Ireland?
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            These lines are warehouse stock for food businesses that need hygiene PPE without a custom
            print run:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-8">
            <li>Dublin cafés and coffee shops changing aprons between prep and counter service</li>
            <li>Cork and Galway restaurants issuing hairnets and film aprons on busy kitchen shifts</li>
            <li>Hotel, canteen and catering kitchens restocking PPE by the case, not the handful</li>
            <li>Multi-site groups standardising blue or white apron colour across Ashbourne-supplied locations</li>
            <li>Meath buyers who collect aprons and hairnets with gloves and refuse sacks on one pickup</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Blue aprons on roll vs Spiritpak white aprons Ireland
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Both roll formats tear off as lightweight film bibs. The choice is colour, size listing and
            case list rate:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Blue aprons on roll</strong> —{' '}
              <Link href={BLUE_APRONS_HREF} className="text-blue-600 hover:underline">
                Aprons blue on roll – 27″ × 46″ (5×200)
              </Link>{' '}
              from <strong>€44.56</strong> ex VAT at 1–3 cases for high-visibility food-prep floors
            </li>
            <li>
              <strong>Spiritpak white aprons on roll</strong> —{' '}
              <Link href={WHITE_APRONS_HREF} className="text-blue-600 hover:underline">
                Spiritpak White Aprons on a roll – 28″ × 46″ (5 × 200)
              </Link>{' '}
              from <strong>€32.65</strong> ex VAT at 1–3 cases for a classic white bib look at the
              lower published case rate
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Blue stands out if you want staff protection to read clearly on CCTV or a busy pass. White
            suits kitchens that already run a white-apron culture or want the Spiritpak roll at the
            sharper 1–3 case list price. Many Irish sites keep blue for back-of-house and white for
            lighter or front-facing jobs.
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
            White aprons in a dispenser bag vs a wall dispenser
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Not every kitchen wants aprons only on a tear-off roll. PrintNPack also lists:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>White aprons dispenser bag</strong> —{' '}
              <Link href={WHITE_DISPENSER_BAG_HREF} className="text-blue-600 hover:underline">
                White aprons dispenser bag 27×46 (10×100)
              </Link>{' '}
              from <strong>€36.10</strong> ex VAT at 1–3 cases when you prefer bagged packs for a wall
              or counter dispenser
            </li>
            <li>
              <strong>14″ white apron dispenser</strong> —{' '}
              <Link href={APRON_DISPENSER_HREF} className="text-blue-600 hover:underline">
                14″ White apron dispenser (1)
              </Link>{' '}
              from <strong>€36.10</strong> ex VAT at 1–3 cases as the hardware piece beside bagged
              white aprons
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Use the roll formats when staff tear aprons straight from a roll on the pass. Use the
            dispenser bag plus wall dispenser when you want a fixed hygiene station near the kitchen
            door — common in Dublin hotels and multi-site canteens that train every new starter to
            grab a fresh apron before entering prep.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-8 not-prose">
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={HAIRNET_IMAGE}
                alt="Blue hairnets Ireland — 9×48 case wholesale for Dublin food prep"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden h-40 bg-slate-50">
              <Image
                src={WHITE_APRON_IMAGE}
                alt="White disposable apron Ireland — Spiritpak bib apron for Ashbourne catering"
                fill
                className="object-contain p-3"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Blue hairnets Ireland — case packs for catering kitchens
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Hair containment sits beside aprons on most Irish food-hygiene checklists. The warehouse
            line is{' '}
            <Link href={HAIRNETS_HREF} className="text-blue-600 hover:underline">
              Blue hairnets (9 × 48)
            </Link>{' '}
            — nine packs of 48 per case — from <strong>€66.67</strong> ex VAT at 1–3 cases (10+ cases{' '}
            <strong>€51.47</strong>).
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Blue mesh is easy to spot against food and workwear, which is why catering and production
            kitchens prefer it over muted colours. Order hairnets on the same Ashbourne pass as
            aprons and gloves so a Friday night rush does not empty one without the other.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Aprons and hairnets vs gloves, cloths and refuse sacks
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Plain disposable aprons and hairnets are <strong>unprinted warehouse stock</strong> —
            ordered by the case, with no artwork proof and no custom-print minimum. That keeps hygiene
            restocking fast when a busy weekend empties every PPE bin.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Other formats cover different jobs on the same Ashbourne pass:
          </p>
          <ul className="list-disc pl-6 text-slate-700 space-y-2 mb-4">
            <li>
              <strong>Disposable gloves</strong> — nitrile or vinyl for food handling; see the{' '}
              <Link
                href="/blog/disposable-gloves-ireland-nitrile-vs-vinyl-buying-guide"
                className="text-blue-600 hover:underline"
              >
                disposable gloves Ireland nitrile vs vinyl guide
              </Link>{' '}
              and{' '}
              <Link href={GLOVES_HUB} className="text-blue-600 hover:underline">
                Gloves
              </Link>
            </li>
            <li>
              <strong>Cleaning cloths</strong> — colour-coded Envirolite folds for wipe-downs; see the{' '}
              <Link
                href="/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide"
                className="text-blue-600 hover:underline"
              >
                Envirolite cleaning cloths Ireland colour guide
              </Link>{' '}
              and{' '}
              <Link href={CLOTHS_HUB} className="text-blue-600 hover:underline">
                Wipes, Cloths, Pads
              </Link>
            </li>
            <li>
              <strong>Hand towels</strong> — Z-fold sheets and optic / sensor rolls for guest
              washrooms; see the{' '}
              <Link
                href="/blog/hand-towels-ireland-zfold-optic-roll-buying-guide"
                className="text-blue-600 hover:underline"
              >
                hand towels Ireland Z-fold vs optic guide
              </Link>{' '}
              and{' '}
              <Link href={PAPER_HYGIENE_HUB} className="text-blue-600 hover:underline">
                Paper Hygiene
              </Link>
            </li>
            <li>
              <strong>Refuse sacks</strong> — black and clear case packs for kitchen and washroom bins;
              see the{' '}
              <Link
                href="/blog/refuse-sacks-ireland-buying-guide"
                className="text-blue-600 hover:underline"
              >
                refuse sacks Ireland buying guide
              </Link>{' '}
              and{' '}
              <Link href={REFUSE_HUB} className="text-blue-600 hover:underline">
                Refuse Sack
              </Link>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mb-8">
            Many Irish sites stock aprons and hairnets for prep PPE, gloves for handling, cloths for
            wipe-downs and refuse sacks for bin runs — branding belongs on napkins and takeaway bags,
            not on the disposable apron itself.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Case packs, volume tiers and how pricing works
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Every SKU in this guide uses <strong>four-tier volume pricing</strong> (1–3, 4–6, 7–9 and
            10+ cases). There is no custom-print MOQ because these are warehouse stock.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A single-site Dublin café often starts on 1–3 cases of white or blue aprons plus a hairnet
            case, then steps into higher tiers when footfall rises. Cork and Galway venues with heavier
            service may lean on 5×200 roll packs sooner. Multi-site groups consolidate PPE with{' '}
            <Link href={GLOVES_HUB} className="text-blue-600 hover:underline">
              gloves
            </Link>
            , cloths and refuse sacks into higher tiers on one Ashbourne order.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            Prices above are the published 1–3 case list rates ex VAT from the catalogue — always
            confirm the live tier table on{' '}
            <Link href={PPE_HUB_HREF} className="text-blue-600 hover:underline">
              PPE
            </Link>{' '}
            and{' '}
            <Link href={SPIRITPAK_PPE_HUB} className="text-blue-600 hover:underline">
              Personal Protective Equipment
            </Link>
            . Do not invent mid-tier rates from memory; the product page is the source of truth when
            you move into 4–6, 7–9 or 10+ case brackets.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            Delivery across Ireland from Ashbourne
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrintNPack is based in Ashbourne, Co. Meath — convenient for Dublin and Meath collections,
            with nationwide dispatch for Cork, Galway, Limerick and every other county. Disposable
            aprons and hairnets move as warehouse stock, not made-to-print jobs. Local buyers who can
            collect often combine PPE cases with gloves, cleaning cloths or refuse sacks on one
            Ashbourne pickup.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Match days, festival weekends and bank-holiday trading are where apron rolls and hairnet
            packs run dry — improvising with cloth towels or half-empty PPE bins slows service and
            breaks the hygiene plan. Plan case counts around your busiest trading days, not a quiet
            midweek average.
          </p>
          <p className="text-slate-700 leading-relaxed mb-8">
            UK or Europe shipping is only confirmed case-by-case on request; this guide focuses on
            Irish wholesale delivery, which is the core service for PPE stock.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">
            How to order disposable aprons and hairnets in Ireland
          </h2>
          <ol className="list-decimal pl-6 text-slate-700 space-y-2 mb-8">
            <li>Decide whether prep staff need high-visibility blue or classic white aprons</li>
            <li>Choose roll packs (5×200) or dispenser-bag white aprons with a wall dispenser</li>
            <li>Add Blue hairnets (9×48) for hair containment on the same order</li>
            <li>Open PPE / Personal Protective Equipment and add the plain SKUs you need</li>
            <li>Match case packs — 5×200 rolls, 10×100 dispenser bags, 9×48 hairnets</li>
            <li>Add gloves, cleaning cloths or refuse sacks if one delivery can cover hygiene</li>
            <li>Watch the four-tier volume pricing on each product page</li>
            <li>Take nationwide delivery or collect from Ashbourne, Co. Meath</li>
          </ol>

          <div className="bg-slate-900 rounded-xl p-6 mb-8 text-white not-prose">
            <p className="font-semibold mb-1">Ready to restock aprons and hairnets?</p>
            <p className="text-slate-400 text-sm mb-4">
              Plain blue and white disposable aprons plus blue hairnets by the case — tiered wholesale
              pricing, delivered across Ireland from Ashbourne.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={PPE_HUB_HREF}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Shop PPE →
              </Link>
              <Link
                href={BLUE_APRONS_HREF}
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                View Blue Aprons on Roll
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
                q: 'Where can I buy disposable aprons and hairnets wholesale in Ireland?',
                a: 'PrintNPack stocks plain PPE lines — blue hairnets (9×48), blue aprons on roll 27×46″ (5×200), Spiritpak white aprons on roll 28×46″ (5×200), white aprons in dispenser bags and a 14″ white apron dispenser — with tiered wholesale pricing from Ashbourne to Dublin, Cork, Galway and nationwide.',
              },
              {
                q: 'Should I buy blue or white disposable aprons for an Irish kitchen?',
                a: 'Choose blue aprons on roll when you want a highly visible food-service colour. Choose Spiritpak white aprons on roll when you prefer a classic white bib look at a lower case list rate. Many Irish sites stock both for prep vs lighter jobs.',
              },
              {
                q: 'What blue hairnet case pack does PrintNPack stock?',
                a: 'Blue hairnets ship as 9×48 per case from €66.67 ex VAT at 1–3 cases. Pair them with disposable aprons and gloves on the same Ashbourne restock.',
              },
              {
                q: 'How does disposable apron and hairnet pricing work?',
                a: 'Four-tier volume pricing applies by case count. Example 1–3 case list prices ex VAT: Spiritpak white aprons from €32.65, white dispenser-bag aprons from €36.10, blue aprons on roll from €44.56, blue hairnets from €66.67. Check the live product page for current tiers.',
              },
              {
                q: 'Do you deliver disposable aprons and hairnets to Dublin, Cork and Galway?',
                a: 'Yes. We deliver PPE and Personal Protective Equipment stock to Dublin, Cork, Galway and all Irish counties, with collection available from Ashbourne, Co. Meath.',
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
              href: '/blog/disposable-gloves-ireland-nitrile-vs-vinyl-buying-guide',
              src: GLOVES_IMAGE,
              title: 'Disposable Gloves Ireland: Nitrile vs Vinyl Buying Guide',
            },
            {
              href: '/blog/envirolite-cleaning-cloths-ireland-colours-buying-guide',
              src: CLOTHS_IMAGE,
              title: 'Envirolite Cleaning Cloths Ireland: Colour Buying Guide',
            },
            {
              href: '/blog/hand-towels-ireland-zfold-optic-roll-buying-guide',
              src: HAND_TOWEL_IMAGE,
              title: 'Hand Towels Ireland: Z-Fold vs Optic Roll Wholesale Buying Guide',
            },
            {
              href: '/blog/refuse-sacks-ireland-buying-guide',
              src: REFUSE_IMAGE,
              title: 'Refuse Sacks Ireland: Wholesale Buying Guide',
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
