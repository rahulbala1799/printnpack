import { clothingProducts } from './clothing-products';
import { POPUP_WALL_GALLERY } from './popup-walls';
import { LED_FRAME_GALLERY, ledFrameFromPrice } from './led-frames';
import { INHAKER_GALLERY, inhakerFromPrice } from './inhaker-stands';
import { beachFlagFromPrice } from './beach-flags';
import { zipperCatalogProducts } from './zipper-walls';
import { exhibitionCatalogProduct } from './exhibition-stands';
import { VINYL_LETTER_GALLERY, VINYL_LETTER_IMAGE, vinylLetterFromPrice } from './vinyl-cut-letters';
import { ribbonFromPrice, RIBBON_GALLERY } from './ribbons';
import { ropeBagFromPrice, ROPE_BAG_GALLERY } from './luxury-rope-handle-bags';
import { BALLOON_PATH } from './printed-balloons';
import { BEER_MAT_BOARD, BEER_MAT_PATH, BEER_MAT_QTY, formatBeerQty } from './beer-mats';

const products = [
  {
    id: 'custom-pizza-boxes-ireland',
    name: 'Custom Pizza Boxes',
    category: 'Food Packaging',
    url: '/custom-pizza-boxes-ireland',
    description: 'Premium custom printed pizza boxes for restaurants, takeaways, and food delivery services across Ireland. Full-color printing, all sizes available.',
    features: [
      'Full-color custom printing with your logo and branding',
      'All pizza sizes from 7" personal to 20" party size',
      'Food-safe corrugated cardboard construction',
      'Grease-resistant and heat-retention design',
      'Fast delivery across Ireland',
      'Professional design service available'
    ],
    detailedDescription: 'Our custom pizza boxes are the perfect way to promote your restaurant brand while keeping pizzas hot and fresh. Made from high-quality, food-safe corrugated cardboard with full-color printing capabilities, these boxes are designed specifically for the Irish food service market. Whether you run a pizza restaurant, takeaway service, or food delivery business, our custom pizza boxes will help you stand out from the competition. We offer all standard pizza sizes and can accommodate custom dimensions. Our experienced design team can help create stunning artwork that showcases your brand and attracts customers. With fast turnaround times and competitive pricing, we\'re Ireland\'s preferred choice for custom pizza box printing.',
    specifications: [
      { name: 'Material', value: 'Food-safe corrugated cardboard' },
      { name: 'Printing', value: 'Full-color CMYK printing' },
      { name: 'Sizes Available', value: '7" to 20" (custom sizes available)' },
      { name: 'Features', value: 'Grease-resistant, heat-retention, stackable' },
      { name: 'Customization', value: 'Logo, branding, custom designs' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '5-7 business days' },
      { name: 'Design Service', value: 'Professional design team available' },
      { name: 'Delivery', value: 'Fast delivery across Ireland' },
      { name: 'Quality', value: 'Food-safe inks and materials' },
    ],
    images: [
      '/images/pizza-boxes/PIZZA_BOX_1.jpg',
      '/images/pizza-boxes/PIZZA_BOX_2.jpg',
      '/images/pizza-boxes/PIZZA_BOX_3.jpg',
      '/images/pizza-boxes/PIZZA_BOX_4.jpg',
      '/images/pizza-boxes/PIZZA_BOX_5.jpg',
      '/images/pizza-boxes/PIZZA_BOX_6.jpg'
    ],
    imageSrc: '/images/pizza-boxes/PIZZA_BOX_1.jpg',
    price: 'Starting at €0.17 per box',
    moq: 500,
    leadTime: '5-7 business days',
    weeklyDelivery: 'Our weekly delivery service is perfect for busy restaurants and takeaways that need a reliable supply of custom pizza boxes. We establish a regular delivery schedule based on your needs, ensuring you never run out of branded packaging. Our team monitors your usage patterns and adjusts quantities to optimize efficiency and reduce costs. This service helps maintain consistent branding while simplifying your operations and inventory management.'
  },

  {
    id: 'custom-cake-boxes-ireland',
    name: 'Custom Cake Boxes',
    url: '/custom-cake-boxes-ireland',
    category: 'Food Packaging',
    description: 'High-quality custom printed cake boxes in Ireland for bakeries, patisseries and cafés — branded packaging for cupcakes, celebration cakes and desserts with food-safe materials and luxury finishes.',
    features: [
      'Custom printed with your logo, brand colours and artwork',
      'Wide selection of sizes, styles and board grades',
      'Food-safe materials for bakery products',
      'Clear display windows, inserts and handles available',
      'Luxury finishes including foil, embossing and spot UV',
      'Eco-friendly and recyclable options available',
    ],
    detailedDescription: 'PrintNPack supplies high-quality custom cake boxes in Ireland, helping bakeries, cafés, cake makers and food businesses protect their products while presenting their brand professionally. From individual cupcakes and pastries to celebration cakes and premium desserts, our custom printed cake boxes are made to suit your products, branding and practical packaging requirements.\n\nTurn every order into an opportunity to promote your business with professionally branded cake boxes. Your packaging can be customised with your logo, brand colours, artwork, contact details and marketing message, creating a consistent and memorable experience for your customers.\n\nFor artisan bakeries and premium patisseries we offer luxury cake boxes with high-end printing and finishing options including gold, silver or coloured foil, embossing, spot UV, lamination, clear window panels and premium rigid-box styles. Eco-friendly cake packaging options are also available.\n\nContact PrintNPack today for a quotation on custom printed cake boxes in Ireland.',
    specifications: [
      { name: 'Products', value: 'Celebration cakes, cupcakes, pastries, brownies, cookies and bakery gift sets' },
      { name: 'Materials', value: 'Durable, food-safe boards suitable for bakery products' },
      { name: 'Customisation', value: 'Logo, brand colours, artwork, contact details and marketing message' },
      { name: 'Optional Features', value: 'Display windows, internal inserts, handles and custom structural designs' },
      { name: 'Luxury Finishes', value: 'Foil, embossing, spot UV, lamination, textured boards and rigid-box styles' },
      { name: 'Delivery', value: 'Nationwide across Ireland — Dublin, Cork, Galway & all counties' },
    ],
    images: [
      '/images/products/custom-cake-boxes/custom-cake-boxes-ireland-luxury-navy-cupcake-window.jpg',
      '/images/products/custom-cake-boxes/custom-cake-boxes-ireland-burgundy-cupcake-window.jpg',
      '/images/products/custom-cake-boxes/custom-cake-boxes-ireland-green-cupcake-window.jpg',
    ],
    imageSrc: '/images/products/custom-cake-boxes/custom-cake-boxes-ireland-luxury-navy-cupcake-window.jpg',
    price: 'Contact for quote',
    applications: [
      'Independent Bakeries',
      'Patisseries & Cafés',
      'Wedding & Celebration Cakes',
      'Cupcakes & Muffins',
      'Online Bakery Businesses',
      'Catering & Events',
    ],
    faq: [
      {
        question: 'What types of cake boxes can you produce?',
        answer: 'We offer box sizes and styles for celebration cakes, wedding cakes, cupcakes, pastries, brownies, cookies, bakery gift sets and takeaway or delivery orders, with optional windows, inserts and handles.',
      },
      {
        question: 'Are your cake boxes food-safe?',
        answer: 'Yes. Our cake packaging uses durable, food-safe materials suitable for direct or indirect contact with bakery products.',
      },
      {
        question: 'Do you deliver custom cake boxes nationwide in Ireland?',
        answer: 'Yes. PrintNPack delivers bespoke cake packaging to Dublin, Cork, Galway, Limerick and every county in Ireland.',
      },
    ],
    weeklyDelivery: 'Our delivery service keeps bakeries and patisseries supplied with custom printed cake boxes on a schedule that suits your operation — with account management for repeat orders.'
  },

  {
    id: 'flat-handle-paper-bags',
    name: 'Flat Handle Paper Bags',
    url: '/printed-flat-handle-bags-ireland',
    category: 'Retail Packaging',
    description: 'Brown kraft flat handle paper bags with your logo. Four sizes, from 25 bags. Indicative prices change with ink use.',
    features: [
      'Durable flat paper handles for comfortable carrying',
      'Company blue and white color scheme',
      'Small, Medium, Large and XL brown kraft bags',
      'Digital CMYK printing with no setup or plate fees',
      'Pricing based on ink coverage and design complexity',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our flat handle paper bags combine style with functionality, making them perfect for retail, takeaway, and promotional use. The elegant flat handles provide comfort and durability, while the company blue and white design creates a professional, high-end appearance.\n\nAvailable in four brown kraft sizes: Small 190×80×250 mm, Medium 220×100×250 mm, Large 260×140×290 mm, and XL 320×240×320 mm.\n\nWe use advanced digital CMYK printing technology that eliminates the need for expensive printing plates andsetup costs. Unlike traditional printing methods, our digital process allows for unlimited color options with exceptional color accuracy and fine detail reproduction. The pricing is based on ink coverage and design complexity - larger designs and more elaborate graphics will use more ink and therefore cost more, but there are no hidden setup fees or minimum color charges. This creates a flexible and transparent pricing model perfect for both simple logo prints and complex, colorful designs.\n\nOur weekly delivery service ensures you never run out of essential packaging.',
    specifications: [
      { name: 'Material', value: 'Premium kraft paper (100-120gsm)' },
      { name: 'Handle Type', value: 'Flat paper' },
      { name: 'Color Scheme', value: 'White with company blue accents or brown with company blue accents' },
      { name: 'Size Options', value: 'Small 190×80×250 mm, Medium 220×100×250 mm, Large 260×140×290 mm, XL 320×240×320 mm' },
      { name: 'Lining Options', value: 'Standard or grease-proof lining' },
      { name: 'Print Method', value: 'Digital CMYK printing (no plates required)' },
      { name: 'Print Coverage', value: 'Full exterior custom printing with pricing based on ink coverage' },
      { name: 'Minimum Order', value: '25 bags' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/products/brown-flat-handle/hero.jpg',
      '/images/products/brown-flat-handle/large.jpg',
      '/images/products/brown-flat-handle/small.jpg',
      '/images/products/brown-flat-handle/medium.jpg',
      '/images/products/brown-flat-handle/xl.jpg',
      '/images/products/brown-flat-handle/design-ember.jpg',
      '/images/products/brown-flat-handle/print-both.jpg',
      '/images/products/flat-handle-bags/1.png',
      '/images/products/flat-handle-bags/2.png',
      '/images/products/flat-handle-bags/3.png',
      '/images/products/flat-handle-bags/4.png',
      '/images/products/flat-handle-bags/5.png',
      '/images/products/flat-handle-bags/6.png',
      '/images/products/flat-handle-bags/7.png'
    ],
    imageSrc: '/images/products/brown-flat-handle/hero.jpg',
    price: 'From €0.20 per unit',
    moq: 25,
    leadTime: '10-14 business days',
    weeklyDelivery: 'Our weekly delivery service provides a consistent supply of branded packaging materials tailored to your business needs. This service is especially valuable for retail and food businesses that require regular packaging without maintaining large storage areas. Our team tracks your usage patterns to optimize delivery quantities, ensuring you never run short while minimizing waste. This premium service elevates your professional image while streamlining operations.'
  },
  {
    id: 'twisted-handle-paper-bags',
    name: 'Twisted Handle Paper Bags',
    url: '/twisted-handle-paper-bags-ireland',
    category: 'Retail Packaging',
    description: 'Premium twisted handle paper bags with elegant design and exceptional durability, perfect for upscale retail packaging and branded shopping experiences. Available in three sizes with cost-effective digital printing.',
    features: [
      'Strong twisted paper handles for secure carrying',
      'Luxurious finish with premium paper quality',
      'Available in Small (8"×4.5"×10"), Medium (10"×5"×13"), and Large (12"×6"×15.5") sizes',
      'Digital CMYK printing with no setup or plate fees',
      'Pricing based on ink coverage and design complexity',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our twisted handle paper bags offer a stylish, upscale packaging solution that elevates your brand presentation. The distinctive twisted handles provide both visual elegance and superior functional strength for a premium shopping experience. The exceptionally sturdy construction ensures reliable performance even for heavier items, making these bags ideal for boutiques, gift shops, luxury retail, and high-end product launches.\n\nAvailable in three perfectly proportioned sizes to accommodate various products: Small (8"×4.5"×10"), Medium (10"×5"×13"), and Large (12"×6"×15.5"). Each size features a robust construction with reinforced bottoms to support substantial weight while maintaining an elegant appearance.\n\nWe use advanced digital CMYK printing technology that eliminates the need for expensive printing plates andsetup costs typically associated with traditional printing methods. Our digital process allows for unlimited color options with exceptional color accuracy and fine detail reproduction - perfect for complex logos, photographic elements, and intricate patterns. The pricing structure is transparent and based solely on ink coverage and design complexity - larger designs with more colors and elaborate details will use more ink and therefore cost more, but there are no hidden setup fees or minimum color charges.\n\nThis cost-effective approach means you can have fully customized, high-quality branded packaging without the high setup costs and minimum order quantities typically associated with premium retail packaging. Take advantage of our weekly delivery service to maintain a consistent supply without requiring extensive storage space.',
    specifications: [
      { name: 'Material', value: 'Premium kraft paper (130-170gsm)' },
      { name: 'Handle Type', value: 'Twisted paper with reinforced attachment' },
      { name: 'Color Options', value: 'Natural kraft, white, black, or custom colors available' },
      { name: 'Size Options', value: 'Small (8"×4.5"×10"), Medium (10"×5"×13"), Large (12"×6"×15.5")' },
      { name: 'Print Method', value: 'Digital CMYK printing (no plates required)' },
      { name: 'Print Coverage', value: 'Full exterior custom printing with pricing based on ink coverage' },
      { name: 'Minimum Order', value: '20 bags (sizes can be mixed)' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Special Features', value: 'Reinforced bottom, premium paper finish, sturdy construction' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/products/twisted-handle-bags/moss-mist.jpg',
      '/images/products/twisted-handle-bags/nest-nook.jpg',
      '/images/products/twisted-handle-bags/morning-crumb.jpg',
      '/images/products/twisted-handle-bags/olive-oak.jpg',
    ],
    imageSrc: '/images/products/twisted-handle-bags/moss-mist.jpg',
    price: 'Starting at €0.35 per unit',
    moq: 20,
    leadTime: '10-14 business days',
    applications: [
      'Luxury Retail & Boutiques',
      'Fashion & Apparel Stores',
      'Gift Shops & Jewelry Stores',
      'Cosmetics & Beauty Retail',
      'Premium Food & Confectionery',
      'Product Launches & Events',
      'Department Stores',
      'Museum & Gallery Shops'
    ],
    faq: [
      {
        question: 'Can I order different sizes in the same order?',
        answer: 'Yes, you can order a mix of sizes within the same order, provided you meet the minimum quantity requirement for each size variant.'
      },
      {
        question: 'How does your digital printing pricing work?',
        answer: 'Unlike traditional printing methods that require expensive setup and plate costs, our digital CMYK printing pricing is based solely on ink coverage and design complexity. Larger designs and more elaborate graphics will use more ink and therefore cost slightly more, but there are no hidden setup fees, plate costs, or minimum color charges. This creates a cost-effective solution for both simple logo prints and complex, colorful designs.'
      },
      {
        question: 'What printing options are available for these bags?',
        answer: 'We use digital CMYK printing which provides exceptional color reproduction, fine details, and photographic-quality images. Custom pantone color matching is also available for an additional fee.'
      },
      {
        question: 'How sturdy are the twisted handles?',
        answer: 'Our twisted handles are reinforced at attachment points and designed to support the weight of typical retail items. The Large size bags can comfortably hold items up to 5kg.'
      },
      {
        question: 'Are these bags eco-friendly?',
        answer: 'Yes, our twisted handle paper bags are made from sustainably sourced materials and are fully recyclable, biodegradable, and compostable.'
      },
      {
        question: 'Can I add special finishes to these bags?',
        answer: 'Yes, we offer options including spot UV, foil stamping, embossing, and matte or gloss lamination to enhance your design and create a truly premium finish.'
      }
    ],
    weeklyDelivery: 'Our premium weekly delivery service ensures your business always has the right amount of branded packaging on hand. We establish a consistent delivery schedule tailored to your specific needs, helping you maintain adequate inventory without requiring large storage areas. Our account managers monitor your usage patterns to recommend optimal order quantities, reducing waste and controlling costs. This reliable service enhances your professional image while simplifying operations.'
  },
  {
    id: 'luxury-paper-bags',
    name: 'Luxury Die-Cut Paper Bags',
    url: '/luxury-paper-bags-ireland',
    category: 'Retail Packaging',
    description: 'Die-cut printed paper bags with built-in handles and a clean finish — a sleek, modern packaging choice for brands, events and exhibitions across Ireland.',
    features: [
      'Unique design to help your brand stand out',
      'Ideal for promotional packaging, events, and exhibitions',
      'Fully customisable with your branding and print',
      'Die-cut integrated handles for a seamless, modern look',
      'Digital CMYK printing with no plate fees, from 20 bags'
    ],
    detailedDescription: 'Our die-cut printed paper bags are a sleek, modern option for brands that want something a bit different. With built-in handles and a clean finish, they\'re especially popular for events, exhibitions, and promotional packaging.\n\nThese custom printed paper bags are a great way to turn simple packaging into a walking advert — perfect for trade shows, product launches, and campaigns. They\'re strong, easy to carry, and available in a range of colours and finishes to match your brand.\n\nWhether you are a fashion label in Dublin, a boutique in Cork, a retailer in Galway, or a brand launching nationwide, our die-cut paper bags are fully customised with your branding and print — from 20 bags with nationwide delivery from our Ashbourne, Co. Meath production facility.',
    specifications: [
      { name: 'Material', value: 'Premium heavyweight paper stock (170-250gsm)' },
      { name: 'Handle Type', value: 'Integrated die-cut handle — no rope or twisted attachments' },
      { name: 'Color Options', value: 'Full CMYK plus custom Pantone colour matching' },
      { name: 'Print Method', value: 'Digital CMYK printing (no plates required)' },
      { name: 'Minimum Order', value: '20 bags' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Special Features', value: 'Die-cut seamless handles, reinforced base, premium luxury finish' },
      { name: 'Delivery Options', value: 'Nationwide delivery across Ireland, weekly scheduled delivery available' },
    ],
    images: [
      '/images/products/luxury-paper-bags/luxury-paper-bags-ireland-premium-die-cut.jpg',
      '/images/products/luxury-paper-bags/luxury-kraft-paper-bags-ireland-custom-printed.jpg',
      '/images/products/luxury-paper-bags/luxury-printed-paper-bags-ireland-navy-die-cut.jpg'
    ],
    imageSrc: '/images/products/luxury-paper-bags/luxury-paper-bags-ireland-premium-die-cut.jpg',
    price: 'Starting at €0.55 per unit',
    moq: 20,
    leadTime: '10-14 business days',
    applications: [
      'Luxury Fashion & Apparel Brands',
      'Boutiques & Concept Stores',
      'Jewellery & Watch Retailers',
      'Beauty & Cosmetics Brands',
      'Hotels & Hospitality',
      'Trade Shows & Exhibitions',
      'Product Launches & Corporate Events',
      'Premium Gifting & Department Stores'
    ],
    faq: [
      {
        question: 'What makes these different from standard printed paper bags?',
        answer: 'Our die-cut paper bags use an integrated handle cut directly from the bag rather than a rope or twisted attachment, giving a seamless, modern look. They are strong, easy to carry, and fully customisable with your branding and print.'
      },
      {
        question: 'What is the minimum order quantity?',
        answer: 'Luxury die-cut paper bags start from 20 bags.'
      },
      {
        question: 'How long does production take?',
        answer: 'Production typically takes 10-14 business days after artwork approval, with nationwide delivery across Ireland.'
      },
      {
        question: 'Do you deliver luxury paper bags nationwide in Ireland?',
        answer: 'Yes. We deliver to luxury brands, boutiques and retailers across Dublin, Cork, Galway, Limerick and every county in Ireland.'
      }
    ],
    weeklyDelivery: 'Our weekly delivery service keeps flagship stores, boutiques and hospitality brands stocked with premium branded packaging without the need for large on-site storage. A dedicated account manager tailors your delivery schedule and monitors usage to recommend the right order quantities, protecting your brand image while simplifying inventory management.'
  },
  {
    id: 'luxury-rope-handle-bags-ireland',
    name: 'Luxury Rope Handle Bags',
    url: '/luxury-rope-handle-bags-ireland',
    category: 'Retail Packaging',
    description: 'White kraft carrier bags with a cotton rope handle. 13 sizes, 1 colour, 2 colours or full colour, from 250 bags. Delivery to Ireland included.',
    features: [
      'Cotton rope handle, short or shoulder length',
      '18 rope colours, same price',
      '170gsm white kraft, with FSC at the same price',
      '1 colour, 2 colours or full colour print',
      'Optional gloss or matt lamination, foil, and closing ribbons',
      'From 250 bags, delivery to Ireland included',
    ],
    detailedDescription: 'Luxury rope handle bags are white kraft carrier bags with a cotton rope. The rope is about 50 cm, held in the hand, or about 80 cm so the bag sits on the shoulder. There are 18 rope colours, and the colour does not change the price.\n\nThe paper is 170gsm white kraft, or the same paper with FSC at the same price. Print is 1 colour, 2 colours, or full colour. Gloss and matt lamination are the same price as each other. Gold and silver foil are the same price as each other. Closing ribbons are glued on so the bag can be tied shut, and they are not the handle.\n\nThere are 13 sizes, from a small vertical bag to a wine bag and a wide shopper. The smallest order is 250 bags. The price is ex VAT and includes delivery to Ireland. A bigger bag or a larger quantity includes a higher delivery rate.',
    specifications: [
      { name: 'Material', value: '170gsm white kraft, or FSC white kraft at the same price' },
      { name: 'Handle', value: 'Cotton rope. Short, about 50 cm, or shoulder length, about 80 cm' },
      { name: 'Rope colours', value: '18 colours. The colour does not change the price' },
      { name: 'Sizes', value: '13 sizes, width × depth × height, from 15 × 8 × 20 cm to 54 × 14 × 45 cm' },
      { name: 'Print', value: '1 colour, 2 colours, or full colour' },
      { name: 'Finishes', value: 'Gloss or matt lamination, partial gloss, gold foil or silver foil' },
      { name: 'Closing ribbons', value: 'None, white or black. Not the handle' },
      { name: 'Minimum order', value: '250 bags' },
      { name: 'Delivery', value: 'Included to Ireland. Price is ex VAT' },
    ],
    images: ROPE_BAG_GALLERY.map((item) => item.src),
    imageSrc: ROPE_BAG_GALLERY[0]?.src || '',
    price: `From €${ropeBagFromPrice().toFixed(2)} ex VAT`,
    moq: 250,
    leadTime: 'Standard production. Delivery to Ireland is included in the price.',
    applications: [
      'Boutiques and fashion',
      'Gift shops',
      'Beauty and cosmetics',
      'Wine and hospitality',
    ],
  },
  {
    id: 'custom-printed-coffee-cups-ireland',
    name: 'Custom Printed Coffee Cups',
    url: '/custom-printed-coffee-cups-ireland',
    category: 'Food Packaging',
    description: 'High-quality custom printed coffee cups for cafés, coffee shops, restaurants, hotels and events across Ireland and Northern Ireland — low MOQ, logo printing and nationwide delivery.',
    features: [
      'Custom printed coffee cups with your logo or artwork',
      'Low minimum order quantities available',
      'Delivery throughout Ireland and Northern Ireland',
      'Multiple cup sizes, styles and finishes',
      'One-colour and full-colour printing options',
      'Premium food-safe materials',
      'Eco-friendly and recyclable options available',
    ],
    detailedDescription: 'PrintNPack supplies high-quality custom printed coffee cups to cafés, coffee shops, restaurants, hotels, events and takeaway businesses throughout Ireland and Northern Ireland. With low minimum order quantities available, businesses of every size can order professionally branded coffee cups without committing to excessively large volumes.\n\nOur bespoke coffee cups can be customised with your logo, brand colours, artwork and promotional messaging. Whether you run an independent Dublin café, a growing restaurant group, a mobile coffee business or a one-off event, we can help you create printed takeaway cups that make your brand more visible with every drink served.\n\nOur custom coffee cups are available in a range of popular sizes, styles and finishes suitable for coffee, tea, hot chocolate and other takeaway drinks. Each cup is produced using food-safe materials and designed to provide reliable heat retention, comfortable handling and dependable everyday performance.',
    specifications: [
      { name: 'Printing', value: 'One-colour logo and full-colour custom artwork' },
      { name: 'Sizes Available', value: 'Popular takeaway sizes — 8oz, 10oz, 12oz, 16oz and more' },
      { name: 'Material', value: 'Premium food-safe paper cups with reliable heat insulation' },
      { name: 'Finishes', value: 'Range of cup styles and finishes to match your branding' },
      { name: 'Eco Options', value: 'Eco-friendly and recyclable cup options available' },
      { name: 'Minimum Order', value: 'Low MOQ available — contact for quote' },
      { name: 'Delivery', value: 'Ireland and Northern Ireland — Dublin, Cork, Galway, Belfast & nationwide' },
    ],
    images: [
      '/images/products/custom-printed-coffee-cups/branded-coffee-cups-dublin-ireland-matte-black-gold.jpg',
      '/images/products/custom-printed-coffee-cups/custom-printed-coffee-cups-dublin-ireland-orange.jpg',
      '/images/products/custom-printed-coffee-cups/printed-takeaway-coffee-cups-dublin-kraft.jpg',
    ],
    imageSrc: '/images/products/custom-printed-coffee-cups/branded-coffee-cups-dublin-ireland-matte-black-gold.jpg',
    price: 'Contact for quote',
    applications: [
      'Cafés & Coffee Shops',
      'Restaurants & Takeaway',
      'Hotels & Hospitality',
      'Corporate Events & Exhibitions',
      'Mobile Coffee Businesses',
      'Pop-up Shops & Seasonal Promotions',
    ],
    faq: [
      {
        question: 'Where can I order branded coffee cups in Dublin and Ireland?',
        answer: 'PrintNPack supplies custom printed coffee cups to cafés, coffee shops, restaurants, hotels and events throughout Ireland and Northern Ireland. Send us your logo, preferred cup size and quantity for a tailored quote.',
      },
      {
        question: 'Do you offer low minimum order quantities?',
        answer: 'Yes. We offer low-MOQ custom printed coffee cups so smaller cafés, start-ups, pop-up shops and event organisers can order professionally branded takeaway cups without committing to excessively large volumes.',
      },
      {
        question: 'Do you deliver to Northern Ireland?',
        answer: 'Yes. We supply and deliver branded disposable coffee cups throughout the Republic of Ireland and Northern Ireland, including Belfast, Derry, Newry and surrounding areas.',
      },
      {
        question: 'What printing options are available?',
        answer: 'We offer one-colour logo printing and premium full-colour designs. Cups can be customised with your logo, brand colours, artwork and promotional messaging.',
      },
    ],
    weeklyDelivery: 'Our weekly delivery service keeps busy cafés and restaurants stocked with branded takeaway cups on a schedule that suits your operation — without the need for large on-site storage. A dedicated account manager monitors your usage and recommends optimal order quantities.'
  },
  {
    id: 'luxury-magnetic-closure-boxes-ireland',
    name: 'Luxury Magnetic Closure Boxes',
    url: '/luxury-magnetic-closure-boxes-ireland',
    category: 'Retail Packaging',
    description: 'Premium magnetic closure boxes in Ireland with concealed magnetic fastening and strong rigid construction — custom printed luxury gift packaging for retail, cosmetics, jewellery and corporate gifting.',
    features: [
      'Premium magnetic closure for a luxury unboxing experience',
      'Strong rigid construction for superior product protection',
      'Fully customisable sizes, colours, finishes and inserts',
      'Suitable for retail, gifting, cosmetics and corporate packaging',
      'Custom printed with your logo and brand artwork',
      'Foil stamping, embossing and spot UV finishes available',
    ],
    detailedDescription: 'PrintNPack supplies premium magnetic closure boxes in Ireland, designed to create an impressive and memorable unboxing experience. Featuring a concealed magnetic fastening and strong rigid construction, these luxury boxes combine excellent product protection with an elegant, high-end finish.\n\nIdeal for retail products, corporate gifts, cosmetics, jewellery, clothing and luxury gift packaging, our custom-printed magnetic boxes can be tailored to match your brand. Choose from bespoke sizes, colours, inserts and premium finishes, including foil stamping, embossing, spot UV and custom logo printing.\n\nElevate your product presentation with beautifully designed luxury magnetic boxes from PrintNPack Ireland.',
    specifications: [
      { name: 'Closure Type', value: 'Concealed magnetic fastening' },
      { name: 'Construction', value: 'Strong rigid board construction' },
      { name: 'Customisation', value: 'Bespoke sizes, colours, inserts and interior printing' },
      { name: 'Finish Options', value: 'Foil stamping, embossing, spot UV and custom logo printing' },
      { name: 'Applications', value: 'Retail, corporate gifts, cosmetics, jewellery, clothing and luxury gifting' },
      { name: 'Delivery', value: 'Nationwide across Ireland — Dublin, Cork, Galway & all counties' },
    ],
    images: [
      '/images/products/luxury-magnetic-closure-boxes/luxury-magnetic-closure-box-ireland-gold-foil.jpg',
      '/images/products/luxury-magnetic-closure-boxes/luxury-magnetic-closure-box-custom-printed-ireland-navy.jpg',
    ],
    imageSrc: '/images/products/luxury-magnetic-closure-boxes/luxury-magnetic-closure-box-ireland-gold-foil.jpg',
    price: 'Contact for quote',
    applications: [
      'Retail Products & E-commerce',
      'Corporate Gifts',
      'Cosmetics & Beauty Brands',
      'Jewellery & Watches',
      'Clothing & Fashion',
      'Luxury Gift Packaging',
    ],
    faq: [
      {
        question: 'What are magnetic closure boxes?',
        answer: 'Magnetic closure boxes are rigid luxury gift boxes with a concealed magnetic fastening that creates a seamless, premium opening experience with strong product protection.',
      },
      {
        question: 'What customisation options are available?',
        answer: 'Our magnetic boxes can be tailored with bespoke sizes, colours, inserts and premium finishes including foil stamping, embossing, spot UV and custom logo printing.',
      },
      {
        question: 'Do you deliver magnetic gift boxes nationwide in Ireland?',
        answer: 'Yes. PrintNPack delivers luxury magnetic closure boxes to Dublin, Cork, Galway, Limerick and every county in Ireland.',
      },
    ],
    weeklyDelivery: 'Our delivery service ensures retail brands and corporate clients receive premium magnetic closure boxes on schedule — with account management to support repeat orders and ongoing packaging requirements.'
  },
  {
    id: 'custom-printed-tissue-paper-ireland',
    name: 'Custom Printed Tissue Paper',
    url: '/custom-printed-tissue-paper-ireland',
    category: 'Retail Packaging',
    description: 'High-quality custom printed tissue paper in Ireland — branded logo tissue for ecommerce, boutiques, jewellery, cosmetics and luxury retail packaging with eco-friendly options.',
    features: [
      'Custom printed with your logo, pattern or artwork',
      'Creates a premium branded unboxing experience',
      'Lightweight protection for delicate products',
      'Available in a wide range of colours and print styles',
      'Recyclable and eco-friendly options available',
      'Ideal for ecommerce, retail, gifting and luxury packaging',
    ],
    detailedDescription: 'PrintNPack supplies high-quality custom printed tissue paper in Ireland, helping businesses protect their products while creating a polished and memorable unboxing experience. Printed with your logo, pattern or bespoke artwork, branded tissue paper adds a premium finishing touch to every order.\n\nOur personalised tissue paper is ideal for ecommerce stores, fashion boutiques, jewellery brands, cosmetics, gift shops, corporate gifting and luxury retail packaging. It can be used to wrap clothing, accessories, beauty products, gifts and other delicate items while keeping your packaging consistent with your brand identity.\n\nChoose from a wide selection of tissue paper colours and custom printing options to create packaging that complements your boxes, bags, stickers and ribbons. Whether you want a simple repeated logo or a fully bespoke pattern, PrintNPack can produce tissue paper tailored to your business. Eco-friendly and recyclable tissue paper options are also available for brands seeking more sustainable packaging solutions.',
    specifications: [
      { name: 'Printing', value: 'Logo, pattern or bespoke artwork — repeated logo or full custom design' },
      { name: 'Colour Options', value: 'Wide range of tissue paper colours available' },
      { name: 'Eco Options', value: 'Recyclable and eco-friendly tissue paper available' },
      { name: 'Applications', value: 'Ecommerce, fashion, jewellery, cosmetics, gifting and luxury retail' },
      { name: 'Delivery', value: 'Nationwide across Ireland — Dublin, Cork, Galway & all counties' },
    ],
    images: [
      '/images/products/custom-printed-tissue-paper/luxury-custom-printed-tissue-paper-black-gold-ireland.jpg',
      '/images/products/custom-printed-tissue-paper/custom-printed-tissue-paper-ireland-branded-pattern.jpg',
    ],
    imageSrc: '/images/products/custom-printed-tissue-paper/luxury-custom-printed-tissue-paper-black-gold-ireland.jpg',
    price: 'Contact for quote',
    applications: [
      'E-commerce & Online Retail',
      'Fashion Boutiques',
      'Jewellery Brands',
      'Cosmetics & Beauty',
      'Gift Shops',
      'Corporate Gifting',
    ],
    faq: [
      {
        question: 'What can branded tissue paper be used for?',
        answer: 'Personalised tissue paper wraps clothing, accessories, beauty products, gifts and delicate items while creating a premium branded unboxing experience for ecommerce, retail and luxury packaging.',
      },
      {
        question: 'What printing options are available?',
        answer: 'We offer custom printing with your logo, pattern or bespoke artwork — from a simple repeated logo to a fully bespoke pattern in a wide range of colours and print styles.',
      },
      {
        question: 'Are eco-friendly options available?',
        answer: 'Yes. Eco-friendly and recyclable tissue paper options are available for brands seeking more sustainable packaging solutions.',
      },
    ],
    weeklyDelivery: 'Our delivery service keeps ecommerce and retail brands stocked with branded tissue paper on a schedule that suits your operation — with account management for repeat orders.'
  },
  {
    id: 'printed-ribbon-ireland',
    name: 'Custom Printed Ribbon',
    url: '/printed-ribbon-ireland',
    category: 'Retail Packaging',
    description: 'Custom printed satin ribbon in Ireland. A roll from 100 metres, or pieces already cut to length. Widths from 10 mm to 100 mm, 28 colours, your logo in 1 to 4 colours. Delivery to Ireland included.',
    features: [
      'A roll, or pieces already cut',
      'Widths from 10 mm to 100 mm',
      '28 satin colours, same price',
      'No logo, or a logo in 1 to 4 colours',
      'Cut pieces in 10, 15, 20, 25 or 33 cm',
      'Straight, diagonal or notched end',
    ],
    detailedDescription: 'PrintNPack supplies custom printed satin ribbon in Ireland for bags, boxes, tissue and gifts. The ribbon is double-faced satin, shiny on both sides. Order a roll and cut the bows yourself, or order pieces that are already cut.\n\nA roll is 100, 200, 300, 500, 1,000 or 2,000 metres, wound 100 metres to a roll. Cut pieces are 10, 15, 20, 25 or 33 cm, from 300 pieces, with a straight, diagonal or notched end. Widths are 10, 15, 20, 25, 30, 40, 50 and 100 mm. There are 28 colours, and the colour does not change the price.\n\nPrint is no logo, or your logo in 1, 2, 3 or 4 colours. On a roll, 2 or more colours start at 300 metres. The price is ex VAT and includes delivery to Ireland.',
    specifications: [
      { name: 'Material', value: 'Double-faced satin, about 1 mm, shiny on both sides' },
      { name: 'Form', value: 'A roll, or pieces already cut' },
      { name: 'Widths', value: '10, 15, 20, 25, 30, 40, 50 and 100 mm' },
      { name: 'Colours', value: '28 satin colours. The colour does not change the price' },
      { name: 'Print', value: 'No logo, or a logo in 1, 2, 3 or 4 colours' },
      { name: 'Roll lengths', value: '100, 200, 300, 500, 1,000 or 2,000 metres, wound 100 metres to a roll' },
      { name: 'Cut lengths', value: '10, 15, 20, 25 or 33 cm' },
      { name: 'Cut quantity', value: '300, 500, 1,000 or 2,000 pieces' },
      { name: 'Cut end', value: 'Straight, diagonal or notch. The end does not change the price' },
      { name: 'Delivery', value: 'Included to Ireland. Price is ex VAT' },
    ],
    images: RIBBON_GALLERY.map((item) => item.src),
    imageSrc: RIBBON_GALLERY[0].src,
    price: `From €${ribbonFromPrice().toFixed(2)} ex VAT`,
    moq: '100 metres, or 300 cut pieces',
    leadTime: 'Standard production. Delivery to Ireland is included in the price.',
    applications: [
      'Gift wrapping',
      'Retail bags and boxes',
      'Ecommerce unboxing',
      'Corporate gifts',
    ],
  },
  {
    id: 'sos-grab-bags',
    name: 'SOS Grab Bags',
    category: 'Food Packaging',
    description: 'Versatile SOS (Stand-Up Square Bottom) bags with a sturdy design perfect for food service and retail packaging.',
    features: [
      'Self-opening square bottom design',
      'Kraft paper with custom printing options',
      'Available in medium and small sizes',
      'Optional grease-proof lining available',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our SOS (Stand-Up Square Bottom) grab bags are perfect for food service, bakeries, coffee shops, and retail. The convenient self-opening design with a square bottom allows the bag to stand upright when filled, making them ideal for takeaway food and coffee. Available in both medium and small sizes, with optional grease-proof lining for food applications. These bags can be fully customized with your branding while maintaining their functional design. Our weekly delivery service ensures you never run out of essential packaging.',
    specifications: [
      { name: 'Material', value: 'Food-grade kraft paper (80-100gsm)' },
      { name: 'Style', value: 'Self-opening square bottom' },
      { name: 'Color Scheme', value: 'Natural kraft with custom printing options' },
      { name: 'Size Options', value: 'Small (6"x3.5"x11"), Medium (8"x4.5"x13")' },
      { name: 'Lining Options', value: 'Standard or grease-proof lining' },
      { name: 'Print Quality', value: 'Up to 4-color offset or digital printing' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/products/sos-bags/1.png',
      '/images/products/sos-bags/2.png',
      '/images/products/sos-bags/3.png',
      '/images/products/sos-bags/4.png',
      '/images/products/sos-bags/5.png',
      '/images/products/sos-bags/6.png',
      '/images/products/sos-bags/7.png',
      '/images/products/sos-bags/8.png',
      '/images/products/sos-bags/9.png',
      '/images/products/sos-bags/10.png'
    ],
    imageSrc: '/images/products/sos-bags/1.png',
    price: 'Starting at €0.25 per unit',
    moq: 500,
    leadTime: '10-14 business days',
    weeklyDelivery: 'Our weekly delivery service is ideal for food service businesses that need a consistent supply of packaging. We establish a regular delivery schedule tailored to your needs, ensuring you always have sufficient stock without requiring large storage areas. Our account team monitors your usage patterns to optimize order quantities, helping you maintain efficiency and reduce costs. This reliable branded packaging service enhances your professional image while simplifying inventory management.'
  },
  {
    id: 'flat-paper-bags',
    name: 'Flat Paper Bags',
    category: 'Retail Packaging',
    hidden: true,
    description: 'Simple and effective flat paper bags in company blue and white designs, with or without grease-proof lining.',
    features: [
      'Clean, flat design without handles',
      'Company blue and white color options',
      'Available in medium and small sizes',
      'Optional grease-proof lining available',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our flat paper bags provide a clean, minimalist packaging solution for pharmaceuticals, bakeries, and retail. The simple design without handles offers a cost-effective option while maintaining a professional appearance. Available in company blue and white color schemes and in both medium and small sizes, with optional grease-proof lining for food applications. These bags can be fully customized with your branding through various printing techniques. Our weekly delivery service ensures a consistent supply tailored to your business needs.',
    specifications: [
      { name: 'Material', value: 'Kraft paper (70-100gsm)' },
      { name: 'Style', value: 'Flat bag without handles' },
      { name: 'Color Scheme', value: 'White with company blue accents or company blue with white accents' },
      { name: 'Size Options', value: 'Small (6"x2"x8"), Medium (8"x3"x10")' },
      { name: 'Lining Options', value: 'Standard or grease-proof lining' },
      { name: 'Print Quality', value: 'Up to 4-color offset or digital printing' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/hero/flat-paper-bag.svg',
      '/images/ifa/heroh/flat-paper.png'
    ],
    imageSrc: '/images/hero/flat-paper-bag.svg',
    price: 'Starting at €0.22 per unit',
    moq: 500,
    leadTime: '10-14 business days',
    weeklyDelivery: 'Our weekly delivery service provides a reliable supply of packaging materials customized to your specific business needs. This service is particularly valuable for businesses that require consistent packaging without maintaining large storage inventories. Our team tracks your usage patterns to optimize delivery quantities, ensuring you never run short while minimizing waste. This premium service elevates your professional image while streamlining operations.'
  },
  {
    id: 'eco-bagasse-burger-boxes',
    name: 'Bagasse Burger Box',
    category: 'Eco-Friendly Packaging',
    url: '/custom-burger-boxes-ireland',
    description: 'Sustainable bagasse burger boxes made from sugarcane fiber, perfect for eco-conscious food businesses seeking environmentally friendly packaging solutions.',
    features: [
      'Made from 100% biodegradable sugarcane fiber',
      'Microwave and freezer safe',
      'Oil and water resistant',
      'Sturdy design perfect for burgers and sandwiches',
      'Environmentally friendly alternative to plastic and foam containers',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our bagasse burger boxes offer an eco-friendly alternative to traditional packaging. Made from sugarcane fiber, a renewable resource and agricultural by-product, these boxes are 100% biodegradable and compostable. The natural design creates a clean, professional appearance while showcasing your environmental commitment. These versatile containers are specifically designed for burgers and sandwiches, providing excellent insulation and moisture resistance. They\'re oil and water resistant, microwave and freezer safe, and sturdy enough to hold even the largest gourmet burgers. Our weekly delivery service ensures your business maintains a consistent supply of sustainable packaging.',
    specifications: [
      { name: 'Material', value: 'Sugarcane fiber (bagasse)' },
      { name: 'Color', value: 'Natural white' },
      { name: 'Temperature Range', value: '-20°C to +120°C' },
      { name: 'Size', value: 'Suitable for standard and gourmet burgers' },
      { name: 'Features', value: 'Oil and water resistant, stackable, biodegradable' },
      { name: 'Sustainability', value: '100% biodegradable, compostable, made from renewable resources' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '7-10 business days' },
      { name: 'Customization', value: 'Custom printing available' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/products/bagasse-burger-box/1.png',
      '/images/products/bagasse-burger-box/2.png',
      '/images/products/bagasse-burger-box/3.png',
      '/images/products/bagasse-burger-box/4.png',
      '/images/products/bagasse-burger-box/5.png',
      '/images/products/bagasse-burger-box/6.png'
    ],
    imageSrc: '/images/products/bagasse-burger-box/1.png',
    price: 'Starting at €0.22 per unit',
    moq: 500,
    leadTime: '7-10 business days',
    weeklyDelivery: 'Our weekly delivery service is perfect for food service businesses that require a consistent supply of eco-friendly packaging. We establish a regular delivery schedule tailored to your needs, ensuring you always have sufficient stock without requiring large storage areas. Our account team monitors your usage patterns to optimize order quantities, helping you maintain efficiency and reduce costs. This reliable service of sustainable packaging enhances your green credentials while simplifying operations.'
  },
  {
    id: 'paper-bags',
    name: 'Paper Bags',
    category: 'Retail Packaging',
    hidden: true,
    description: 'Eco-friendly paper bags that elevate your brand and customer experience.',
    features: [
      'Sustainable kraft paper options',
      'Multiple handle types and designs',
      'Company blue and white color options',
      'Available in medium and small sizes',
      'Optional grease-proof lining available',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our eco-friendly paper bags are perfect for retail stores, restaurants, and promotional events. Made from durable kraft paper with various handle options, they provide reliable performance while showcasing your commitment to sustainability. Choose from flat handles, twisted handles, SOS designs, or flat bags without handles to suit your specific needs. Available in company blue and white color schemes and in both medium and small sizes, with optional grease-proof lining for food applications. Each bag can be fully customized with your branding through various printing techniques. Our weekly delivery service ensures you never run out of essential packaging.',
    specifications: [
      { name: 'Material', value: 'Kraft paper (70-130gsm depending on style)' },
      { name: 'Handle Types', value: 'Twisted paper, flat paper, no handles (SOS option available)' },
      { name: 'Color Scheme', value: 'White with company blue accents or company blue with white accents' },
      { name: 'Size Options', value: 'Small and Medium (dimensions vary by style)' },
      { name: 'Lining Options', value: 'Standard or grease-proof lining' },
      { name: 'Print Quality', value: 'Up to 4-color offset or digital printing' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Customization', value: 'Size, handles, printing, finish, reinforcements' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/hero/paper-bag.svg',
      '/images/ifa/heroh/bag.png'
    ],
    imageSrc: '/images/hero/paper-bag.svg',
    price: 'Starting at €0.25 per unit',
    moq: 500,
    leadTime: '10-14 business days',
    weeklyDelivery: 'Our weekly delivery service provides a consistent supply of branded packaging materials tailored to your business needs. This service is especially valuable for retail and food businesses that require regular packaging without maintaining large storage areas. Our team tracks your usage patterns to optimize delivery quantities, ensuring you never run short while minimizing waste. This premium service elevates your professional image while streamlining operations.',
    variants: [
      {
        name: 'Flat Handle Paper Bags',
        description: 'Premium paper bags with flat handles featuring company blue and white design elements for an elegant retail experience.',
        features: [
          'Durable flat paper handles for comfortable carrying',
          'Company blue and white color scheme',
          'Available in medium and small sizes',
          'Optional grease-proof lining available'
        ],
        imageSrc: '/images/hero/flat-handle-bag.svg'
      },
      {
        name: 'Twisted Handle Paper Bags',
        description: 'Elegant paper bags with twisted handles in company blue and white designs for upscale retail packaging.',
        features: [
          'Strong twisted paper handles for secure carrying',
          'Company blue and white color options',
          'Available in medium and small sizes',
          'Premium quality paper construction'
        ],
        imageSrc: '/images/hero/twisted-handle-bag.svg'
      },
      {
        name: 'SOS Grab Bags',
        description: 'Versatile SOS (Stand-Up Square Bottom) bags with company blue and white branding for food service and retail.',
        features: [
          'Self-opening square bottom design',
          'Company blue and white color options',
          'Available in medium and small sizes',
          'Optional grease-proof lining available'
        ],
        imageSrc: '/images/hero/sos-bag.svg'
      },
      {
        name: 'Flat Paper Bags',
        description: 'Simple and effective flat paper bags in company blue and white designs, with or without grease-proof lining.',
        features: [
          'Clean, flat design without handles',
          'Company blue and white color options',
          'Available in medium and small sizes',
          'Optional grease-proof lining available'
        ],
        imageSrc: '/images/hero/flat-paper-bag.svg'
      }
    ]
  },
  {
    id: 'burger-boxes',
    name: 'Burger Boxes',
    category: 'Food Packaging',
    hidden: true,
    description: 'Premium burger boxes designed to keep your burgers and sandwiches fresh and presentable.',
    features: [
      'Made from bagasse (sugarcane fiber)',
      'Oil and water resistant',
      'Microwave safe options',
      'Biodegradable and compostable',
      'Custom branding available'
    ],
    detailedDescription: 'Our sustainable burger boxes are designed for optimal food presentation and transportation. Made from eco-friendly materials including bagasse (sugarcane fiber), they offer excellent durability and insulation while being kind to the environment. The clamshell design keeps burgers secure, and ventilation features help maintain food quality by preventing sogginess.',
    specifications: [
      { name: 'Material', value: 'Bagasse (sugarcane fiber) or food-grade cardboard' },
      { name: 'Size Options', value: 'Small (4"), Medium (5"), Large (6")' },
      { name: 'Print Quality', value: 'Up to 4-color biodegradable inks' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '7-10 business days' },
      { name: 'Customization', value: 'Size, printing, inserts, ventilation' },
    ],
    images: [
      '/images/hero/burger-box.svg',
      '/images/ifa/heroh/burger.png'
    ],
    imageSrc: '/images/hero/burger-box.svg',
    price: 'Starting at €0.30 per unit',
    moq: 500,
    leadTime: '7-10 business days'
  },
  {
    id: 'napkins',
    name: 'Custom Napkins',
    category: 'Hospitality Products',
    hidden: true,
    url: '/custom-printed-napkins',
    description: 'Custom printed napkins in 10 × 10 cm cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm. From 25 napkins.',
    moq: 25,
    leadTime: 'Quoted with the order'
  },
  {
    id: 'custom-printed-flags-ireland',
    name: 'Custom Printed Flags',
    category: 'Flags',
    url: '/custom-printed-flags-ireland',
    description: 'High-quality custom printed flags in Ireland for businesses, GAA clubs, schools and events — vibrant full-colour sublimation printing, order from one flag, nationwide delivery.',
    features: [
      'Custom printed in any size',
      'Full-colour, single-sided sublimation printing',
      'Approximately 95% show-through on the reverse',
      'Durable and suitable for outdoor use',
      'Standard and recycled polyester options available',
      'Multiple finishing options including eyelets and pole sleeves',
      'Available to order from one flag',
    ],
    detailedDescription: 'Make your business, club or event stand out with high-quality custom printed flags from PrintNPack Ireland. Designed in any size and printed in vibrant full colour, our personalised flags are ideal for businesses, GAA clubs, cricket clubs, schools, community organisations, festivals, sporting events and promotional displays.\n\nOur standard flags are made from durable 110gsm polyester, with recycled polyester and mesh options also available. Each flag is printed using high-quality sublimation printing for bright, long-lasting colours. The material offers approximately 95% show-through, allowing your design to remain visible from the reverse side.\n\nChoose from a range of sizes, shapes and finishing options, including reinforced edges, eyelets and pole sleeves. Flags can be ordered from just one piece. For oversized flags, multiple printed sections can be professionally stitched together to create a bespoke solution. Please note: the flagpole is not included.',
    specifications: [
      { name: 'Material', value: 'Polyester 110gsm, recycled polyester 110gsm or mesh polyester 115gsm' },
      { name: 'Printing', value: 'Single-sided, full colour dye sublimation' },
      { name: 'Transparency', value: 'Approximately 95% show-through' },
      { name: 'Minimum Order', value: 'From one flag' },
      { name: 'Finishing Options', value: 'Eyelets, reinforced edges, pole sleeves and outrigger tunnels' },
      { name: 'Washing', value: 'Machine wash max 30°C; do not tumble dry' },
      { name: 'Outdoor Use', value: 'Suitable for rain; take indoors during very strong winds' },
      { name: 'Delivery', value: 'Nationwide across Ireland' },
    ],
    images: [
      '/images/products/custom-printed-flags/custom-printed-flags-ireland-gaa-club.jpg',
      '/images/products/custom-printed-flags/custom-printed-flags-ireland-cricket-club.jpg',
    ],
    imageSrc: '/images/products/custom-printed-flags/custom-printed-flags-ireland-gaa-club.jpg',
    price: 'Contact for quote',
    moq: 1,
    leadTime: 'Contact for lead time',
    applications: [
      'GAA Clubs & Sports Teams',
      'Cricket & Rugby Clubs',
      'Schools & Colleges',
      'Community Organisations',
      'Businesses & Retail',
      'Festivals & Events',
    ],
    faq: [
      {
        question: 'What is the minimum order for custom flags?',
        answer: 'Flags can be ordered from just one piece, suitable for individual clubs and small businesses.',
      },
      {
        question: 'Is the flagpole included?',
        answer: 'No. The flagpole is not included — we supply the custom printed flag only.',
      },
      {
        question: 'What materials are available?',
        answer: 'Polyester 110gsm, recycled polyester 110gsm and mesh polyester 115gsm, all printed with dye sublimation.',
      },
    ],
  },
  {
    id: 'beach-flags-ireland',
    name: 'Beach Flags Ireland',
    category: 'Flags',
    url: '/beach-flags-ireland',
    searchAliases: [
      'beach flag',
      'beach flags',
      'feather flag',
      'feather flags',
      'straight beach flag',
      'slanted beach flag',
      'hollow beach flag',
      'round beach flag',
      'square flag',
      'drop flag',
      'teardrop flag',
      'outdoor flag',
      'promotional beach flag',
      'beach flag pole',
    ],
    description:
      'Beach flags and feather flags in Ireland. Straight, slanted, hollow, round, square and drop flags. Flag only, or with a pole and bag. Delivery included. Ex VAT.',
    features: [
      'Straight, slanted, hollow, round, square and drop shapes',
      'Flag only, flag and pole, or flag, pole and bag',
      '110 gsm flag cloth or 115 gsm longlife',
      'White sleeve on the left',
      '1 to 10 flags in one run',
      'Delivery to Ireland included, ex VAT',
    ],
    detailedDescription:
      `A beach flag is a tall outdoor flag. The straight shape is also called a feather flag. PrintNPack prints straight, slanted, hollow, round, square and drop flags. Order the printed flag, the flag with its pole, or the flag with the pole and a carry bag. From €${beachFlagFromPrice().toFixed(2)} ex VAT for the smallest square flag on its own, with delivery to Ireland included. This is not a custom club flag made to your own size.`,
    specifications: [
      { name: 'Also called', value: 'Feather flag, drop flag, square flag' },
      { name: 'Shapes', value: 'Straight, slanted, hollow, round, square, drop' },
      { name: 'Kit', value: 'Flag only, flag and pole, or flag, pole and bag' },
      { name: 'Cloth', value: '110 gsm or 115 gsm longlife' },
      { name: 'Sleeve', value: 'White, on the left' },
      { name: 'Quantity', value: '1 to 10' },
      { name: 'Delivery', value: 'Included to Ireland, ex VAT' },
    ],
    images: [],
    imageSrc: '',
    price: `From €${beachFlagFromPrice().toFixed(2)} ex VAT`,
    moq: 1,
    leadTime: 'Included in the quoted delivery',
    applications: ['Shop fronts and forecourts', 'Events and promotions', 'Outdoor advertising'],
  },
  {
    id: 'fabric-banner-stands-ireland',
    name: 'Fabric Banner Stands Ireland',
    category: 'Banners, Stands and Frames',
    url: '/fabric-banner-stands-ireland',
    searchAliases: [
      'banner with frame',
      'banner with structure',
      'banner with stand',
      'stretch fabric display',
      'tension fabric display',
      'straight stretch stand',
      'media wall',
      'fabric backdrop',
      'exhibition backdrop',
      'pillowcase banner',
      'fabric display stand',
    ],
    description:
      'Fabric banner stands Ireland — also called a banner with frame, banner with structure or stretch fabric display. Printed graphic on a reusable aluminium frame. Sizes from 2.5 m to 6 m. Quote from Ashbourne.',
    features: [
      'Complete set: printed stretch fabric + aluminium frame, or graphic only',
      'No tools — typically up in about 15 minutes',
      'Single-sided or double-sided print',
      'Sizes 250×228 cm, 300×230 cm, 400×230 cm, 500×230 cm, 600×230 cm, or custom',
      'Lightweight, packs in a carry bag, reusable frame',
      'Indoor exhibitions, retail, conferences and receptions',
      '3–5 day turnaround, Ireland-wide delivery from Ashbourne',
    ],
    detailedDescription:
      'A fabric banner stand is a printed stretch fabric graphic pulled over a straight aluminium frame — the same product people search as banner with frame, banner with structure, tension fabric display, media wall or straight stretch stand. Order a complete kit or a replacement graphic for a frame you already own. Single or double sided. Delivery nationwide from Ashbourne, Co. Meath.',
    specifications: [
      { name: 'Also called', value: 'Banner with frame, banner with structure, stretch fabric display, tension fabric stand, media wall, fabric backdrop' },
      { name: 'Kit', value: 'Complete set (frame + graphic) or graphic only' },
      { name: 'Print', value: 'Single-sided or double-sided dye sublimation' },
      { name: 'Standard sizes', value: '250×228 cm, 300×230 cm, 400×230 cm, 500×230 cm, 600×230 cm' },
      { name: 'Custom size', value: 'Quoted on request' },
      { name: 'Setup', value: 'No tools, typically under 15 minutes' },
      { name: 'Use', value: 'Indoor exhibitions, trade stands, retail, conferences' },
      { name: 'Included', value: 'Carry bag with complete set' },
      { name: 'Minimum order', value: '1 unit' },
      { name: 'Production time', value: '3–5 business days after proof' },
      { name: 'Delivery', value: 'Nationwide Ireland from Ashbourne, Co. Meath' },
    ],
    images: [
      '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-exhibition-media-wall.jpg',
      '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-banner-with-frame.jpg',
      '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-conference-backdrop.jpg',
      '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-stretch-fabric-display.jpg',
    ],
    imageAlts: [
      'Fabric banner stand Ireland — exhibition media wall, stretch fabric on an aluminium frame',
      'Banner with frame Ireland — fabric banner stand for a coffee brand exhibition',
      'Conference backdrop Ireland — fabric media wall banner with structure',
      'Stretch fabric display Ireland — fabric banner stand photo wall for events',
    ],
    imageSrc: '/images/banners/fabric-banner-stands/fabric-banner-stand-ireland-exhibition-media-wall.jpg',
    price: 'Contact for quote',
    moq: 1,
    leadTime: '3-5 business days',
    applications: [
      'Exhibition stands and trade shows',
      'Retail and reception branding',
      'Conference and AGM backdrops',
      'Photo walls and media walls',
      'Hotel and event lobbies',
    ],
  },
  {
    id: 'curved-banner-stands-ireland',
    name: 'Curved Banner Stands Ireland',
    category: 'Banners, Stands and Frames',
    url: '/curved-banner-stands-ireland',
    searchAliases: [
      'curved stretch stand',
      'curved banner with stand',
      'curved fabric display',
      'curved media wall',
      'curved exhibition backdrop',
      'curved tension fabric',
      'curved fabric banner stand',
      'curved photo backdrop',
      'curved display stand',
    ],
    description:
      'Curved banner stands Ireland — also called a curved stretch stand or curved banner with stand. Lightweight stretch fabric on a curved aluminium frame. 3–5 m wide. Quote from Ashbourne.',
    features: [
      'Complete set: printed stretch fabric + curved aluminium frame, or print only',
      'Assembles in about 10 minutes, no tools',
      'Single-sided or double-sided print',
      'Sizes 300×230 cm, 400×230 cm, 500×230 cm, or custom',
      'Fabric folds without creases, carry bag included',
      'Indoor exhibitions, events and photo walls',
      '3–5 day turnaround, Ireland-wide delivery from Ashbourne',
    ],
    detailedDescription:
      'A curved banner stand is a printed stretch fabric wall on a curved aluminium frame — the same product people search as curved stretch stand, curved banner with stand, curved media wall or curved exhibition backdrop. The curve wraps your brand around the stand so it reads from more angles than a straight fabric wall. Order a complete kit or a replacement print if you already have the frame. Single or double sided. Delivery nationwide from Ashbourne, Co. Meath.',
    specifications: [
      { name: 'Also called', value: 'Curved stretch stand, curved banner with stand, curved media wall, curved fabric display' },
      { name: 'Kit', value: 'Complete set (frame + graphic) or print only' },
      { name: 'Print', value: 'Single-sided or double-sided dye sublimation' },
      { name: 'Standard sizes', value: '300×230 cm, 400×230 cm, 500×230 cm' },
      { name: 'Custom size', value: 'Quoted on request' },
      { name: 'Setup', value: 'No tools, typically under 10 minutes' },
      { name: 'Fabric', value: 'Stretch fabric — folds without creases' },
      { name: 'Use', value: 'Indoor exhibitions, events, photo walls' },
      { name: 'Included', value: 'Carry bag with complete set' },
      { name: 'Minimum order', value: '1 unit' },
      { name: 'Production time', value: '3–5 business days after proof' },
      { name: 'Delivery', value: 'Nationwide Ireland from Ashbourne, Co. Meath' },
    ],
    images: [
      '/images/banners/curved-banner-stands/curved-banner-stand-ireland-curved-stretch-stand.jpg',
      '/images/banners/curved-banner-stands/curved-banner-stand-ireland-curved-media-wall.jpg',
    ],
    imageAlts: [
      'Curved banner stand Ireland — curved stretch stand with printed fabric on a frame',
      'Curved media wall Ireland — zipped stretch fabric curved banner with stand',
    ],
    imageSrc: '/images/banners/curved-banner-stands/curved-banner-stand-ireland-curved-stretch-stand.jpg',
    price: 'Contact for quote',
    moq: 1,
    leadTime: '3-5 business days',
    applications: [
      'Exhibition stands and trade shows',
      'Event and conference backdrops',
      'Photo walls and curved media walls',
      'Retail and launch activations',
    ],
  },
  exhibitionCatalogProduct(),
  {
    id: 'pop-up-walls-ireland',
    name: 'Best Pop-up Display Stands Ireland',
    category: 'Banners, Stands and Frames',
    url: '/pop-up-walls-ireland',
    searchAliases: [
      'pop-up display stand',
      'pop up display stand',
      'pop-up wall',
      'pop up wall',
      'pop-up stand',
      'pop up stand',
      'exhibition pop-up',
      'exhibition backwall',
      'fabric pop-up stand',
      'straight pop-up wall',
      'curved pop-up display',
      'led pop-up display',
      'backlit pop-up stand',
      'best pop-up display stands Ireland',
      'most affordable pop-up stands Ireland',
    ],
    description:
      'The best pop-up display stands in Ireland, and the most affordable. Folding pop-up wall, straight or curved, full stand or fabric only. Delivery included. Ex VAT.',
    features: [
      'Full stand, or fabric only for a frame you already have',
      'Straight sizes from 151 × 224 cm to 445 × 224 cm',
      'One curved size, 233 × 224 cm, front print only',
      'Front only or front and back on straight walls',
      'Optional LED on backlit fabric',
      'Optional foot plate and blockout cloth',
      'Delivery to Ireland included, ex VAT',
    ],
    detailedDescription:
      'PrintNPack makes the best pop-up display stands in Ireland, and the most affordable. A pop-up wall is a folding exhibition frame with a printed fabric panel — the same product people search as pop-up stand or exhibition backwall. Order a complete stand or a replacement fabric. Straight or curved. Optional LED. Delivery nationwide from Ashbourne, Co. Meath is included.',
    specifications: [
      { name: 'Also called', value: 'Pop-up wall, pop-up stand, exhibition backwall, fabric pop-up stand' },
      { name: 'Kit', value: 'Full stand or fabric only' },
      { name: 'Print', value: 'Front only, or front and back on straight walls' },
      { name: 'Straight sizes', value: '151×224, 224×224, 298×224, 298×298, 371×224, 371×298, 445×224 cm' },
      { name: 'Curved size', value: '233×224 cm, 57 cm deep, front only' },
      { name: 'Lighting', value: 'None, or LED on backlit fabric' },
      { name: 'Minimum order', value: '1' },
      { name: 'Delivery', value: 'Included to Ireland, ex VAT' },
    ],
    images: POPUP_WALL_GALLERY.map((item) => item.src),
    imageSrc: POPUP_WALL_GALLERY[0].src,
    price: 'From €511.65 ex VAT',
    moq: 1,
    leadTime: 'Included in the quoted delivery',
    applications: [
      'Exhibition stands and trade shows',
      'Conference and presentation backdrops',
      'Photo walls',
      'Retail and launch events',
    ],
  },
  ...zipperCatalogProducts(),
  {
    id: 'freestanding-led-frames-ireland',
    name: 'Freestanding LED Frames Ireland',
    category: 'Banners, Stands and Frames',
    url: '/freestanding-led-frames-ireland',
    searchAliases: [
      'freestanding LED frame',
      'free standing LED frame',
      'LED lightbox frame',
      'double-sided LED frame',
      'double sided LED frame',
      'illuminated display frame',
      'edge-lit display frame',
      'edge lit frame',
    ],
    description:
      'Freestanding double-sided LED frames in Ireland. 80, 150 or 200 cm wide, aluminium, black or white, flat feet or wheels. Unprinted. Delivery included. Ex VAT.',
    features: [
      'Double-sided edge-lit frame, supplied unprinted',
      'Sizes 80 × 200, 150 × 200 and 200 × 200 cm',
      '120 mm or 160 mm deep',
      'Aluminium, black or white',
      'Flat feet or wheels',
      'Bright white 6500K light and a 2 m black cable',
      'Delivery to Ireland included, ex VAT',
    ],
    detailedDescription:
      'A freestanding LED frame is a rigid double-sided lightbox that stands on its own. PrintNPack supplies it unprinted, as a construction kit, in three widths. Choose the depth, the frame colour, and flat feet or wheels. Delivery nationwide from Ashbourne, Co. Meath is included. This is not a pop-up wall and not a stretch fabric banner stand.',
    specifications: [
      { name: 'Also called', value: 'LED lightbox frame, illuminated display frame, edge-lit frame' },
      { name: 'Sizes', value: '80×200, 150×200, 200×200 cm' },
      { name: 'Depth', value: '120 mm or 160 mm, both double-sided' },
      { name: 'Colour', value: 'Aluminium, black or white' },
      { name: 'Base', value: 'Flat feet or wheels' },
      { name: 'Light', value: 'Edge-lit, bright white 6500K' },
      { name: 'Print', value: 'Unprinted. A graphic is not included' },
      { name: 'Minimum order', value: '1' },
      { name: 'Delivery', value: 'Included to Ireland, ex VAT' },
    ],
    images: LED_FRAME_GALLERY.map((item) => item.src),
    imageSrc: LED_FRAME_GALLERY[0]?.src || '',
    imageFit: 'contain',
    price: `From €${ledFrameFromPrice().toFixed(2)} ex VAT`,
    moq: 1,
    leadTime: 'Included in the quoted delivery',
    applications: [
      'Exhibition aisles and reception desks',
      'Retail lightboxes',
      'Double-sided illuminated displays',
    ],
  },
  {
    id: 'inhaker-stands-ireland',
    name: 'Exhibition Walls Ireland',
    category: 'Banners, Stands and Frames',
    url: '/inhaker-stands-ireland',
    searchAliases: [
      'inhaker stand',
      'inhaker exhibition stand',
      'inhaker panel',
      'hook-in display stand',
      'hook in display',
      'hook-in exhibition panel',
      'modular exhibition stand',
      'reboard display panel',
      're-board display',
      'forex display panel',
      'trade show panel wall',
      'freestanding exhibition panel',
      'exhibition wall',
      'printed exhibition wall',
      'rigid exhibition wall',
      'display wall',
      'trade show wall',
      'booth wall',
      'modular panel wall',
      'printed display panel',
      'exhibition panel',
    ],
    description:
      'Printed exhibition walls in Ireland, also called an inhaker stand, a display wall or a trade show wall. Rigid 88 cm panels in Re-board or Forex. Delivery included. Ex VAT.',
    features: [
      'Hook-in printed exhibition panel',
      'Sizes 88 × 195, 88 × 247.5 and 88 × 300 cm',
      '10 mm Re-board or 10 mm Forex',
      'Front only or both sides',
      '1 to 10 panels in one run',
      'Delivery to Ireland included, ex VAT',
    ],
    detailedDescription:
      `A printed exhibition wall is a rigid panel that hooks into upright posts. The trade name is an inhaker stand. People also search display wall, trade show wall, booth wall, modular panel wall and exhibition panel. PrintNPack prices the printed panel: 88 cm wide, in three heights, on 10 mm Re-board or Forex, front only or both sides. From €${inhakerFromPrice().toFixed(2)} ex VAT for one 88 × 195 cm Re-board panel printed on the front, with delivery to Ireland included. Posts and foot plates are not included. This is not a folding pop-up wall, not a stretch fabric banner stand, and not a freestanding LED frame.`,
    specifications: [
      { name: 'Also called', value: 'Exhibition wall, display wall, trade show wall, booth wall, inhaker stand' },
      { name: 'Sizes', value: '88×195, 88×247.5, 88×300 cm' },
      { name: 'Material', value: '10 mm Re-board or 10 mm Forex' },
      { name: 'Print', value: 'Front only or both sides' },
      { name: 'Panels', value: '1 to 10' },
      { name: 'Hardware', value: 'Posts and foot plates are not included' },
      { name: 'Minimum order', value: '1 panel' },
      { name: 'Delivery', value: 'Included to Ireland, ex VAT' },
    ],
    images: INHAKER_GALLERY.map((item) => item.src),
    imageSrc: INHAKER_GALLERY[0].src,
    imageFit: 'contain',
    price: `From €${inhakerFromPrice().toFixed(2)} ex VAT`,
    moq: 1,
    leadTime: 'Included in the quoted delivery',
    applications: [
      'Trade show panel walls',
      'Modular exhibition stands',
      'Retail and event displays',
    ],
  },
  {
    id: 'roll-up-banner-stands',
    name: 'Roll-Up Banner Stands',
    category: 'Banners, Stands and Frames',
    url: '/roll-up-banners-ireland',
    description: 'Professional roll-up banner stands that create instant impact for exhibitions, retail displays, and presentations.',
    features: [
      'Premium quality portable display system',
      'Available in multiple sizes and styles',
      'Lightweight aluminum cassette mechanism',
      'High-resolution graphics printing',
      'Includes carry case for easy transportation',
      'Quick 60-second setup with no tools required'
    ],
    detailedDescription: 'Our roll-up banner stands provide the perfect portable marketing solution for businesses that need to make an impact at trade shows, retail environments, or promotional events. Each stand features a premium quality aluminum cassette base with an integrated roller mechanism that protects your graphics when not in use and allows for effortless setup in under 60 seconds. The high-resolution printed graphics are produced on anti-curl, anti-glare material that ensures your message looks professional from every angle.\n\nEvery roll-up banner comes complete with a padded carry case for easy transportation and storage between events. The lightweight yet stable design makes these stands ideal for frequent use, with the graphic panel easily retracted into the base to prevent damage. Choose from our economy, standard, or premium models depending on your usage requirements and budget, with each option providing excellent value and visual impact.',
    specifications: [
      { name: 'Standard Sizes', value: '85cm × 200cm (standard), 80cm × 200cm (economy), 100cm × 200cm (wide), Desktop (A4/A3)' },
      { name: 'Base Material', value: 'Aluminum cassette with protective end caps' },
      { name: 'Pole System', value: 'Telescopic aluminum support pole (premium), Single aluminum pole (standard), Two-part pole (economy)' },
      { name: 'Graphic Material', value: 'Anti-curl, anti-glare banner film with UV-resistant inks' },
      { name: 'Print Resolution', value: 'Up to 1440dpi for photographic quality' },
      { name: 'Setup Time', value: 'Under 60 seconds, no tools required' },
      { name: 'Included Accessories', value: 'Padded carry case, assembly instructions' },
      { name: 'Weight', value: '2.5kg - 4kg depending on model and size' },
      { name: 'Warranty', value: '1-year warranty on hardware (premium models feature extended 5-year warranty)' },
      { name: 'Production Time', value: '2-3 business days standard (rush service available)' },
    ],
    applications: [
      'Trade show and exhibition displays',
      'Retail point-of-sale promotions',
      'Conference and event signage',
      'Corporate reception areas',
      'Sales presentations and pitches',
      'Lecture and training backgrounds',
      'Pop-up shops and temporary displays',
      'Product launches and demonstrations'
    ],
    models: [
      {
        name: 'Economy Roll-Up',
        description: 'Cost-effective solution for short-term or infrequent use',
        features: [
          'Lightweight aluminum base',
          'Two-part supporting pole',
          'Standard 80cm × 200cm graphic area',
          'Basic carry bag included'
        ],
        recommendedFor: 'One-time events, budget-conscious campaigns, indoor use only'
      },
      {
        name: 'Standard Roll-Up',
        description: 'Our most popular model, balancing quality and value',
        features: [
          'Medium-weight aluminum cassette',
          'Single supporting pole with internal bungee',
          '85cm × 200cm graphic area',
          'Padded carry case included',
          'Adjustable feet for stability'
        ],
        recommendedFor: 'Regular exhibitors, retail environments, promotional campaigns'
      },
      {
        name: 'Premium Roll-Up',
        description: 'Professional-grade display for frequent or long-term use',
        features: [
          'Heavy-duty aluminum cassette with chrome end caps',
          'Telescopic pole for adjustable height',
          '85cm or 100cm width options',
          'Premium padded carry case',
          'Tensioning system for perfect graphic display',
          '5-year hardware warranty'
        ],
        recommendedFor: 'Corporate environments, frequent exhibitors, premium brands'
      },
      {
        name: 'Desktop Roll-Up',
        description: 'Compact counter-top display for reception areas and point-of-sale',
        features: [
          'A4 or A3 size options',
          'Miniature aluminum cassette',
          'Lightweight supporting pole',
          'Protective sleeve included'
        ],
        recommendedFor: 'Counter displays, product information, reception desks'
      }
    ],
    images: [
      '/images/ifa/heroh/rollup/1.png',
      '/images/ifa/heroh/rollup/2.png',
      '/images/ifa/heroh/rollup/3.png',
      '/images/ifa/heroh/rollup/4.png',
      '/images/ifa/heroh/rollup/5.png',
      '/images/ifa/heroh/rollup/6.png'
    ],
    imageSrc: '/images/ifa/heroh/rollup/1.png',
    price: 'From €80',
    quoteRequired: true,
    leadTime: '2-3 business days standard',
    faq: [
      {
        question: 'How long do the graphics last?',
        answer: 'Our roll-up banner graphics are printed with UV-resistant inks on premium anti-curl material. With proper care, indoor displays typically last 3-5 years without significant fading or deterioration.'
      },
      {
        question: 'Can I replace just the graphic on my existing stand?',
        answer: 'Yes, we can produce replacement graphics for most standard roll-up banner stands. Simply provide the exact dimensions of your existing hardware, and we\'ll create a new graphic panel that fits perfectly.'
      },
      {
        question: 'Are your roll-up banners suitable for outdoor use?',
        answer: 'Our standard roll-up banners are designed for indoor use. For outdoor applications, we recommend our outdoor banner displays that feature weather-resistant materials and sturdier bases.'
      },
      {
        question: 'What file format do you need for printing?',
        answer: 'For best results, please provide high-resolution PDF, AI, or EPS files with fonts converted to outlines. Images should be at least 150dpi at final print size. We also accept PSD, TIFF, and JPEG files.'
      },
      {
        question: 'Do you offer design services if I don\'t have artwork?',
        answer: 'Yes, our professional design team can create impactful banner designs for you. Just let us know your requirements, branding guidelines, and key messages, and we\'ll develop eye-catching visuals that achieve your objectives.'
      }
    ],
    testimonials: [
      {
        quote: 'The premium roll-up banners we ordered were outstanding quality and made a real impression at our annual conference. Setup was literally under a minute!',
        author: 'Marketing Director, Tech Solutions Ltd'
      },
      {
        quote: 'We use the desktop roll-ups at our reception desk to highlight our services. They look professional and have helped increase our upselling opportunities.',
        author: 'Office Manager, Wellness Clinic'
      },
      {
        quote: 'For our exhibition program, we ordered 15 standard roll-ups and have been impressed with their durability. Two years of regular use and they still look brand new.',
        author: 'Events Coordinator, Manufacturing Association'
      }
    ]
  },
  {
    id: 'extra-wide-roll-up-banners',
    name: 'Extra Wide Roll Up Banners',
    category: 'Banners, Stands and Frames',
    url: '/extra-wide-roll-up-banners-ireland',
    description: '200 cm extra-wide XL roller banners up to 3 metres high — UV print on Airtex 330 with Silver XL stand. Delivery across Ireland, Northern Ireland, UK and EU.',
    features: [
      '200 cm extra-wide format — XL, XXL and XXXL',
      'Heights up to 3 metres (200 × 300 cm)',
      'Wrinkle-free, scratch-resistant Airtex 330',
      'Single-sided UV full-colour print',
      'Silver XL heavy-duty aluminium stand',
      'Carry bag included — B1 fire certified indoor use',
      'Order from 1 piece with nationwide Ireland delivery'
    ],
    detailedDescription: 'Attract attention at events and exhibitions with extra wide roll up banners from PrintNPack. At 200 cm wide and up to 3 metres tall, these XL roller banners dominate exhibition halls, retail atriums and corporate reception areas — far beyond a standard 85 cm pull-up display.\n\nChoose XL (200×200 cm), XXL (200×250 cm) or XXXL (200×300 cm). All sizes print UV full colour on wrinkle-free Airtex 330, include a Silver XL stand and carry bag, and are B1 fire certified for indoor venues. No minimum order — from 1 piece with delivery across Ireland.',
    specifications: [
      { name: 'Sizes', value: 'XL 200×200 cm, XXL 200×250 cm, XXXL 200×300 cm' },
      { name: 'Material', value: 'Airtex 330 — wrinkle-free, scratch-resistant' },
      { name: 'Print', value: 'Single-sided UV, full colour' },
      { name: 'Base', value: 'Silver XL aluminium stand (heavy duty)' },
      { name: 'Min. Order', value: 'From 1 piece' },
      { name: 'Fire Certificate', value: 'B1 certified (indoor use only)' },
      { name: 'Weight', value: 'Approx. 14 kg per unit' },
      { name: 'Included', value: 'Carry bag and assembly guide' },
      { name: 'Delivery', value: 'Nationwide Ireland from Ashbourne, Co. Meath' }
    ],
    images: [
      '/ifa/product/extra-wide-rollup/hero-standout-3m.jpg',
      '/ifa/product/extra-wide-rollup/hero-standout-detail.jpg'
    ],
    imageSrc: '/ifa/product/extra-wide-rollup/hero-standout-3m.jpg',
    price: 'From €398.96',
    quoteRequired: true,
    leadTime: 'Nationwide delivery'
  },
  {
    id: 'vinyl-banners',
    name: 'Vinyl Banners',
    category: 'Banners, Stands and Frames',
    url: '/vinyl-banners',
    description: 'High-impact vinyl banners for indoor and outdoor advertising that command attention and withstand the elements.',
    features: [
      'Premium quality 440gsm/510gsm vinyl material',
      'Vibrant, fade-resistant UV printing',
      'Indoor and outdoor durable options',
      'Custom sizes up to 5m wide',
      'Reinforced hems and eyelets standard',
      'Wind-slits option for outdoor longevity'
    ],
    detailedDescription: 'Our premium vinyl banners deliver maximum visual impact for your advertising and promotional campaigns, whether indoors or outdoors. Printed on high-quality, weather-resistant materials using state-of-the-art UV printing technology, these banners produce vibrant colors and sharp details that capture attention from a distance.\n\nEach banner is crafted with reinforced edges and robust metal eyelets placed approximately every 50cm to ensure secure installation and longevity even in challenging conditions. For outdoor applications, we recommend our wind-slit option that allows air to pass through the banner, reducing wind pressure and extending the banner\'s lifespan. Available in standard sizes or completely customized to your exact specifications, our vinyl banners provide a cost-effective, high-impact marketing solution for events, storefronts, construction sites, and promotional campaigns.',
    specifications: [
      { name: 'Standard Materials', value: '440gsm PVC vinyl (standard), 510gsm PVC vinyl (premium/outdoor)' },
      { name: 'Common Sizes', value: '2\'×4\', 3\'×6\', 4\'×8\', 5\'×10\', 2\'×6\', Custom sizes up to 5m wide' },
      { name: 'Finishing Options', value: 'Hemmed edges, reinforced eyelets, pole pockets, rope/bungee cords, wind slits' },
      { name: 'Print Technology', value: 'UV-resistant, eco-solvent or latex printing with up to 1440dpi resolution' },
      { name: 'Weather Resistance', value: 'Waterproof, UV-resistant, -20°C to +70°C temperature tolerance' },
      { name: 'Expected Lifespan', value: '2-3 years outdoor, 5+ years indoor with proper care and installation' },
      { name: 'Turnaround Time', value: '24-48 hour rush service available, standard 3-5 business days' },
      { name: 'Minimum Order', value: 'No minimum - single banner printing available' },
      { name: 'Color Options', value: 'Full CMYK color printing, unlimited colors at no extra cost' },
      { name: 'Design Service', value: 'Professional design assistance available (additional fee may apply)' }
    ],
    applications: [
      'Retail storefronts and grand openings',
      'Trade shows and exhibition displays',
      'Sporting events and tournaments',
      'Construction site branding and information',
      'Outdoor advertising campaigns',
      'Festival and event promotion',
      'Election campaigns and political advertising',
      'Educational institutions and campus events'
    ],
    models: [
      {
        name: 'Standard Indoor Vinyl',
        description: 'Cost-effective solution for interior displays and short-term promotions',
        features: [
          '440gsm smooth PVC vinyl',
          'Hemmed edges with eyelets every 50cm',
          'Full-color, high-resolution printing',
          'Matte or gloss finish options'
        ],
        recommendedFor: 'Indoor events, retail displays, short-term promotions, trade shows'
      },
      {
        name: 'Premium Outdoor Vinyl',
        description: 'Heavy-duty option designed to withstand challenging weather conditions',
        features: [
          '510gsm reinforced PVC vinyl',
          'Double-stitched hems for extra durability',
          'Wind slits available for high-wind areas',
          'UV-resistant inks for vibrant, fade-resistant colors',
          'Reinforced corner patches for high-stress points'
        ],
        recommendedFor: 'Long-term outdoor advertising, construction sites, sports facilities, building wraps'
      },
      {
        name: 'Mesh Vinyl Banner',
        description: 'Specialized perforated vinyl allowing wind to pass through naturally',
        features: [
          '270gsm-350gsm mesh PVC material with 20-40% air flow',
          'Perfect for windy locations without requiring wind slits',
          'Reduced wind load on mounting structures',
          'UV-resistant printing with approximately 80% color density'
        ],
        recommendedFor: 'Fence wraps, building facades, scaffolding covers, exposed locations with high wind'
      },
      {
        name: 'Double-Sided Vinyl Banner',
        description: 'Two-sided printing for maximum visibility from multiple viewing angles',
        features: [
          '650gsm blackout vinyl material',
          'Block-out layer prevents image show-through',
          'Different or identical designs on each side',
          'Premium edge finishing with heavy-duty eyelets'
        ],
        recommendedFor: 'Street lamp posts, hanging displays, trade show booth dividers, retail environments'
      }
    ],
    images: [
      '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp',
      '/ifa/product/banner/20221019_184310980133_d01bb8_Real-Estate.webp',
      '/ifa/product/banner/20221019_184301869688_fcc9a6_Automobiles.webp',
      '/ifa/product/banner/1666183881.webp',
      '/ifa/product/banner/pvc-banner-media-500x500.webp',
      '/ifa/product/banner/1649557756.webp'
    ],
    imageSrc: '/ifa/product/banner/20221019_184306722822_e66498_Promo-banner.webp',
    price: 'Request for Quote',
    quoteRequired: true,
    leadTime: '3-5 business days standard (rush service available)',
    faq: [
      {
        question: 'How long will my vinyl banner last outdoors?',
        answer: 'With proper installation and care, our premium outdoor vinyl banners typically last 2-3 years in outdoor conditions. Factors affecting lifespan include exposure to direct sunlight, extreme weather conditions, and installation method. Indoor banners can last 5+ years.'
      },
      {
        question: 'What size banner do I need?',
        answer: 'The ideal size depends on viewing distance and location. For close viewing (under 10m), smaller banners (2\'×4\', 3\'×6\') work well. For medium distances (10-30m), consider 4\'×8\' or 5\'×10\'. For long-distance visibility (30m+), we recommend larger custom sizes and emphasizing fewer, larger words in your design.'
      },
      {
        question: 'What are wind slits and do I need them?',
        answer: 'Wind slits are small curved cuts in the vinyl that allow wind to pass through, reducing pressure on the banner and its mounting points. We recommend wind slits for any outdoor banner larger than 3\'×6\' or for any installation in open or elevated areas prone to wind. Alternatively, our mesh banners provide natural wind flow without requiring slits.'
      },
      {
        question: 'How should I install my banner?',
        answer: 'For best results, secure banners evenly through all provided eyelets using bungee cords, zip ties, or rope. Ensure tension is even across the banner without excessive stretching. For long-term installations, we recommend checking tension periodically and adjusting as needed. We can provide installation hardware and advice for your specific situation.'
      },
      {
        question: 'Can I design my own banner or will you help me?',
        answer: 'Both options are available! You can submit print-ready artwork following our specifications, or our professional design team can create custom designs for you. We offer everything from simple text layouts to complete creative concepts with graphics and branding. Design services are charged separately based on complexity.'
      }
    ]
  },
  {
    id: 'posters',
    name: 'Custom Posters',
    category: 'Wide Format',
    url: '/posters',
    description: 'High-quality custom posters printed on premium paper with vibrant eco-solvent inks. Perfect for advertising, events, retail displays, and exhibitions.',
    features: [
      'Available in 170gsm and 200gsm premium paper',
      'Eco-solvent printing for vibrant, long-lasting colors',
      'Custom sizes available to meet your specific needs',
      'Standard sizes from A4 to A0 and beyond',
      'Indoor and short-term outdoor use',
      'Fast turnaround times for urgent projects',
      'Bulk discounts available for larger orders',
      'Sharp, high-resolution image reproduction'
    ],
    detailedDescription: 'Our custom poster printing service delivers professional, eye-catching results for your advertising, promotional, and informational needs. Using premium 170gsm and 200gsm paper combined with advanced eco-solvent printing technology, we ensure vibrant colors and crisp text that stands out. Choose from standard sizes or specify your custom dimensions to perfectly fit your display location. Whether you need a single poster for your shop window or hundreds for a nationwide campaign, we offer competitive pricing with bulk discounts for larger quantities. Our streamlined production process allows for quick turnaround times without compromising on quality, making us the perfect partner for time-sensitive projects.',
    specifications: [
      { name: 'Paper Options', value: '170gsm premium satin, 200gsm premium satin' },
      { name: 'Printing Technology', value: 'Eco-solvent printing for vibrant, long-lasting colors' },
      { name: 'Standard Sizes', value: 'A4, A3, A2, A1, A0, 40x60cm, 50x70cm, 60x90cm, 70x100cm' },
      { name: 'Custom Sizes', value: 'Available up to 1.5m width' },
      { name: 'Finishing Options', value: 'Cut to size, lamination (matt or gloss)' },
      { name: 'Color Mode', value: 'Full color CMYK printing' },
      { name: 'Resolution', value: 'High-resolution 1440dpi for sharp details' },
      { name: 'Production Time', value: '1-3 business days (rush service available)' },
      { name: 'Minimum Order', value: 'No minimum - single posters available' }
    ],
    imageSrc: '/ifa/product/Poster/single_poster.jpg',
    images: [
      '/ifa/product/Poster/single_poster.jpg',
      '/ifa/product/Poster/PosterPrinting-4.jpg',
      '/ifa/product/Poster/PosterPrinting-5.jpg',
      '/ifa/product/Poster/1.webp',
      '/ifa/product/Poster/2.webp',
      '/ifa/product/Poster/3.webp',
      '/ifa/product/Poster/4.webp',
      '/ifa/product/Poster/5.webp',
      '/ifa/product/Poster/aluminum_board_posters_cross_sell.jpg',
      '/ifa/product/Poster/100-GSM-Map-Print-Spot-Vertical-Poster_05-1024x1024.webp'
    ],
    price: 'Starting at €8 per poster',
    moq: 1,
    leadTime: '1-3 business days',
    applications: [
      'Retail promotions and sales advertising',
      'Event announcements and concert promotions',
      'Cinema and theater show times',
      'Educational displays and presentations',
      'Restaurant menus and specials',
      'Corporate messaging and branding',
      'Trade show and exhibition displays',
      'Political campaigns',
      'Art reproductions and gallery displays',
      'Interior decoration'
    ],
    faq: [
      {
        question: 'What is the difference between 170gsm and 200gsm paper?',
        answer: '170gsm paper is our standard option, offering good durability and color reproduction at an economical price point. The 200gsm paper provides extra thickness and rigidity, making it more durable and giving a more premium feel, ideal for longer-term displays or higher-end environments.'
      },
      {
        question: 'What size posters can you print?',
        answer: 'We offer standard sizes from A4 (210mm x 297mm) up to A0 (841mm x 1189mm), as well as common promotional sizes such as 40x60cm, 50x70cm, 60x90cm, and 70x100cm. We can also produce custom sizes up to 1.5m width to meet your specific requirements.'
      },
      {
        question: 'What does eco-solvent printing mean?',
        answer: 'Eco-solvent printing uses environmentally friendly inks that contain milder solvents than traditional solvent inks. This provides vibrant, durable colors with reduced environmental impact and lower odor. Our eco-solvent inks deliver excellent color reproduction and UV resistance, making them suitable for both indoor and short-term outdoor applications.'
      },
      {
        question: 'How quickly can I get my posters?',
        answer: 'Our standard production time is 1-3 business days, depending on quantity and current workload. Rush services are available for urgent requirements at an additional charge. For very large quantities, please contact us to discuss timeframes.'
      },
      {
        question: 'Can I get my posters laminated?',
        answer: 'Yes, we offer both matt and gloss lamination options for our posters. Lamination adds protection against fingerprints, moisture, and light scratching, extending the life of your posters. Matt lamination reduces glare and provides a sophisticated finish, while gloss lamination enhances color vibrancy and creates a more eye-catching appearance.'
      }
    ],
    testimonials: [
      {
        quote: 'The poster quality exceeded our expectations. The colors were vibrant and the details crisp - perfect for our exhibition.',
        author: 'Marketing Manager, Tech Startup'
      },
      {
        quote: 'We needed 50 posters on short notice for our product launch. Not only did they deliver on time, but the print quality was excellent.',
        author: 'Event Coordinator, Retail Chain'
      },
      {
        quote: 'We\'ve been ordering our restaurant menu posters from PrintNPack for years. Consistent quality and great service every time.',
        author: 'Restaurant Owner, Dublin'
      }
    ]
  },
  {
    id: 'foamex-boards',
    name: 'Foamex Boards',
    category: 'Wide Format',
    url: '/foamex-boards',
    imageSrc: '/ifa/product/foamex/3mm-Printed-Foamex-Boards-XL-Displays.avif',
    price: 'Starting at €15 per board',
    quoteRequired: false,
    description: 'Premium quality foamex PVC boards that are perfect for indoor signage, exhibitions, and displays. Durable, lightweight, and available in multiple thicknesses.',
    features: [
      'Lightweight yet durable',
      'Multiple thicknesses available (3mm, 5mm, 10mm)',
      'Direct UV printing for vibrant colors',
      'Suitable for indoor and sheltered outdoor use',
      'Easy to cut and mount',
      'Custom sizes available',
      'High-resolution print quality',
      'Fast production turnaround'
    ],
    specifications: [
      {
        name: 'Material',
        value: 'Expanded PVC Foam Board (Foamex/Forex)'
      },
      {
        name: 'Thickness Options',
        value: '3mm, 5mm, 5.5mm, 10mm'
      },
      {
        name: 'Maximum Size',
        value: '8ft x 4ft (2440mm x 1220mm)'
      },
      {
        name: 'Standard Sizes',
        value: 'A0, A1, A2, 60x90cm, 70x100cm, and custom sizes'
      },
      {
        name: 'Print Method',
        value: 'High-quality vinyl print applied to Foamex board'
      },
      {
        name: 'Print Quality',
        value: '1440dpi High-Definition'
      },
      {
        name: 'Finishing Options',
        value: 'Unlaminated, Matt Laminated, Gloss Laminated'
      },
      {
        name: 'Mounting Options',
        value: 'Drilled Holes, Metal Hangers, Self-Standing'
      },
      {
        name: 'Recommended Use',
        value: 'Indoor Displays, POS, Exhibitions, Retail Signage'
      }
    ],
    sizeOptions: [
      {
        size: 'A0',
        dimensions: '841mm x 1189mm',
        idealFor: 'Large posters and exhibition graphics'
      },
      {
        size: 'A1',
        dimensions: '594mm x 841mm',
        idealFor: 'Medium posters and retail displays'
      },
      {
        size: 'A2',
        dimensions: '420mm x 594mm',
        idealFor: 'Counter displays and small signs'
      },
      {
        size: '60cm x 90cm',
        dimensions: '600mm x 900mm',
        idealFor: 'Popular standard size for displays'
      },
      {
        size: '70cm x 100cm',
        dimensions: '700mm x 1000mm',
        idealFor: 'Large format signage'
      },
      {
        size: 'Custom',
        dimensions: 'Up to 2440mm x 1220mm',
        idealFor: 'Precisely sized to your requirements'
      }
    ],
    finishingOptions: [
      {
        name: 'Unlaminated',
        description: 'Standard finish perfect for most indoor applications'
      },
      {
        name: 'Matt Laminated',
        description: 'Anti-glare finish with added durability against scratches'
      },
      {
        name: 'Gloss Laminated',
        description: 'High-shine finish for vibrant colors and stronger visual impact'
      },
      {
        name: 'Double-Sided Printing',
        description: 'Different designs on each side for maximum visibility'
      }
    ],
    applications: [
      'Retail displays and POS materials',
      'Exhibition stand graphics',
      'Interior signage',
      'Wayfinding signs',
      'Menu boards for restaurants',
      'Information displays',
      'Shop window displays',
      'Photo mounting'
    ],
    models: [
      {
        name: '3mm',
        features: [
          'Lightweight and economical',
          'Ideal for temporary displays',
          'Easy to cut and modify',
          'Perfect for short-term signage'
        ],
        recommended: 'Recommended for temporary displays and short-term promotions'
      },
      {
        name: '5mm',
        features: [
          'Our most popular thickness',
          'Excellent balance of rigidity and weight',
          'Stays flat and stable',
          'Great all-round option'
        ],
        recommended: 'Recommended for most general purpose signage applications'
      },
      {
        name: '5.5mm',
        features: [
          'Enhanced durability',
          'Extra rigidity for larger displays',
          'Very stable in vertical displays',
          'Premium appearance'
        ],
        recommended: 'Recommended for premium displays and larger format graphics'
      },
      {
        name: '10mm',
        features: [
          'Maximum rigidity and durability',
          'Excellent for free-standing displays',
          'Premium heavyweight feel',
          'Ideal for long-term installations'
        ],
        recommended: 'Recommended for premium signage and self-standing displays'
      }
    ],
    images: [
      '/ifa/product/foamex/3mm-Printed-Foamex-Boards-XL-Displays.avif',
      '/ifa/product/foamex/foam-board-printing-1000x1000.webp',
      '/ifa/product/foamex/foam-board-photo-prints-1000x1000.webp',
      '/ifa/product/foamex/sign-boards-1000x1000.webp'
    ],
    faq: [
      {
        question: 'How long will my Foamex board last?',
        answer: 'Foamex PVC boards are designed for indoor use and can last for many years in normal indoor conditions. They are resistant to warping and fading when used indoors away from direct sunlight.'
      },
      {
        question: 'Can I use Foamex boards outdoors?',
        answer: 'Foamex boards are primarily designed for indoor use. For short-term outdoor events (1-2 days) they can be used, but for permanent outdoor signage we recommend our weatherproof alternatives like Dibond or Correx boards.'
      },
      {
        question: 'What is the difference between the thickness options?',
        answer: '3mm is our lightest option, perfect for temporary displays and smaller signs. 5mm is our most popular all-purpose thickness, offering a good balance of weight and rigidity. 5.5mm provides enhanced durability for premium displays, while 10mm offers maximum rigidity ideal for free-standing displays.'
      },
      {
        question: 'How are Foamex boards mounted?',
        answer: 'Foamex boards can be mounted in several ways: with double-sided tape for lightweight applications, with pre-drilled holes for screw mounting, with specialized hanging systems, or simply leaned against a wall for temporary displays. We can add pre-drilled holes or metal hanging systems to your order on request.'
      },
      {
        question: 'Do you offer design services for Foamex boards?',
        answer: 'Yes, our in-house design team can help create professional designs for your Foamex boards. Contact us for a design consultation and quote.'
      }
    ]
  },
  {
    id: 'correx-boards',
    name: 'Correx Boards',
    category: 'Wide Format',
    url: '/correx-boards',
    description: 'Weather-resistant corrugated polypropylene boards (commonly known as Corriboard in Ireland) for durable outdoor signage, ideal for elections, construction, real estate, and temporary displays.',
    features: [
      'Ultra-lightweight yet highly durable material',
      'Waterproof and weather-resistant construction',
      'Available in 2mm to 8mm thicknesses',
      'Direct UV printing for outdoor durability',
      'Cost-effective for large quantity orders',
      'Easy installation with multiple mounting options'
    ],
    detailedDescription: 'Correx/Corriboard (widely known as Corriboard throughout Ireland) is the perfect solution for cost-effective outdoor signage and displays that need to withstand challenging weather conditions. This twin-wall fluted polypropylene material offers excellent durability, waterproof properties, and UV resistance at a fraction of the cost of other outdoor signage options.\n\nOur Corriboard sheets are direct-printed using UV-stable inks that bond with the plastic surface, creating weather-resistant graphics that won\'t fade, crack, or peel even with extended outdoor exposure. The corrugated structure provides surprising strength despite its lightweight nature, making it perfect for site boards, election signs, estate agent boards, and outdoor event signage.\n\nAvailable in thicknesses from 2mm (ideal for smaller temporary signs) to 8mm (for maximum durability), Corriboard can be cut to any shape or size and installed using various methods including cable ties, screws, nails, or stake mounts. We can provide pre-drilled holes, H-stakes, or wire frame mounts to create complete ready-to-deploy signage systems for your specific application.',
    specifications: [
      { name: 'Material', value: 'Twin-wall fluted polypropylene (Correx/Corriboard)' },
      { name: 'Thickness Options', value: '2mm, 3mm, 4mm, 5mm, 8mm (standard is 4mm)' },
      { name: 'Standard Sizes', value: 'A0, A1, A2, 600mm×450mm, 800mm×600mm, 1220mm×813mm, Custom sizes up to 2440mm×1220mm' },
      { name: 'Print Technology', value: 'Direct UV flatbed printing with outdoor-grade inks' },
      { name: 'Color Options', value: 'Full-color CMYK printing, white ink available for colored boards' },
      { name: 'Board Colors', value: 'White standard, also available in black, yellow, blue (min. quantities apply)' },
      { name: 'Weather Resistance', value: 'Waterproof, UV-resistant, -20°C to +80°C temperature tolerance' },
      { name: 'Expected Outdoor Lifespan', value: '6-24 months depending on conditions and thickness' },
      { name: 'Finishing Options', value: 'Cut to shape, rounded corners, drill holes, stake slots, eyelets' },
      { name: 'Minimum Order', value: 'No minimum for standard white boards, MOQ 10 for colored boards' },
      { name: 'Bulk Discounts', value: 'Significant price breaks at 10, 25, 50, 100+ units' }
    ],
    applications: [
      'Election and political campaign signs',
      'Construction site safety information',
      'Real estate and property signage',
      'Outdoor event directional signage',
      'Temporary parking and traffic management',
      'Retail pavement and promotional signs',
      'Agricultural field markers',
      'Festival and event announcements'
    ],
    models: [
      {
        name: 'Standard 4mm Correx',
        description: 'Our most popular option balancing durability and value',
        features: [
          'Versatile 4mm twin-wall fluted polypropylene',
          'Ideal for most outdoor applications',
          'Full-color UV printing on white substrate',
          'Pre-drilled corner holes included if requested'
        ],
        recommendedFor: 'Election signs, real estate boards, construction site information, outdoor events'
      },
      {
        name: 'Lightweight 2mm/3mm Correx',
        description: 'Economical option for short-term or high-volume needs',
        features: [
          'Ultra-lightweight 2mm or 3mm construction',
          'Most economical option for large quantities',
          'Suitable for sheltered outdoor or indoor use',
          'Ideal for cable-tie or adhesive mounting'
        ],
        recommendedFor: 'Indoor displays, short-term promotions, lightweight ceiling-hung signs, high-volume campaigns'
      },
      {
        name: 'Heavy-Duty 5mm/8mm Correx',
        description: 'Maximum durability for long-term outdoor installations',
        features: [
          'Enhanced rigidity and wind resistance',
          'Superior performance in exposed locations',
          'Reinforced edge options available',
          'Suitable for larger format applications'
        ],
        recommendedFor: 'Long-term outdoor signage, exposed locations, larger format displays, premium property signs'
      },
      {
        name: 'Staked Correx System',
        description: 'Complete ready-to-install lawn and ground signage',
        features: [
          'Includes metal H-stakes or wire frames',
          'Pre-cut stake slots for easy assembly',
          'Available in all thickness options',
          'Double or single-sided printing options'
        ],
        recommendedFor: 'Election campaigns, real estate yard signs, directional signage, event announcements'
      }
    ],
    images: [
      '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets.jpg',
      '/ifa/product/corriboard/corrugated-plastic-signs.jpg',
      '/ifa/product/corriboard/corrugated-plastic-signs-3.jpg',
      '/ifa/product/corriboard/coroplast-yard-signs.jpg',
      '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets-1.jpg'
    ],
    imageSrc: '/ifa/product/corriboard/4-x-8-corrugated-plastic-sheets.jpg',
    price: 'Starting at €10 per board',
    quoteRequired: false,
    leadTime: '1-3 business days standard',
    faq: [
      {
        question: 'How long will Correx signs last outdoors?',
        answer: 'With our UV-stable direct printing, Correx signs typically last 6-24 months in full outdoor conditions, depending on thickness and environmental factors. Standard 4mm signs maintain good appearance for about 12 months in average conditions. The 8mm heavy-duty option can last 18-24 months. The material itself is highly durable; it\'s usually the print that shows weathering first in the form of gradual fading from intense UV exposure.'
      },
      {
        question: 'What\'s the best way to install Correx signs?',
        answer: 'There are several effective methods: 1) H-stakes or wire frames for lawn/ground installation; 2) Cable ties through pre-drilled holes for fence or post mounting; 3) Screws with washers for wall mounting; 4) Strong double-sided tape or hook-and-loop fasteners for temporary indoor use. We can pre-drill holes, add eyelets, or include stake slots to facilitate your preferred mounting method. For election campaigns and real estate applications, we offer complete sign systems with appropriate hardware.'
      },
      {
        question: 'Can I print on both sides of the Correx board?',
        answer: 'Yes, double-sided printing is available on all Correx boards. For standard applications, we use opaque white board with separate prints on each side. For premium double-sided signs, we use a heavier board (minimum 4mm recommended) to prevent show-through. Double-sided printing is particularly popular for election signs, directional signage, and real estate boards where visibility from multiple directions is important.'
      },
      {
        question: 'What quantity discounts are available for Correx signs?',
        answer: 'We offer significant price breaks at quantities of 10, 25, 50, and 100+ units of the same design. For election campaigns, political parties, and large real estate agencies, we offer special campaign packages that include various sizes and designs within the same order. For ongoing needs, we can set up custom pricing agreements to ensure you always receive the best value for your signage program.'
      },
      {
        question: 'Is Correx environmentally friendly?',
        answer: 'Correx is made from polypropylene, which is recyclable (recycling code 5). While it\'s a plastic product, it uses significantly less material than solid plastic alternatives due to its twin-wall fluted structure. For clients with strong environmental priorities, we offer collection and recycling services for used signs (minimum quantities apply), or guidance on local recycling options. For short-term indoor applications where outdoor durability isn\'t required, we also offer eco-friendly alternatives like cardboard display board.'
      }
    ]
  },
  {
    id: 'vinyl-cut-letters-ireland',
    name: 'Vinyl Cut Letters Ireland',
    category: 'Stickers & Labels',
    url: '/vinyl-cut-letters-ireland',
    searchAliases: [
      'vinyl cut letters',
      'cut vinyl letters',
      'shop window letters',
      'shop window lettering',
      'letters for a shop window',
      'shop window vinyl',
      'opening hours on the window',
      'gold letters for a shop',
      'gold vinyl letters',
      'frosted window film',
      'window vinyl letters',
      'vinyl sign letters',
      'self-adhesive letters',
      'oracal letters',
      'kiss-cut vinyl letters',
      'application tape letters',
    ],
    description:
      'Shop window lettering in Ireland. Vinyl cut letters arrive on application tape so you can put a shop name or opening hours on the glass yourself. Delivery included. Ex VAT.',
    features: [
      'Arrives on application tape, ready to put on the glass',
      'White, black, colour, gold, silver and frosted film',
      'Width 10–300 cm, height 10–120 cm',
      'Common sizes and your own size',
      '1 to 50 cuts, 1 to 20 copies',
      'Delivery to Ireland included, ex VAT',
    ],
    detailedDescription:
      `Shop window lettering for a shop name, opening hours or a phone number. The letters are cut from one colour of vinyl and supplied on application tape, so you put them on the glass yourself. White and black, bright colours, gold and silver metallic, or frosted window film. Set any width from 10 to 300 cm and any height from 10 to 120 cm. From €${vinylLetterFromPrice().toFixed(2)} ex VAT for a 10 × 10 cm white gloss letter with one cut, delivery to Ireland included. A full-colour printed decal is a vinyl sticker. A large printed PVC sheet is a vinyl banner.`,
    specifications: [
      { name: 'Also called', value: 'Shop window lettering, letters for a shop window, gold vinyl letters, frosted window film' },
      { name: 'Size', value: 'Width 10–300 cm, height 10–120 cm' },
      { name: 'Material', value: 'Oracal 751 gloss, matt and metallic, or frosted window film' },
      { name: 'Finish', value: 'Kiss-cut on application tape. Unprinted. Apply it yourself.' },
      { name: 'Cuts', value: '1 to 50 contour lines' },
      { name: 'Copies', value: '1 to 20, one delivery shared' },
      { name: 'Minimum order', value: '1 piece' },
      { name: 'Delivery', value: 'Included to Ireland, ex VAT' },
    ],
    images: VINYL_LETTER_GALLERY.map((item) => item.src),
    imageSrc: VINYL_LETTER_IMAGE.src,
    imageFit: 'contain',
    price: `From €${vinylLetterFromPrice().toFixed(2)} ex VAT`,
    moq: 1,
    leadTime: 'Included in the quoted delivery',
    applications: [
      'Shop name on the window',
      'Opening hours on the door or window',
      'Gold letters for a cafe, barber or salon',
      'Frosted film for a till or treatment room',
      'Glass office lettering',
    ],
  },
  {
    id: 'vinyl-stickers',
    name: 'Vinyl Stickers',
    category: 'Stickers & Labels',
    description: 'Premium vinyl stickers and decals for business branding, promotions, and creative applications in any size or shape.',
    features: [
      'High-quality vinyl materials with professional adhesives',
      'Custom shapes and sizes available with precision cutting',
      'Indoor and outdoor durable options with UV-resistant inks',
      'Gloss, matte, metallic, holographic, and transparent finishes',
      'Kiss-cut, die-cut, and sheet options for any application',
      'Waterproof and weather-resistant material options'
    ],
    detailedDescription: 'Our premium vinyl stickers provide endless possibilities for branding, promotion, and creative applications. Created using the highest quality vinyl materials and professional-grade adhesives, these stickers deliver outstanding durability and visual impact whether used indoors or outdoors.\n\nWe offer complete customization options including precision contour cutting for any shape, size, or design. Choose from multiple finishes including glossy, matte, metallic, holographic, and transparent to achieve your desired look and feel. Each sticker is printed using UV-resistant inks that resist fading, ensuring your graphics remain vibrant for years.\n\nOur vinyl stickers are available as individual cut pieces, convenient sheets, or bulk rolls depending on your needs. For outdoor or challenging environments, we offer specialized materials with enhanced weather resistance, temperature tolerance, and waterproof properties. Whatever your application—from product labeling and packaging to vehicle decoration, window displays, or promotional giveaways—our vinyl stickers deliver professional results that make your brand stick.',
    specifications: [
      { name: 'Material Options', value: 'Standard vinyl, premium outdoor vinyl, metallic vinyl, transparent vinyl, holographic vinyl' },
      { name: 'Thickness Range', value: '80-120 microns depending on material choice' },
      { name: 'Size Range', value: 'From 20mm diameter to 1m x 1m, custom sizes available' },
      { name: 'Cutting Options', value: 'Kiss-cut (on backing), die-cut (individual), sheet format, contour cut' },
      { name: 'Finish Options', value: 'Gloss, matte, metallic, holographic, transparent' },
      { name: 'Adhesive Types', value: 'Standard permanent, removable, extra-strong, repositionable' },
      { name: 'Print Technology', value: 'High-resolution digital printing up to 1440dpi with UV-resistant inks' },
      { name: 'Weather Resistance', value: 'Indoor: 5+ years, Outdoor: 2-5 years depending on material choice and conditions' },
      { name: 'Minimum Order', value: 'No minimum for standard orders, volume discounts available' },
      { name: 'Production Time', value: '2-5 working days standard, rush service available' }
    ],
    applications: [
      'Product labeling and packaging',
      'Branding and logo stickers',
      'Promotional giveaways and marketing campaigns',
      'Vehicle and window graphics',
      'Retail displays and point-of-sale',
      'Equipment identification and safety labels',
      'Events and exhibitions',
      'Personal and creative projects'
    ],
    models: [
      {
        name: 'Standard Indoor Vinyl Stickers',
        description: 'Perfect for indoor applications and short-term outdoor use',
        features: [
          'High-quality 80-micron vinyl',
          'Vibrant full-color printing',
          'Available in gloss or matte finish',
          'Suitable for smooth, clean surfaces',
          'Expected lifespan of 3+ years indoors, 1-2 years outdoors'
        ],
        recommendedFor: 'Indoor branding, product labels, short-term promotions, merchandise stickers'
      },
      {
        name: 'Premium Outdoor Vinyl Stickers',
        description: 'Extra durable stickers designed for challenging outdoor environments',
        features: [
          'Heavy-duty 100-micron vinyl with UV-protective laminate',
          'Waterproof, weather-resistant, and fade-resistant',
          'Enhanced adhesive for strong bonding',
          'Maintains color vibrancy for 3-5 years outdoors',
          'Available in gloss or matte finish'
        ],
        recommendedFor: 'Vehicle graphics, outdoor equipment, extended outdoor exposure, harsh environments'
      },
      {
        name: 'Specialty Vinyl Stickers',
        description: 'Eye-catching special effect finishes for premium applications',
        features: [
          'Available in metallic, holographic, transparent, or fluorescent finishes',
          'Unique visual properties that catch attention',
          'Precision contour-cut to any custom shape',
          'Professional-grade adhesives for different surfaces',
          'Indoor and selective outdoor applications'
        ],
        recommendedFor: 'Premium product branding, high-end packaging, special promotions, creative applications'
      },
      {
        name: 'Kiss-Cut Sticker Sheets',
        description: 'Multiple stickers on a single backing sheet for convenient distribution',
        features: [
          'Custom arrangements of multiple stickers per sheet',
          'Individual stickers cut through vinyl but not backing',
          'Easy peel-and-apply functionality',
          'Available in A4, A3, or custom sheet sizes',
          'Ideal for sticker packs and organized distribution'
        ],
        recommendedFor: 'Promotional packs, product kits, retail sales, trade show giveaways, organized application'
      }
    ],
    images: [
      '/ifa/product/vinylstk/Window_Sticker_2_01041803202404.png.webp',
      '/ifa/product/vinylstk/Window_Sticker_3_01042303202404.png.webp',
      '/ifa/product/vinylstk/Transperent_Sticker_low_03281303202404.png.webp',
      '/ifa/product/vinylstk/carstk.webp',
      '/ifa/product/vinylstk/Vinyl-Decals-_-Stickers.jpg'
    ],
    imageSrc: '/ifa/product/vinylstk/Window_Sticker_2_01041803202404.png.webp',
    price: 'Starting at €2 per sticker',
    quoteRequired: false,
    leadTime: '2-5 business days standard',
    faq: [
      {
        question: 'What\'s the difference between kiss-cut and die-cut stickers?',
        answer: 'Kiss-cut stickers are cut through the vinyl layer but not through the backing paper, allowing multiple stickers to remain on a single sheet until needed. Die-cut stickers are cut completely through both the vinyl and backing paper, resulting in individual stickers. Kiss-cut is ideal for sticker sheets and easier handling, while die-cut is perfect for individual stickers for immediate application.'
      },
      {
        question: 'How long will vinyl stickers last outdoors?',
        answer: 'Our standard vinyl stickers typically last 1-2 years outdoors, while our premium outdoor vinyl stickers with UV lamination can last 3-5 years. Factors affecting lifespan include direct sunlight exposure, weather conditions, surface type, and pollution levels. For maximum durability in challenging outdoor environments, we recommend our premium outdoor vinyl with lamination.'
      },
      {
        question: 'What surfaces can vinyl stickers be applied to?',
        answer: 'Vinyl stickers adhere well to most clean, smooth surfaces including glass, metal, plastic, wood (sealed), walls (painted/smooth), and vehicles. For rough or textured surfaces, specialized high-tack adhesives may be required. For surfaces that will be exposed to water, heat, or chemicals, our premium vinyl options are recommended. We don\'t recommend application to silicone, highly textured surfaces, or surfaces with peeling paint.'
      },
      {
        question: 'Do you offer waterproof vinyl stickers?',
        answer: 'Yes, our vinyl stickers are inherently water-resistant, but for fully waterproof applications we recommend our premium outdoor vinyl stickers with lamination. These are suitable for bathrooms, kitchen appliances, water bottles, equipment exposed to rain, and even marine applications. The lamination layer provides an extra barrier against moisture penetration and helps prevent edge lifting in wet conditions.'
      },
      {
        question: 'Can I get custom shapes or sizes for my vinyl stickers?',
        answer: 'Absolutely! We can create vinyl stickers in virtually any shape or size through precision contour cutting. Simply provide your design, and we\'ll cut exactly to the outline you want. There\'s no extra charge for custom shapes within the same area pricing. For complex designs with very intricate details, our design team can advise on slight modifications if needed to ensure clean cutting and durability.'
      }
    ]
  },
  {
    id: 'labels-on-a-roll',
    name: 'Labels on a Roll',
    category: 'Stickers & Labels',
    description: 'Custom labels on a roll in Ireland — round jar labels, dispenser boxes, PVC and transparent film. Glossy PP, matt polypropylene and NatureFlex White. Nationwide delivery from Ashbourne.',
    features: [
      'Shapes: round, square, rectangle and oval',
      'Sizes from 10 mm to 100 mm',
      'Material appearance: white film, transparent, paper, special',
      'Materials: glossy PP, matt polypropylene, NatureFlex White',
      'Full colour printing',
      'Optional dispenser per roll',
      'Roll winding 0°, 90°, 180° and 270°',
      '40 mm or 76 mm core',
    ],
    detailedDescription: 'Custom labels on a roll for product packaging and branding. Configure shape, size, material appearance, material, full colour print, dispenser, roll winding and core diameter, then request a quotation.',
    specifications: [
      { name: 'Shapes', value: 'Round, square, rectangle, oval' },
      { name: 'Sizes', value: '10, 20, 30, 40, 50, 60, 70, 75, 80, 100 mm' },
      { name: 'Material appearance', value: 'White film, transparent, paper, special' },
      { name: 'Material', value: 'Glossy PP, matt polypropylene, NatureFlex White' },
      { name: 'Printing', value: 'Full colour' },
      { name: 'Dispenser', value: 'No dispenser, or dispenser per roll' },
      { name: 'Roll winding', value: '0°, 90°, 180°, 270°' },
      { name: 'Core diameter', value: '40 mm or 76 mm' },
    ],
    imageSrc: '/images/products/labels-on-a-roll/labels-on-a-roll-ireland-round-jar-product-label.png',
    images: [
      '/images/products/labels-on-a-roll/labels-on-a-roll-ireland-round-jar-product-label.png',
      '/images/products/labels-on-a-roll/labels-on-a-roll-ireland-dispenser-box-square-round.png',
      '/images/products/labels-on-a-roll/labels-on-a-roll-ireland-pvc-transparent-cafe-dispenser.webp',
    ],
    price: 'Contact for quote',
    moq: 1,
    applications: [
      'Product packaging labels',
      'Food and beverage labels',
      'Retail and bottle labels',
    ],
  },
  {
    id: 'premium-linen-feel-napkins',
    name: 'Custom Printed Napkins',
    category: 'Hospitality Products',
    url: '/custom-printed-napkins',
    searchAliases: ['custom printed napkins', 'printed napkins', 'personalised napkins', 'branded napkins', 'logo napkins', 'linen feel napkins', 'linen-feel napkins'],
    description: 'Custom printed napkins in 10 × 10 cm cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm. From 25 napkins, from €0.24. The price is confirmed on the quote.',
    features: [
      'From €0.24',
      '10 × 10 cm cocktail napkins',
      '10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm',
      'Full colour or 1 colour',
      'From 25 napkins',
      'Price depends on quantity and design',
    ],
    detailedDescription: 'Custom printed napkins for restaurants, cafés and caterers. Choose 10 × 10 cm cocktail, 10 × 20 cm, 12 × 20 cm, 15 × 20 cm or 20 × 20 cm, then full colour or 1 colour. The minimum is 25 napkins. Add the order to a quote and we confirm the price before printing. The napkins are linen-feel airlaid, so they have a cloth-like feel, and they are printed with your logo.',
    specifications: [
      { name: 'Material', value: 'Linen-feel airlaid' },
      { name: 'Sizes', value: '10 × 10 cm cocktail, 10 × 20 cm, 12 × 20 cm, 15 × 20 cm, 20 × 20 cm' },
      { name: 'Print', value: 'Full colour or 1 colour' },
      { name: 'From', value: '€0.24' },
      { name: 'Price', value: 'Depends on the quantity and the design' },
      { name: 'Minimum order', value: '25 napkins' },
    ],
    images: [
      '/images/products/premium-linen-feel-napkins/airlaid-kinetic-labs-ireland.jpg',
      '/images/products/premium-linen-feel-napkins/airlaid-oakline-partners-ireland.jpg',
      '/images/products/premium-linen-feel-napkins/airlaid-cavan-court-ireland.jpg',
      '/images/products/premium-linen-feel-napkins/airlaid-greenstone-ireland.jpg',
      '/images/products/premium-linen-feel-napkins/airlaid-nova-dental-ireland.jpg',
    ],
    imageAlts: [
      'Custom printed napkin with the Kinetic Labs logo',
      'Custom printed napkin with the Oakline Partners oak leaf',
      'Custom printed napkin with the Cavan Court Hotel and Events crest',
      'Custom printed napkin with the Greenstone Property Group logo',
      'Custom printed napkin with the Nova Dental logo',
    ],
    imageSrc: '/images/products/premium-linen-feel-napkins/airlaid-kinetic-labs-ireland.jpg',
    price: 'From €0.24',
    moq: 25,
    leadTime: 'Quoted with the order',
    weeklyDelivery: 'Our weekly delivery service is ideal for hospitality businesses that need a consistent supply of premium napkins. We establish a regular delivery schedule tailored to your needs, ensuring you always have sufficient stock without requiring large storage areas. Our account team monitors your usage patterns to optimize order quantities, helping you maintain efficiency and reduce costs. This reliable branded napkin service enhances your professional image while simplifying operations.'
  },
  {
    id: 'cocktail-napkins',
    name: 'Cocktail Napkins',
    category: 'Hospitality Products',
    description: 'White cocktail napkins printed with your logo. 10 × 10 cm closed, 20 × 40 cm open, for restaurants, bars and cafés in Ireland.',
    features: [
      '10 × 10 cm closed',
      '20 × 40 cm open',
      'White paper',
      'Custom logo print',
      'From 50 napkins',
      'Delivered across Ireland',
    ],
    detailedDescription: 'Cocktail napkins for Irish restaurants, bars and cafés. Closed, the napkin is 10 × 10 cm. Open, it is 20 × 40 cm. Print your logo in the middle of the napkin. A frame, a border or a shape along the edge often gets cut off, because a napkin is not always cut with a perfectly straight edge. Order from 50. We print in Ashbourne, Co. Meath, and deliver nationwide.',
    specifications: [
      { name: 'Closed size', value: '10 × 10 cm' },
      { name: 'Open size', value: '20 × 40 cm' },
      { name: 'Paper', value: 'White' },
      { name: 'Print', value: 'Custom print' },
      { name: 'Minimum order', value: '50 napkins' },
      { name: 'Artwork', value: 'Keep the logo and words in the middle. Avoid frames and shapes on the edge.' },
      { name: 'Delivery', value: 'Ireland, with UK and EU postage quoted on the order' },
    ],
    images: [
      '/images/napkins/cocktail-napkin-salty-cod-ireland.jpg',
      '/images/napkins/cocktail-napkin-tamarind-lane-ireland.jpg',
    ],
    imageAlts: [
      'Printed cocktail napkin for The Salty Cod fish and chips, white 10 × 10 cm napkin with a blue fish logo',
      'Printed cocktail napkin for Tamarind Lane Indian Street Kitchen, white napkin with a copper pot logo',
    ],
    imageSrc: '/images/napkins/cocktail-napkin-salty-cod-ireland.jpg',
    moq: 50,
    leadTime: 'Quoted with the order',
    applications: [
      'Restaurants',
      'Bars and pubs',
      'Cafés',
      'Takeaways',
      'Hotels',
    ],
  },
  {
    id: 'stage-backdrop-banners-ireland',
    name: '3m x 3m Banners & Huge Custom Large Banners',
    url: '/stage-backdrop-banners-ireland',
    category: 'Banners, Stands and Frames',
    description: '3m x 3m banners, huge banners and custom large banners Ireland — any size from 10 cm to 50 m. Stage backdrop printing Dublin, Cork, Galway & nationwide.',
    features: [
      '3m × 3m banners and other standard large sizes',
      'Custom large banners up to 50 m × 50 m (5000 cm)',
      'Matte, coated or structured polyester',
      'Rings every 30 cm or in the corners, with reinforcement',
    ],
    detailedDescription: 'Looking for a 3m × 3m banner, a large banner, or a huge custom size up to 50 metres? PrintNPack prints oversized polyester stage backdrops for festivals, conferences, theatres and events across Ireland. Enter any width and height from 10 cm to 5000 cm.',
    specifications: [
      { name: 'Materials', value: 'Matte polyester, coated polyester, structured polyester' },
      { name: 'Size', value: 'Custom width and height, 10–5000 cm (max 50 m)' },
      { name: 'Popular sizes', value: '3 × 3 m, 3 × 2 m, 4 × 3 m, 6 × 3 m, 8 × 4 m, 10 × 4 m, 12 × 4 m, 20 × 5 m' },
      { name: 'Finishing', value: 'Rings every 30 cm with reinforcement, or rings in the corners with reinforcement' },
    ],
    images: [
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-open-air-festival.png',
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-outdoor-truss.png',
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-indoor-conference.jpg',
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-night-concert.jpg',
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-northlight-festival.jpg',
      '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-sunset-festival.jpg',
    ],
    imageSrc: '/images/products/stage-backdrop-banners/stage-backdrop-banners-ireland-open-air-festival.png',
    price: 'Contact for quote',
    moq: 1,
    applications: [
      'Concert and theatre stages',
      'Conference backdrops',
      'Exhibition stands',
      'Event photo walls',
    ],
    weeklyDelivery: 'Contact us to discuss quantities and delivery for large stage backdrop banners.',
  },
  {
    id: 'greaseproof-sheets-ireland',
    name: 'Custom Greaseproof Sheets',
    url: '/greaseproof-sheets-ireland',
    category: 'Food Packaging',
    description: 'Custom printed greaseproof sheets Ireland — branded white greaseproof paper for takeaways, restaurants and bakeries. Food safe inks, 45 gsm, microwaveable. Dublin, Cork, Galway & nationwide.',
    features: [
      'White greaseproof paper — 45 gsm food grade material',
      'Food safe inks in 1, 2 or full colour',
      'Various sizes for wrapping, trays and plates',
      'Resistant to heat and cold temperatures',
      'Microwaveable',
      'Minimum order 500 pieces',
    ],
    detailedDescription: 'Ideal for takeaways, restaurants, bakeries and more! We have various sizes ideal for wrapping, putting on fast food trays or even circle sizes for plates. Print your logo with food safe inks in 1, 2 or full colour. Made from food grade paper and resistant to heat or cold temperatures, the Greaseproof paper is also microwaveable!\n\nNote: The material is white, background colour printing is not possible.',
    specifications: [
      { name: 'Material', value: 'White Greaseproof Paper' },
      { name: 'Thickness', value: '45 gsm' },
      { name: 'Printing Technique', value: 'Full colour digital | 1 or 2 colour PMS' },
      { name: 'Min. order quantity', value: '500 pieces' },
      { name: 'Note', value: 'The material is white — background colour printing is not possible' },
    ],
    images: [
      '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-branded-burger-wrap.jpg',
      '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-bakery-tray-liner.jpg',
      '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-burger-tray-liner.png',
      '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-sandwich-wrap.png',
    ],
    imageSrc: '/images/products/greaseproof-sheets/greaseproof-sheets-ireland-branded-burger-wrap.jpg',
    price: 'Contact for quote',
    moq: 500,
    applications: [
      'Takeaways & Fast Food',
      'Restaurants',
      'Bakeries',
      'Food Trays & Wrapping',
    ],
    weeklyDelivery: 'Contact us to discuss quantities and delivery for custom printed greaseproof sheets.',
  },
  {
    id: 'premium-leaflets-ireland',
    name: 'Premium Leaflets',
    url: '/premium-leaflets-ireland',
    category: 'Leaflets',
    description: 'Special material flyers — metallic finishes in white, gold and silver, pearl marble, sulfate cardboard and waterproof synthetic PVC paper. High-quality digital print.',
    features: [
      'Metallic flyer finishes in white, gold and silver',
      'Pearl marble finish',
      'Smoothed sulfate cardboard flyers',
      'Synthetic paper flyers — 100% tree free, tear-resistant and waterproof',
      'High-quality digital print',
      'Unique materials guaranteed to make you stand out',
    ],
    detailedDescription: 'Print to impress with Special Material Flyers! Command attention with our metallic flyer finishes in white, gold and silver. Exude an aura of sophistication with our pearl marble finish. Looking for something more subtle? Need something that can withstand the test of time? Our smoothed cardboard flyers are as sturdy as they get. Not a fan of paper? Our synthetic paper flyers are a great alternative to paper - they\'re 100% tree free, tear-resistant and even waterproof!\n\nUnique materials guaranteed to make you stand out. High-quality digital print. White colours cannot be printed on metallic or pearl paper.',
    specifications: [
      { name: 'Materials', value: 'Metallic gold, silver & white (300 gsm), Pearl Marble (290 gsm), Sulfate Cardboard (290 gsm), PVC paper (158/234/276 gsm)' },
      { name: 'Sizes', value: 'A6, A5, A4, DL | US, Medium Square, A7' },
      { name: 'Printing', value: 'Single-sided or double-sided' },
      { name: 'Print', value: 'High-quality digital print' },
      { name: 'Note', value: 'White colours cannot be printed on metallic or pearl paper' },
    ],
    images: [
      '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-gold.jpg',
      '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-silver.jpg',
      '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-white.jpg',
      '/images/products/premium-leaflets/premium-leaflets-ireland-sulfate-cardboard.jpg',
    ],
    imageSrc: '/images/products/premium-leaflets/premium-leaflets-ireland-metallic-gold.jpg',
    price: 'Contact for quote',
    applications: [
      'Promotional Flyers',
      'Event Marketing',
      'Luxury Brand Handouts',
      'Waterproof Outdoor Flyers',
    ],
    faq: [
      {
        question: 'Can white be printed on metallic or pearl paper?',
        answer: 'White colours cannot be printed on metallic or pearl paper.',
      },
    ],
    weeklyDelivery: 'Contact us to discuss quantities and delivery for premium special material leaflets.',
  },
  {
    id: 'leaflets-a6',
    name: 'A6 Leaflets',
    category: 'Leaflets',
    description: 'Compact A6 leaflets perfect for event promotions, pocket-sized information, and small business marketing. Ideal for businesses seeking cost-effective print materials with maximum portability.',
    features: [
      'Standard A6 size (105 x 148mm)',
      'Multiple fold options available',
      'Premium paper stocks from 90gsm - 350gsm',
      'Full-color double-sided printing with vibrant results',
      'Fast turnaround times with delivery in 3-5 business days',
      'Optional lamination finishes for enhanced durability',
      'Custom design services available',
      'Eco-friendly paper options'
    ],
    detailedDescription: 'A6 Leaflets are our most compact and cost-effective printed marketing material. At just 105 x 148mm, these pocket-sized leaflets are perfect for quick information sharing and high-volume distributions where portability is key.\n\nOur premium A6 leaflets are printed on high-quality paper stocks ranging from 90gsm to 350gsm, with various finishes including uncoated, silk, gloss, and matt. Despite their small size, these versatile leaflets can be folded to create even more compact formats while maximizing your content space.\n\nAll A6 leaflets feature vibrant, full-color printing on both sides, allowing you to maximize your messaging in a small space. Optional lamination (matt or gloss) provides enhanced durability and a premium feel, perfect for items that will be handled frequently or need to withstand environmental conditions.\n\nIdeal for event tickets, appointment cards, discount vouchers, small product info cards, loyalty cards, and promotional handouts, our A6 leaflets help you make an impact while being extremely practical and cost-effective.',
    specifications: [
      { name: 'Size', value: '105 x 148mm (A6)' },
      { name: 'Paper Weight', value: '90gsm - 350gsm' },
      { name: 'Print Quality', value: 'Full color, double-sided' },
      { name: 'Minimum Order', value: '100' },
      { name: 'Lead Time', value: '3-5 business days' },
      { name: 'Finishes Available', value: 'Matt, Gloss, Silk, Uncoated, Matt Laminated, Gloss Laminated' },
      { name: 'Lamination Options', value: 'None, Matt, Gloss' },
      { name: 'Fold Types', value: 'No Fold, Half Fold, Tri-Fold (additional charges may apply)' }
    ],
    images: [
      '/ifa/product/nofold/Reppixel_A4_flyer_printing01-800x533.jpg',
      '/ifa/product/Bifold/Redpixel-bi-fold-Brochure-A4_900x600_01-800x533.jpg',
      '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_03-800x533.jpg'
    ],
    imageSrc: '/ifa/product/nofold/Reppixel_A4_flyer_printing01-800x533.jpg',
    foldOptions: [
      {
        name: 'No Fold',
        description: 'Perfect for simple, straightforward designs that fit in a pocket. Ideal for event tickets, loyalty cards, and promotional information.',
        image: '/ifa/product/nofold/Reppixel_A4_flyer_printing01-800x533.jpg',
        dimensions: '105 x 148mm',
        benefits: [
          'Maximum uninterrupted space for content',
          'Pocket-sized convenience',
          'Ideal for cards and tickets',
          'Most economical option'
        ]
      },
      {
        name: 'Half Fold',
        description: 'Creates a tiny booklet with 4 distinct page areas. Perfect for mini menus, small product catalogs, and compact brochures.',
        image: '/ifa/product/Bifold/Redpixel-bi-fold-Brochure-A4_900x600_01-800x533.jpg',
        dimensions: '52.5 x 148mm when folded',
        benefits: [
          'Creates a micro-booklet format',
          'Four distinct page areas',
          'Extremely portable',
          'Perfect for wallet-sized information'
        ]
      },
      {
        name: 'Tri-Fold',
        description: 'Our smallest folded format, creating six tiny panels for organized content presentation in an ultra-compact format.',
        image: '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_03-800x533.jpg',
        dimensions: '35 x 148mm when folded',
        benefits: [
          'Ultra-compact final size',
          'Six distinct panels for organized content',
          'Creates natural sequence for information flow',
          'Perfect for pocket reference materials'
        ]
      }
    ],
    paperWeights: [
      {
        weight: '90gsm',
        category: 'Ultra Light',
        description: 'Ultra-lightweight paper, economical for mass distribution.',
        best_for: 'Mass mailings, inserts, and temporary promotions',
        features: ['Most economical', 'Easily recyclable', 'Light and easy to distribute']
      },
      {
        weight: '130gsm',
        category: 'Light',
        description: 'Light yet durable paper for standard marketing materials.',
        best_for: 'Flyers, promotional materials, and handouts',
        features: ['Good balance of quality and value', 'Standard weight for flyers', 'Cost-effective option']
      },
      {
        weight: '170gsm',
        category: 'Medium',
        description: 'Medium-weight paper ideal for professional marketing materials.',
        best_for: 'Business cards, menus, and promotional materials',
        features: ['Professional feel', 'Good substance', 'Excellent printability']
      },
      {
        weight: '250gsm',
        category: 'Heavy',
        description: 'Premium heavyweight paper for high-quality print materials.',
        best_for: 'Premium cards, product info, and high-end marketing',
        features: ['Substantial weight', 'Premium feel', 'Outstanding durability']
      },
      {
        weight: '300gsm',
        category: 'Premium',
        description: 'Extra-thick premium paper with luxury feel.',
        best_for: 'Luxury cards, presentation materials, and premium marketing',
        features: ['Luxury weight', 'Exceptional quality', 'Maximum durability']
      },
      {
        weight: '350gsm',
        category: 'Ultra Premium',
        description: 'Ultra-premium heavyweight paper for maximum impact.',
        best_for: 'Prestigious marketing materials and premium presentations',
        features: ['Maximum weight and durability', 'Exceptional quality', 'Luxury presentation']
      }
    ],
    
    paperFinishes: [
      {
        name: 'Uncoated',
        description: 'Natural feel paper with no coating, perfect for writing on.',
        benefits: 'Natural feel, can be written on, absorbs ink well, authentic look',
        best_for: 'Materials that need to be written on, elegant understated designs'
      },
      {
        name: 'Silk',
        description: 'Smooth paper with a subtle sheen that enhances color vibrancy while maintaining readability.',
        benefits: 'Subtle sheen, smooth texture, enhanced color reproduction, professional appearance',
        best_for: 'Business cards, menus, and professional marketing materials'
      },
      {
        name: 'Gloss',
        description: 'Shiny, reflective finish that makes colors pop dramatically.',
        benefits: 'Vibrant color reproduction, high-shine surface, crisp image details',
        best_for: 'Photo-rich designs, product cards, fashion materials'
      },
      {
        name: 'Matt',
        description: 'Sophisticated non-reflective finish with premium feel.',
        benefits: 'Non-reflective surface, sophisticated look, reduced glare',
        best_for: 'High-end cards, art prints, luxury marketing materials'
      }
    ],
    
    laminationOptions: [
      {
        name: 'No Lamination',
        description: 'Standard print finish with no additional coating.',
        pros: 'Most economical, eco-friendly, can be written on',
        cons: 'Less durable, susceptible to moisture damage'
      },
      {
        name: 'Matt Lamination',
        description: 'Protective coating with non-reflective finish for a sophisticated look.',
        pros: 'Fingerprint resistant, enhanced durability, premium soft-touch feel',
        cons: 'Slight additional cost, cannot be written on'
      },
      {
        name: 'Gloss Lamination',
        description: 'Shiny protective coating that enhances colors and provides excellent protection.',
        pros: 'Waterproof, highly durable, vibrant color enhancement',
        cons: 'Can show fingerprints, higher cost, creates glare in bright light'
      }
    ],
    sizeGuide: {
      description: 'A6 is half the size of A5, making it perfect for pocket-sized marketing materials and information cards.',
      comparisons: [
        { size: 'A7', relation: 'A6 is twice as large as A7 (business card size)' },
        { size: 'A5', relation: 'A6 is half the size of A5' },
        { size: 'A4', relation: 'A6 is quarter the size of A4' }
      ],
      common_uses: [
        'Event tickets',
        'Appointment cards',
        'Discount vouchers',
        'Loyalty cards',
        'Product info cards',
        'Price lists',
        'Contact information cards'
      ]
    },
    designTips: [
      'Keep important content at least 3mm from edges to avoid trim issues',
      'Ensure text is legible (minimum 8pt for body text, 10pt for headings)',
      'Use fewer words - focus on key information only',
      'Consider fold lines when designing to avoid cutting off important content',
      'Use high-resolution images (300dpi or higher) for best print quality',
      'Design in CMYK color mode for accurate color reproduction',
      'Include bleed (3mm) if you want images to extend to the edge of the card'
    ],
    price: '€0.05',
    moq: 100,
    leadTime: '3-5 business days'
  },
  {
    id: 'leaflets-a5',
    name: 'A5 Leaflets',
    category: 'Leaflets',
    description: 'Versatile A5 leaflets ideal for product catalogs, service information, and marketing materials. Perfect for businesses looking to make an impact with professional print materials.',
    features: [
      'Standard A5 size (148 x 210mm)',
      'Multiple fold options available',
      'Premium paper stocks from 130gsm - 300gsm',
      'Full-color double-sided printing with vibrant results',
      'Fast turnaround times with delivery in 3-5 business days',
      'Optional lamination finishes for enhanced durability',
      'Custom design services available',
      'Eco-friendly paper options'
    ],
    detailedDescription: 'A5 Leaflets are an excellent mid-sized marketing tool that strikes the perfect balance between content space and convenient handling. At 148 x 210mm, these versatile leaflets provide ample room for product details, service offerings, or promotional messaging while remaining compact enough for easy distribution and storage.\n\nOur premium A5 leaflets are printed on high-quality paper stocks ranging from 130gsm to 300gsm, with various finishes including uncoated, silk, gloss, and matt. We offer multiple folding options to help you present your information in the most effective way, whether you need a simple flat flyer, a half-fold brochure, or a more complex tri-fold or Z-fold design.\n\nAll A5 leaflets feature vibrant, full-color printing on both sides, allowing you to maximize your messaging space. Optional lamination (matt or gloss) provides enhanced durability and a premium feel, perfect for items that will be handled frequently or need to withstand environmental conditions.\n\nIdeal for product catalogs, service brochures, event programs, menus, direct mail campaigns, and promotional handouts, our A5 leaflets help you make a professional impression while effectively communicating your message.',
    specifications: [
      { name: 'Size', value: '148 x 210mm (A5)' },
      { name: 'Paper Weight', value: '90gsm - 350gsm' },
      { name: 'Print Quality', value: 'Full color, double-sided' },
      { name: 'Minimum Order', value: '100' },
      { name: 'Lead Time', value: '3-5 business days' },
      { name: 'Finishes Available', value: 'Matt, Gloss, Silk, Uncoated, Matt Laminated, Gloss Laminated' },
      { name: 'Lamination Options', value: 'None, Matt, Gloss' },
      { name: 'Fold Types', value: 'No Fold, Half Fold, Tri-Fold, Z-Fold, Gate Fold (additional charges may apply)' }
    ],
    images: [
      '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg',
      '/ifa/product/Bifold/Redpixel-bi-fold-Brochure-A4_900x600_02-800x533.jpg',
      '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_04-800x533.jpg'
    ],
    imageSrc: '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg',
    foldOptions: [
      {
        name: 'No Fold',
        description: 'Perfect for detailed product information and promotional flyers. Provides maximum space for content on a single sheet.',
        image: '/ifa/product/nofold/Reppixel_A4_flyer_printing02-1-800x533.jpg',
        dimensions: '148 x 210mm',
        benefits: [
          'Maximum uninterrupted space for content',
          'Clean, professional appearance',
          'Ideal for price lists and menus',
          'Great for handouts at events'
        ]
      },
      {
        name: 'Half Fold',
        description: 'Classic fold for easy reading, creating a 4-page booklet style. Excellent for simple brochures and event programs.',
        image: '/ifa/product/Bifold/Redpixel-bi-fold-Brochure-A4_900x600_02-800x533.jpg',
        dimensions: '74 x 210mm when folded',
        benefits: [
          'Creates natural page breaks for content organization',
          'Professional booklet feel',
          'Perfect for event programs or simple brochures',
          'Easy to handle and read'
        ]
      },
      {
        name: 'Tri-Fold',
        description: 'Divides the leaflet into three panels, providing six content areas. Ideal for step-by-step guides and product showcases.',
        image: '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_04-800x533.jpg',
        dimensions: '49.3 x 210mm when folded',
        benefits: [
          'Compact final size perfect for standard envelopes',
          'Six distinct panels for organized content',
          'Creates natural sequence for information flow',
          'Professional and versatile presentation'
        ]
      },
      {
        name: 'Z-Fold',
        description: 'Similar to tri-fold but panels fold in opposite directions, creating a Z shape when viewed from above. Great for timelines and processes.',
        image: '/ifa/product/Trifold/Redpixel_3-Fold-Brochure_DL_900x600_04-800x533.jpg',
        dimensions: '49.3 x 210mm when folded',
        benefits: [
          'Opens up in sequence',
          'Excellent for timelines or processes',
          'Creates visual interest',
          'Stands out from standard tri-folds'
        ]
      }
    ],
    paperWeights: [
      {
        weight: '90gsm',
        category: 'Ultra Light',
        description: 'Ultra-lightweight paper, economical for mass distribution.',
        best_for: 'Mass mailings, inserts, and temporary promotions',
        features: ['Most economical', 'Easily recyclable', 'Light and easy to distribute']
      },
      {
        weight: '130gsm',
        category: 'Light',
        description: 'Light yet durable paper for standard marketing materials.',
        best_for: 'Flyers, promotional materials, and handouts',
        features: ['Good balance of quality and value', 'Standard weight for flyers', 'Cost-effective option']
      },
      {
        weight: '170gsm',
        category: 'Medium',
        description: 'Medium-weight paper ideal for professional marketing materials.',
        best_for: 'Business brochures, menus, and professional leaflets',
        features: ['Professional feel', 'Good substance', 'Excellent printability']
      },
      {
        weight: '250gsm',
        category: 'Heavy',
        description: 'Premium heavyweight paper for high-quality print materials.',
        best_for: 'Premium brochures, product catalogs, and high-end marketing',
        features: ['Substantial weight', 'Premium feel', 'Outstanding durability']
      },
      {
        weight: '300gsm',
        category: 'Premium',
        description: 'Extra-thick premium paper with luxury feel.',
        best_for: 'Luxury brochures, presentation materials, and premium marketing',
        features: ['Luxury weight', 'Exceptional quality', 'Maximum durability']
      },
      {
        weight: '350gsm',
        category: 'Ultra Premium',
        description: 'Ultra-premium heavyweight paper for maximum impact.',
        best_for: 'Prestigious marketing materials and premium presentations',
        features: ['Maximum weight and durability', 'Exceptional quality', 'Luxury presentation']
      }
    ],
    
    paperFinishes: [
      {
        name: 'Uncoated',
        description: 'Natural feel paper with no coating, perfect for writing on.',
        benefits: 'Natural feel, can be written on, absorbs ink well, authentic look',
        best_for: 'Materials that need to be written on, elegant understated designs'
      },
      {
        name: 'Silk',
        description: 'Smooth paper with a subtle sheen that enhances color vibrancy while maintaining readability.',
        benefits: 'Subtle sheen, smooth texture, enhanced color reproduction, professional appearance',
        best_for: 'Business brochures, menus, and professional marketing materials'
      },
      {
        name: 'Gloss',
        description: 'Shiny, reflective finish that makes colors pop dramatically.',
        benefits: 'Vibrant color reproduction, high-shine surface, crisp image details',
        best_for: 'Photo-rich designs, product catalogs, fashion materials'
      },
      {
        name: 'Matt',
        description: 'Sophisticated non-reflective finish with premium feel.',
        benefits: 'Non-reflective surface, sophisticated look, reduced glare',
        best_for: 'High-end brochures, art prints, luxury marketing materials'
      }
    ],
    
    laminationOptions: [
      {
        name: 'No Lamination',
        description: 'Standard print finish with no additional coating.',
        pros: 'Most economical, eco-friendly, can be written on',
        cons: 'Less durable, susceptible to moisture damage'
      },
      {
        name: 'Matt Lamination',
        description: 'Protective coating with non-reflective finish for a sophisticated look.',
        pros: 'Fingerprint resistant, enhanced durability, premium soft-touch feel',
        cons: 'Slight additional cost, cannot be written on'
      },
      {
        name: 'Gloss Lamination',
        description: 'Shiny protective coating that enhances colors and provides excellent protection.',
        pros: 'Waterproof, highly durable, vibrant color enhancement',
        cons: 'Can show fingerprints, higher cost, creates glare in bright light'
      }
    ],
    sizeGuide: {
      description: 'A5 is half the size of A4, making it perfect for compact yet impactful marketing materials.',
      comparisons: [
        { size: 'A6', relation: 'A5 is twice as large as A6' },
        { size: 'A4', relation: 'A5 is half the size of A4' },
        { size: 'A3', relation: 'A5 is quarter the size of A3' }
      ],
      common_uses: [
        'Promotional flyers',
        'Product info sheets',
        'Menus',
        'Direct mail pieces',
        'Event programs',
        'Instruction manuals',
        'Mini catalogs'
      ]
    },
    designTips: [
      'Keep important content at least 5mm from edges to avoid trim issues',
      'Ensure text is legible (minimum 8pt for body text, 12pt for headings)',
      'Consider fold lines when designing to avoid cutting off important content',
      'Use high-resolution images (300dpi or higher) for best print quality',
      'Design in CMYK color mode for accurate color reproduction',
      'Include bleed (3mm) if you want images to extend to the edge of the page'
    ],
    faqs: [
      {
        question: 'What is the difference between the paper weights?',
        answer: 'Paper weight is measured in gsm (grams per square meter). Higher gsm indicates thicker, more substantial paper. Our 90gsm is ultra-lightweight and economical. 130gsm offers good durability for standard flyers. 170gsm provides a professional feel with good substance. 250gsm offers premium weight similar to thin card. 300gsm provides a luxury card-like feel with excellent durability. 350gsm is our maximum weight, offering ultimate premium feel similar to greeting cards.'
      },
      {
        question: 'What\'s the difference between the paper finishes?',
        answer: 'Uncoated paper has a natural feel and is easy to write on. Silk has a subtle sheen with smooth finish that\'s not too glossy. Gloss has a shiny reflective coating that makes colors pop. Matt has a non-reflective finish with sophisticated appearance. Lamination adds a plastic film over the paper for water resistance and enhanced durability, available in both matt and gloss finishes.'
      },
      {
        question: 'Do you offer eco-friendly paper options?',
        answer: 'Yes, we offer recycled paper options for all our leaflets. Our standard uncoated stock contains at least 30% recycled content, and we offer 100% recycled options on request. All our papers come from FSC-certified sustainable sources.'
      },
      {
        question: 'What resolution should my artwork be?',
        answer: 'For best print quality, your artwork should be 300dpi (dots per inch) at the actual print size. Lower resolutions may result in pixelated or blurry images. We recommend designing in CMYK color mode rather than RGB for more accurate color reproduction.'
      },
      {
        question: 'How should I prepare my file for printing?',
        answer: 'Please provide print-ready PDF files with 3mm bleed on all sides if your design extends to the edge of the page. Include crop marks, and ensure all fonts are embedded or converted to outlines. We also accept high-resolution JPEG files, though PDF is preferred for best results.'
      },
      {
        question: 'Can I get samples before ordering?',
        answer: 'Yes, we offer a sample pack containing examples of our different paper stocks, finishes, and fold options. Please contact our customer service team to request a free sample pack.'
      }
    ],
    price: '€0.08',
    moq: 100,
    leadTime: '3-5 business days',
    bulkDiscounts: [
      { quantity: 500, discount: '10%' },
      { quantity: 1000, discount: '15%' },
      { quantity: 2500, discount: '20%' },
      { quantity: 5000, discount: '25%' }
    ]
  },
  {
    id: 'leaflets-a4',
    name: 'A4 Leaflets',
    category: 'Leaflets',
    description: 'Large format A4 leaflets perfect for detailed brochures, catalogs, and professional marketing materials. Ideal for businesses seeking comprehensive print materials with maximum content space.',
    features: [
      'Standard A4 size (210 x 297mm)',
      'Multiple fold options available',
      'Premium paper stocks from 90gsm - 350gsm',
      'Full-color double-sided printing with vibrant results',
      'Fast turnaround times with delivery in 3-5 business days',
      'Optional lamination finishes for enhanced durability',
      'Custom design services available',
      'Eco-friendly paper options'
    ],
    detailedDescription: 'A4 Leaflets are our most versatile and popular printed marketing material. At 210 x 297mm, these standard-sized leaflets offer the perfect balance between content space and practical handling.\n\nOur premium A4 leaflets are printed on high-quality paper stocks ranging from 90gsm to 350gsm, with various finishes including uncoated, silk, gloss, and matt. We offer multiple folding options to help you present your information in the most effective way, from flat sheets for maximum visual impact to tri-folds for organized content presentation.\n\nAll A4 leaflets feature vibrant, full-color printing on both sides, allowing you to maximize your messaging space. Optional lamination (matt or gloss) provides enhanced durability and a premium feel, perfect for items that will be handled frequently or need to withstand environmental conditions.\n\nIdeal for product catalogs, company brochures, event programs, menus, informational handouts, and promotional materials, our A4 leaflets help you make a professional impression while effectively communicating detailed information.',
    specifications: [
      { name: 'Size', value: '210 x 297mm (A4)' },
      { name: 'Paper Weight', value: '90gsm - 350gsm' },
      { name: 'Print Quality', value: 'Full color, double-sided' },
      { name: 'Minimum Order', value: '100' },
      { name: 'Lead Time', value: '3-5 business days' },
      { name: 'Finishes Available', value: 'Matt, Gloss, Silk, Uncoated, Matt Laminated, Gloss Laminated' },
      { name: 'Lamination Options', value: 'None, Matt, Gloss' },
      { name: 'Fold Types', value: 'No Fold, Half Fold, Tri-Fold, Z-Fold (additional charges may apply)' }
    ],
    images: [
      '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg',
      '/ifa/product/Bifold/Bifold.png',
      '/ifa/product/Trifold/Trifold.png'
    ],
    imageSrc: '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg',
    foldOptions: [
      {
        name: 'No Fold',
        description: 'Perfect for detailed brochures, posters, and information sheets. Provides maximum space for content on a single sheet.',
        image: '/ifa/product/nofold/Flyer-in-Hand-A4-800x533 A4 size guide.jpg',
        dimensions: '210 x 297mm',
        benefits: [
          'Maximum uninterrupted space for content',
          'Ideal for information sheets and posters',
          'Perfect for detailed content and imagery',
          'Most economical option'
        ]
      },
      {
        name: 'Half Fold',
        description: 'Classic fold creating a 4-page booklet at A5 size. Perfect for menus, event programs, and simple brochures.',
        image: '/ifa/product/Bifold/Bifold.png',
        dimensions: '105 x 297mm when folded',
        benefits: [
          'Creates a booklet format with clear page breaks',
          'Four distinct page areas',
          'Professional presentation',
          'Perfect for menus and event programs'
        ]
      },
      {
        name: 'Tri-Fold',
        description: 'Divides the leaflet into three panels, creating six content areas for organized information presentation.',
        image: '/ifa/product/Trifold/Trifold.png',
        dimensions: '70 x 297mm when folded',
        benefits: [
          'Six distinct panels for organized content',
          'Perfect for step-by-step guides',
          'Creates natural sequence for information flow',
          'Folds to a convenient size for distribution'
        ]
      }
    ],
    paperWeights: [
      {
        weight: '90gsm',
        category: 'Ultra Light',
        description: 'Ultra-lightweight paper, economical for mass distribution.',
        best_for: 'Mass mailings, inserts, and temporary promotions',
        features: ['Most economical', 'Easily recyclable', 'Light and easy to distribute']
      },
      {
        weight: '130gsm',
        category: 'Light',
        description: 'Light yet durable paper for standard marketing materials.',
        best_for: 'Flyers, promotional materials, and handouts',
        features: ['Good balance of quality and value', 'Standard weight for flyers', 'Cost-effective option']
      },
      {
        weight: '170gsm',
        category: 'Medium',
        description: 'Medium-weight paper ideal for professional marketing materials.',
        best_for: 'Business brochures, menus, and professional leaflets',
        features: ['Professional feel', 'Good substance', 'Excellent printability']
      },
      {
        weight: '250gsm',
        category: 'Heavy',
        description: 'Premium heavyweight paper for high-quality print materials.',
        best_for: 'Premium brochures, product catalogs, and high-end marketing',
        features: ['Substantial weight', 'Premium feel', 'Outstanding durability']
      },
      {
        weight: '300gsm',
        category: 'Premium',
        description: 'Extra-thick premium paper with luxury feel.',
        best_for: 'Luxury brochures, presentation materials, and premium marketing',
        features: ['Luxury weight', 'Exceptional quality', 'Maximum durability']
      },
      {
        weight: '350gsm',
        category: 'Ultra Premium',
        description: 'Ultra-premium heavyweight paper for maximum impact.',
        best_for: 'Prestigious marketing materials and premium presentations',
        features: ['Maximum weight and durability', 'Exceptional quality', 'Luxury presentation']
      }
    ],
    
    paperFinishes: [
      {
        name: 'Uncoated',
        description: 'Natural feel paper with no coating, perfect for writing on.',
        benefits: 'Natural feel, can be written on, absorbs ink well, authentic look',
        best_for: 'Materials that need to be written on, elegant understated designs'
      },
      {
        name: 'Silk',
        description: 'Smooth paper with a subtle sheen that enhances color vibrancy while maintaining readability.',
        benefits: 'Subtle sheen, smooth texture, enhanced color reproduction, professional appearance',
        best_for: 'Business brochures, menus, and professional marketing materials'
      },
      {
        name: 'Gloss',
        description: 'Shiny, reflective finish that makes colors pop dramatically.',
        benefits: 'Vibrant color reproduction, high-shine surface, crisp image details',
        best_for: 'Photo-rich designs, product catalogs, fashion materials'
      },
      {
        name: 'Matt',
        description: 'Sophisticated non-reflective finish with premium feel.',
        benefits: 'Non-reflective surface, sophisticated look, reduced glare',
        best_for: 'High-end brochures, art prints, luxury marketing materials'
      }
    ],
    
    laminationOptions: [
      {
        name: 'No Lamination',
        description: 'Standard print finish with no additional coating.',
        pros: 'Most economical, eco-friendly, can be written on',
        cons: 'Less durable, susceptible to moisture damage'
      },
      {
        name: 'Matt Lamination',
        description: 'Protective coating with non-reflective finish for a sophisticated look.',
        pros: 'Fingerprint resistant, enhanced durability, premium soft-touch feel',
        cons: 'Slight additional cost, cannot be written on'
      },
      {
        name: 'Gloss Lamination',
        description: 'Shiny protective coating that enhances colors and provides excellent protection.',
        pros: 'Waterproof, highly durable, vibrant color enhancement',
        cons: 'Can show fingerprints, higher cost, creates glare in bright light'
      }
    ],
    sizeGuide: {
      description: 'A4 is the most common paper size worldwide, making it perfect for standard marketing materials and informational content.',
      comparisons: [
        { size: 'A5', relation: 'A4 is twice as large as A5' },
        { size: 'A3', relation: 'A4 is half the size of A3' },
        { size: 'US Letter', relation: 'A4 is slightly taller and narrower than US Letter' }
      ],
      common_uses: [
        'Business brochures',
        'Product catalogs',
        'Informational handouts',
        'Menus',
        'Event programs',
        'Promotional materials',
        'Technical documentation'
      ]
    },
    designTips: [
      'Keep important content at least 3mm from edges to avoid trim issues',
      'Ensure text is legible (minimum 9pt for body text, 12pt for headings)',
      'Consider fold lines when designing to avoid cutting off important content',
      'Use high-resolution images (300dpi or higher) for best print quality',
      'Design in CMYK color mode for accurate color reproduction',
      'Include bleed (3mm) if you want images to extend to the edge of the page',
      'Consider how your design looks in different folded configurations'
    ],
    price: '€0.12',
    moq: 100,
    leadTime: '3-5 business days',
    bulkDiscounts: [
      { quantity: 500, discount: '10%' },
      { quantity: 1000, discount: '15%' },
      { quantity: 2500, discount: '20%' },
      { quantity: 5000, discount: '25%' }
    ]
  },
  {
    id: 'leaflets-a3',
    name: 'A3 Leaflets',
    category: 'Leaflets',
    description: 'Large format A3 leaflets perfect for posters, detailed presentations, and high-impact marketing materials. Ideal for businesses looking to make a bold visual statement with professional print materials.',
    features: [
      'Standard A3 size (297 x 420mm)',
      'Multiple fold options available',
      'Premium paper stocks from 90gsm - 350gsm',
      'Full-color double-sided printing with vibrant results',
      'Fast turnaround times with delivery in 3-5 business days',
      'Optional lamination finishes for enhanced durability',
      'Custom design services available',
      'Eco-friendly paper options'
    ],
    detailedDescription: 'A3 Leaflets are our largest standard leaflet size, providing maximum visual impact and content space for your marketing materials. At 297 x 420mm, these versatile leaflets offer extensive room for product details, service offerings, or promotional messaging when you need to make a big impression.\n\nOur premium A3 leaflets are printed on high-quality paper stocks ranging from 90gsm to 350gsm, with various finishes including uncoated, silk, gloss, and matt. We offer multiple folding options to help you present your information in the most effective way, whether you need a simple poster, a half-fold brochure, or a more complex quarter-fold design.\n\nAll A3 leaflets feature vibrant, full-color printing on both sides, allowing you to maximize your messaging space. Optional lamination (matt or gloss) provides enhanced durability and a premium feel, perfect for display items or materials that need to withstand frequent handling.\n\nIdeal for posters, large format brochures, technical documentation, architectural plans, presentation materials, and exhibition displays, our A3 leaflets help you make a dramatic visual impact while effectively communicating detailed information.',
    specifications: [
      { name: 'Size', value: '297 x 420mm (A3)' },
      { name: 'Paper Weight', value: '90gsm - 350gsm' },
      { name: 'Print Quality', value: 'Full color, double-sided' },
      { name: 'Minimum Order', value: '100' },
      { name: 'Lead Time', value: '3-5 business days' },
      { name: 'Finishes Available', value: 'Matt, Gloss, Silk, Uncoated, Matt Laminated, Gloss Laminated' },
      { name: 'Lamination Options', value: 'None, Matt, Gloss' },
      { name: 'Fold Types', value: 'No Fold, Half Fold, Quarter Fold, Z-Fold (additional charges may apply)' }
    ],
    images: [
      '/ifa/product/nofold/Largetrifold.jpg',
      '/ifa/product/Bifold/Redpixel_3-Fold-Brochure_DL_900x600_01-800x533.jpg',
      '/ifa/product/Trifold/Square Trifold.png'
    ],
    imageSrc: '/ifa/product/nofold/Largetrifold.jpg',
    foldOptions: [
      {
        name: 'No Fold',
        description: 'Perfect for posters, large format displays, and detailed presentations. Provides maximum space for content on a single sheet.',
        image: '/ifa/product/nofold/Largetrifold.jpg',
        dimensions: '297 x 420mm',
        benefits: [
          'Maximum uninterrupted space for content',
          'Ideal for posters and technical drawings',
          'Perfect for detailed charts and diagrams',
          'High visual impact for display purposes'
        ]
      },
      {
        name: 'Half Fold',
        description: 'Classic fold for easy reading, creating a 4-page booklet style at A4 size. Excellent for large brochures and presentation materials.',
        image: '/ifa/product/Bifold/Redpixel_3-Fold-Brochure_DL_900x600_01-800x533.jpg',
        dimensions: '148.5 x 420mm when folded',
        benefits: [
          'Creates natural page breaks for content organization',
          'Professional large booklet feel',
          'Perfect for presentation materials and portfolios',
          'Manageable size while retaining visual impact'
        ]
      },
      {
        name: 'Quarter Fold',
        description: 'Divides the leaflet into four sections, providing eight content areas. Ideal for comprehensive information and multi-page presentations.',
        image: '/ifa/product/Trifold/Square Trifold.png',
        dimensions: '74.25 x 420mm when folded',
        benefits: [
          'Eight distinct panels for organized content',
          'Perfect for detailed step-by-step guides',
          'Creates natural sequence for information flow',
          'Folds down to a convenient size for distribution'
        ]
      }
    ],
    paperWeights: [
      {
        weight: '90gsm',
        category: 'Ultra Light',
        description: 'Ultra-lightweight paper, economical for mass distribution.',
        best_for: 'Mass mailings, inserts, and temporary promotions',
        features: ['Most economical', 'Easily recyclable', 'Light and easy to distribute']
      },
      {
        weight: '130gsm',
        category: 'Light',
        description: 'Light yet durable paper for standard marketing materials.',
        best_for: 'Flyers, promotional materials, and handouts',
        features: ['Good balance of quality and value', 'Standard weight for flyers', 'Cost-effective option']
      },
      {
        weight: '170gsm',
        category: 'Medium',
        description: 'Medium-weight paper ideal for professional marketing materials.',
        best_for: 'Business brochures, menus, and professional leaflets',
        features: ['Professional feel', 'Good substance', 'Excellent printability']
      },
      {
        weight: '250gsm',
        category: 'Heavy',
        description: 'Premium heavyweight paper for high-quality print materials.',
        best_for: 'Premium brochures, product catalogs, and high-end marketing',
        features: ['Substantial weight', 'Premium feel', 'Outstanding durability']
      },
      {
        weight: '300gsm',
        category: 'Premium',
        description: 'Extra-thick premium paper with luxury feel.',
        best_for: 'Luxury brochures, presentation materials, and premium marketing',
        features: ['Luxury weight', 'Exceptional quality', 'Maximum durability']
      },
      {
        weight: '350gsm',
        category: 'Ultra Premium',
        description: 'Ultra-premium heavyweight paper for maximum impact.',
        best_for: 'Prestigious marketing materials and premium presentations',
        features: ['Maximum weight and durability', 'Exceptional quality', 'Luxury presentation']
      }
    ],
    
    paperFinishes: [
      {
        name: 'Uncoated',
        description: 'Natural feel paper with no coating, perfect for writing on.',
        benefits: 'Natural feel, can be written on, absorbs ink well, authentic look',
        best_for: 'Materials that need to be written on, elegant understated designs'
      },
      {
        name: 'Silk',
        description: 'Smooth paper with a subtle sheen that enhances color vibrancy while maintaining readability.',
        benefits: 'Subtle sheen, smooth texture, enhanced color reproduction, professional appearance',
        best_for: 'Business brochures, menus, and professional marketing materials'
      },
      {
        name: 'Gloss',
        description: 'Shiny, reflective finish that makes colors pop dramatically.',
        benefits: 'Vibrant color reproduction, high-shine surface, crisp image details',
        best_for: 'Photo-rich designs, product catalogs, fashion materials'
      },
      {
        name: 'Matt',
        description: 'Sophisticated non-reflective finish with premium feel.',
        benefits: 'Non-reflective surface, sophisticated look, reduced glare',
        best_for: 'High-end brochures, art prints, luxury marketing materials'
      }
    ],
    
    laminationOptions: [
      {
        name: 'No Lamination',
        description: 'Standard print finish with no additional coating.',
        pros: 'Most economical, eco-friendly, can be written on',
        cons: 'Less durable, susceptible to moisture damage'
      },
      {
        name: 'Matt Lamination',
        description: 'Protective coating with non-reflective finish for a sophisticated look.',
        pros: 'Fingerprint resistant, enhanced durability, premium soft-touch feel',
        cons: 'Slight additional cost, cannot be written on'
      },
      {
        name: 'Gloss Lamination',
        description: 'Shiny protective coating that enhances colors and provides excellent protection.',
        pros: 'Waterproof, highly durable, vibrant color enhancement',
        cons: 'Can show fingerprints, higher cost, creates glare in bright light'
      }
    ],
    sizeGuide: {
      description: 'A3 is twice the size of A4, making it perfect for large format display materials and detailed information presentation.',
      comparisons: [
        { size: 'A4', relation: 'A3 is twice as large as A4' },
        { size: 'A5', relation: 'A3 is four times the size of A5' },
        { size: 'A2', relation: 'A3 is half the size of A2' }
      ],
      common_uses: [
        'Posters and display materials',
        'Technical documentation',
        'Architectural plans',
        'Conference materials',
        'Detailed product showcases',
        'Educational materials',
        'Exhibition displays'
      ]
    },
    designTips: [
      'Keep important content at least 5mm from edges to avoid trim issues',
      'Ensure text is legible when viewed from a distance',
      'Consider fold lines when designing to avoid cutting off important content',
      'Use high-resolution images (300dpi or higher) for best print quality',
      'Design in CMYK color mode for accurate color reproduction',
      'Include bleed (3mm) if you want images to extend to the edge of the page',
      'Balance text size with viewing distance - larger format allows for more detail'
    ],
    price: '€0.20',
    moq: 100,
    leadTime: '3-5 business days'
  },
  {
    id: 'twisted-handle-brown-bags',
    name: 'Twisted Handle Brown Bags',
    category: 'Retail Packaging',
    hidden: true,
    description: 'Premium twisted handle brown paper bags with elegant design and exceptional durability.',
    features: [
      'Strong twisted paper handles for secure carrying',
      'Premium brown kraft paper with eco-friendly appeal',
      'Available in Large, Medium, and Small sizes',
      'Full-color digital CMYK printing for unlimited color options',
      'Exceptionally sturdy construction for heavier items',
      'Weekly delivery service available'
    ],
    detailedDescription: 'Our brown kraft twisted handle paper bags combine eco-friendly aesthetics with premium functionality, making them ideal for brands that want to showcase their environmental consciousness while delivering a high-end shopping experience. The natural brown kraft finish provides a rustic, artisanal appeal that resonates with today\'s environmentally-aware consumers.\n\nUnlike traditional printing methods, our digital CMYK printing technology allows for unlimited color options with exceptional color accuracy and fine detail reproduction. This means your logos, graphics, and branding elements can be reproduced exactly as designed, regardless of complexity. The larger the print area, the more the cost scales proportionally, allowing for flexible budgeting options.\n\nAvailable in three perfectly proportioned sizes to accommodate various products: Small (8"×4.5"×10"), Medium (10"×5"×13"), and Large (12"×6"×15.5"). Each bag features reinforced bottoms and sturdy twisted paper handles that can support substantial weight, making them suitable for boutiques, gift shops, specialty food retailers, and premium brand promotions.',
    specifications: [
      { name: 'Material', value: 'Premium brown kraft paper (130-170gsm)' },
      { name: 'Handle Type', value: 'Twisted paper with reinforced attachment' },
      { name: 'Color', value: 'Natural brown kraft' },
      { name: 'Size Options', value: 'Small (8"×4.5"×10"), Medium (10"×5"×13"), Large (12"×6"×15.5")' },
      { name: 'Print Method', value: 'Digital CMYK printing for detailed, vibrant graphics' },
      { name: 'Print Coverage', value: 'Full exterior custom printing with scaling pricing based on print area' },
      { name: 'Minimum Order', value: '500 units' },
      { name: 'Production Time', value: '10-14 business days' },
      { name: 'Special Features', value: 'Reinforced bottom, eco-friendly materials, sturdy construction' },
      { name: 'Delivery Options', value: 'Weekly scheduled delivery service available' },
    ],
    images: [
      '/images/products/twisted-handle-brown-bags/1.png',
      '/images/products/twisted-handle-brown-bags/2.png',
      '/images/products/twisted-handle-brown-bags/3.png',
      '/images/products/twisted-handle-brown-bags/4.png',
      '/images/products/twisted-handle-brown-bags/5.png',
      '/images/products/twisted-handle-brown-bags/6.png'
    ],
    imageSrc: '/images/products/twisted-handle-brown-bags/1.png',
    price: 'Starting at €0.38 per unit',
    moq: 500,
    leadTime: '10-14 business days',
    applications: [
      'Eco-conscious Retail & Boutiques',
      'Organic & Natural Product Stores',
      'Artisanal Food & Craft Shops',
      'Sustainable Fashion Brands',
      'Farm Shops & Farmers Markets',
      'Premium Food & Confectionery',
      'Eco-friendly Product Launches',
      'Specialty Gift Shops'
    ],
    faq: [
      {
        question: 'How does digital CMYK printing pricing work?',
        answer: 'Digital CMYK printing costs are calculated based on the size of the printed area. The larger the graphic or logo you want to print, the higher the cost. This allows for flexible budgeting while still achieving vibrant, high-quality prints with unlimited color options.'
      },
      {
        question: 'Can I order different sizes in the same order?',
        answer: 'Yes, you can order a mix of sizes within the same order, provided you meet the minimum quantity requirement for each size variant.'
      },
      {
        question: 'What types of graphics work best with digital CMYK printing?',
        answer: 'Digital CMYK printing excels with photographic images, gradients, multi-colored designs, and fine text. Unlike traditional printing, there\'s no limit to the number of colors you can use, making it perfect for complex logos and detailed artwork.'
      },
      {
        question: 'How eco-friendly are these brown kraft bags?',
        answer: 'Our brown kraft bags are made from sustainably sourced materials that are fully recyclable, biodegradable, and compostable. We use eco-friendly inks in our printing process, making these bags an excellent choice for environmentally conscious brands.'
      },
      {
        question: 'Can I add special finishes to these bags?',
        answer: 'Yes, we offer options including spot UV, foil stamping, embossing, and matte or gloss selective coating to enhance your design and create eye-catching contrast against the natural kraft background.'
      }
    ],
    weeklyDelivery: 'Our premium weekly delivery service ensures your business always has the right amount of branded packaging on hand. We establish a consistent delivery schedule tailored to your specific needs, helping you maintain adequate inventory without requiring large storage areas. Our account managers monitor your usage patterns to recommend optimal order quantities, reducing waste and controlling costs. This reliable service enhances your professional image while simplifying operations.'
  },
  {
    id: 'printed-napkins',
    name: 'Printed Napkins',
    category: 'Branded Items',
    hidden: true,
    url: '/custom-printed-napkins',
    description: 'Custom printed napkins in 10 × 10 cm cocktail, 10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm. From 25 napkins. The price is confirmed on the quote.',
    features: [
      '10 × 10 cm cocktail napkins',
      '10 × 20, 12 × 20, 15 × 20 and 20 × 20 cm',
      'Full colour or 1 colour',
      'From 25 napkins',
      'Your logo or wording',
      'Price confirmed before printing',
    ],
    detailedDescription: 'Custom printed napkins for restaurants, cafés and caterers. Choose 10 × 10 cm cocktail, 10 × 20 cm, 12 × 20 cm, 15 × 20 cm or 20 × 20 cm, then full colour or 1 colour. The minimum is 25 napkins. Add the order to a quote and we confirm the price before printing.',
    specifications: [
      { name: 'Sizes', value: '10 × 10 cm cocktail, 10 × 20 cm, 12 × 20 cm, 15 × 20 cm, 20 × 20 cm' },
      { name: 'Print', value: 'Full colour or 1 colour' },
      { name: 'Minimum order', value: '25 napkins' },
      { name: 'Price', value: 'Confirmed on the quote' },
    ],
    images: [
      '/images/napkins/cocktail-napkin-salty-cod-ireland.webp',
      '/images/napkins/cocktail-napkin-tamarind-lane-ireland.webp',
    ],
    imageSrc: '/images/napkins/cocktail-napkin-salty-cod-ireland.webp',
    moq: 25,
    leadTime: 'Quoted with the order'
  },
  {
    id: 'luxury-tissue-paper',
    name: 'Luxury Tissue Paper',
    category: 'Branded Items',
    url: '/luxury-tissue-paper-ireland',
    description: 'Plain acid-free luxury colour tissue paper for Irish boutiques, gift shops and florists. 500 × 750 mm sheets, 480 per case, €29.99 + VAT.',
    features: [
      'Acid-free, colour-fast tissue',
      '500 × 750 mm sheets',
      '480 sheets per case',
      '15 stock colours',
      '€29.99 + VAT per case',
      '10% off from 5 cases, 20% off from 10 cases',
    ],
    detailedDescription: 'Luxury colour tissue paper for Irish retail, gifting and floristry. Each case holds 480 acid-free sheets measuring 500 × 750 mm. Choose from 15 stock colours. €29.99 + VAT per case, with 10% off from 5 cases and 20% off from 10 cases. Delivered nationwide from Ashbourne, Co. Meath.',
    specifications: [
      { name: 'Sheet size', value: '500 × 750 mm (50 cm × 75 cm)' },
      { name: 'Pack', value: '480 sheets per case' },
      { name: 'Price', value: '€29.99 + VAT per case' },
      { name: '5+ cases', value: '10% off' },
      { name: '10+ cases', value: '20% off' },
      { name: 'Colours', value: 'White, Black, Baby Pink, Cerise, Red, Orange, Yellow, Lime Green, Bottle Green, Pacific Blue, Royal Blue, Lavender, Purple (Violet), Chocolate Brown, Wine' },
      { name: 'Finish', value: 'Plain, acid-free, colour-fast' },
      { name: 'Delivery', value: 'Nationwide Ireland from Ashbourne, Co. Meath' },
    ],
    images: [
      '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-blue.jpg',
      '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-green.jpg',
      '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-pink.jpg',
    ],
    imageSrc: '/images/products/luxury-tissue-paper/luxury-tissue-paper-ireland-blue.jpg',
    price: '€29.99 + VAT per case',
    moq: 1,
    leadTime: 'Stock colours, nationwide delivery',
  },
  ...clothingProducts,
  {
    id: 'business-cards-ireland',
    name: 'Business Cards',
    category: 'Leaflets',
    url: '/business-cards-ireland',
    description: 'Standard 85 × 55 mm business cards on 350 gsm card. €35 for 100, with 2 day delivery in Dublin and 4–6 days for the rest of Ireland.',
    features: [
      '85 × 55 mm',
      '350 gsm card',
      '€35 for 100, €60 for 200, €75 for 300, €160 for 1,000',
      '2 day delivery in Dublin',
      '4–6 days for the rest of Ireland',
    ],
    specifications: [
      { name: 'Size', value: '85 × 55 mm' },
      { name: 'Stock', value: '350 gsm' },
      { name: 'Quantities', value: '100, 200, 300, 1,000' },
      { name: 'Dublin delivery', value: '2 days' },
      { name: 'Rest of Ireland', value: '4–6 days' },
    ],
    images: [
      '/images/products/business-cards/business-cards-ireland-stack.jpg',
      '/images/products/business-cards/business-cards-ireland-fan.jpg',
    ],
    imageSrc: '/images/products/business-cards/business-cards-ireland-stack.jpg',
    price: 'From €35',
    moq: 100,
    leadTime: '2 days Dublin, 4–6 days rest of Ireland',
  },
  {
    id: 'beer-mats-ireland',
    name: 'Printed Beer Mats',
    category: 'Coasters',
    url: BEER_MAT_PATH,
    searchAliases: ['beer mats', 'bar mats', 'pub mats', 'printed beer mats', 'custom beer mats', 'logo beer mats'],
    description: `Custom printed beer mats on ${BEER_MAT_BOARD}. Square, round, oval, heart, bottle cap or a custom shape. Full colour, one side or both, from ${formatBeerQty(BEER_MAT_QTY[0])}. No price on the page.`,
    features: [
      BEER_MAT_BOARD,
      'Square, round, oval, heart, bottle cap or custom',
      'Full colour, one side or both',
      'Gold or silver foil on shrink-wrapped mats',
      `From ${formatBeerQty(BEER_MAT_QTY[0])}`,
    ],
    specifications: [
      { name: 'Board', value: BEER_MAT_BOARD },
      { name: 'Print', value: 'Full colour, one side or both. 3 mm bleed' },
      { name: 'Foil', value: 'Gold or silver on the front, shrink-wrapped mats only' },
      { name: 'Quantities', value: BEER_MAT_QTY.map(formatBeerQty).join(', ') },
    ],
    price: 'Quote on request',
    moq: BEER_MAT_QTY[0],
    leadTime: 'Confirmed with the quote',
  },
  {
    id: 'printed-balloons-ireland',
    name: 'Printed Balloons',
    category: 'Balloons',
    url: BALLOON_PATH,
    searchAliases: ['balloons', 'printed balloons', 'logo balloons', 'latex balloons', 'heart balloons', 'promotional balloons'],
    description: 'Custom printed latex balloons. 33 cm, 60 cm and 90 cm rounds, plus a 44 cm heart, on 1 mm biodegradable latex. Screen printed in one colour, one side or both. No price on the page.',
    features: [
      '1 mm biodegradable latex',
      '33 cm, 60 cm, 90 cm, and a 44 cm heart',
      'One colour, one side or both',
      'Ribbons, sticks, pumps and balloon trees',
      '33 cm from 25. Heart, 60 cm and 90 cm from 5',
    ],
    specifications: [
      { name: 'Material', value: '1 mm biodegradable latex' },
      { name: 'Print', value: 'Screen printed in one colour' },
      { name: 'Sizes', value: '33 cm round, heart 44 cm, 60 cm round, 90 cm round' },
      { name: 'Minimum', value: '25 for 33 cm. 5 for the heart, 60 cm and 90 cm' },
    ],
    price: 'Quote on request',
    leadTime: 'Confirmed with the quote',
  },
  {
    id: 'printed-coasters-ireland',
    name: 'Printed Coasters',
    category: 'Coasters',
    url: '/printed-coasters-ireland',
    searchAliases: ['coasters', 'beer mats', 'beer mat printing', 'bar coasters', '8 ply coasters', 'round coasters', '9x9 coasters'],
    description: 'Custom printed coasters. Round 9 × 9 cm, 8 ply, full colour on one or both sides, from 50.',
    features: [
      'Round 9 × 9 cm',
      '8 ply',
      'Full colour, one side or both',
      'From 50 coasters',
    ],
    specifications: [
      { name: 'Size', value: 'Round 9 × 9 cm' },
      { name: 'Board', value: '8 ply' },
      { name: 'Print', value: 'Full colour, one side or both' },
      { name: 'Minimum', value: '50' },
    ],
    imageSrc: '/images/coasters/coaster-harbour-bean-ireland.webp',
    price: 'Quote online',
    moq: 50,
    leadTime: 'Quoted with the order',
  },
  {
    id: 'ncr-pads-ireland',
    name: 'NCR Pads (Invoice & Docket Books)',
    category: 'NCR Books',
    url: '/ncr-pads-ireland',
    searchAliases: ['ncr books', 'ncr pads', 'invoice books', 'docket books', 'duplicate books', 'triplicate books', 'carbonless pads'],
    description: 'Custom printed NCR invoice and docket books in duplicate or triplicate. A6, A5 and A4, 25, 50 or 100 sets per pad, optional numbering with PMS printing.',
    features: [
      'Duplicate (2-part) or triplicate (3-part)',
      'A6, A5 and A4 sizes',
      '25, 50 or 100 sets per pad',
      'Full colour or PMS printing',
      'Optional numbering (PMS printing only)',
      'Upper or left bound',
    ],
    specifications: [
      { name: 'Sizes', value: 'A6, A5, A4' },
      { name: 'Parts', value: '2-part or 3-part' },
      { name: 'Sets per pad', value: '25, 50, 100' },
      { name: 'Binding', value: 'Upper or left bound' },
      { name: 'Numbering', value: 'PMS printing only' },
    ],
    images: [
      '/images/products/ncr-pads/ncr-pads-ireland-triplicate-book.webp',
      '/images/products/ncr-pads/ncr-pads-ireland-duplicate-pad-desk.webp',
      '/images/products/ncr-pads/ncr-pads-ireland-invoice-book.webp',
    ],
    imageSrc: '/images/products/ncr-pads/ncr-pads-ireland-triplicate-book.webp',
    price: 'Call / email for price',
    leadTime: 'Call or email back with price',
  },
  {
    id: 'rubber-stamps-ireland',
    name: 'Rubber Stamps',
    category: 'Stamps',
    url: '/rubber-stamps',
    description: 'Custom self-inking and traditional rubber stamps for business and personal use. Business stamps, signature stamps and company logo stamps, same-day service available.',
    imageSrc: '/images/rubber-stamps/RubberStamp_10.jpg',
    price: 'From €15.00',
    leadTime: '1-3 business days'
  },
  {
    id: 'custom-table-covers',
    name: 'Custom Table Covers',
    category: 'Banners, Stands and Frames',
    url: '/custom-table-covers-ireland',
    description: 'Custom printed table covers and exhibition throws for events across Ireland. Standard sizes or your own measurements, up to 1.5 m wide and 6 m long. Delivered to every county.',
    features: [
      'Printed exhibition and event table covers',
      'Standard sizes from 1.2 × 0.6 m to 6 × 1.5 m',
      'Custom size: width up to 1.5 m, length up to 6 m',
      'Order from one cover',
    ],
    specifications: [
      { name: 'Standard sizes', value: '1.2 × 0.6 m, 1.8 × 0.75 m, 2.4 × 0.75 m, 3 × 1.5 m, 6 × 1.5 m' },
      { name: 'Custom width', value: 'Up to 1.5 m' },
      { name: 'Custom length', value: 'Up to 6 m' },
      { name: 'Minimum order', value: '1' },
    ],
    images: ['/images/table-covers/custom-table-cover-ireland.jpg'],
    imageSrc: '/images/table-covers/custom-table-cover-ireland.jpg',
    price: 'Contact for quote',
    moq: 1,
    leadTime: 'Quoted from Ashbourne',
  }
];

// Helper function to get a product by its ID/slug
export const getProductBySlug = (slug) => {
  return products.find(product => product.id === slug);
};

// Helper to get products by category
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Helper to get related products (same category, excluding the current product)
export const getRelatedProducts = (productId, limit = 3) => {
  const currentProduct = getProductBySlug(productId);
  if (!currentProduct) return [];
  
  return products
    .filter(product => 
      product.category === currentProduct.category && 
      product.id !== productId &&
      !product.hidden
    )
    .slice(0, limit);
};

// Export the products array as default
export default products; 