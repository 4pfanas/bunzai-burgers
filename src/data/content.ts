// All page copy. English and Arabic share one shape.
// Prices are from the Bunzai Burgers Talabat menu (November 2026), in AED.
import type { Lang } from './site';

type Item = { name: string; desc: string; price: string; image?: string; tag?: string };

const en = {
  meta: {
    title: 'Bunzai Burgers · Smash burgers in Muwaileh, Sharjah',
    description:
      'Wagyu smash burgers, Nash tenders and loaded curly fries in Muwaileh Commercial, Sharjah. Open till 2:30 AM. Order on Talabat or drop by.',
  },
  nav: {
    label: 'Main',
    links: [
      { href: '#menu', label: 'Menu' },
      { href: '#deals', label: 'Deals' },
      { href: '#reviews', label: 'Reviews' },
      { href: '#visit', label: 'Visit' },
    ],
    switchLabel: 'العربية',
    switchLang: 'ar' as Lang,
    skip: 'Skip to content',
    home: 'Bunzai Burgers, home',
  },
  cta: { order: 'Order on Talabat', orderShort: 'Order', directions: 'Get directions', call: 'Call us' },
  concept: 'Concept preview',
  hero: {
    eyebrow: 'Muwaileh Commercial · Open till 2:30 AM',
    lines: ['We', 'smash', 'better.'],
    sub: 'Wagyu smash patties, crispy Nash tenders and curly fries buried in sauce. Loud flavour, fair prices.',
    stickers: ['4.8★ on Google', '750+ reviews', 'Most under AED 40'],
    ring: 'WE SMASH BETTER • BUNZAI BURGERS • ',
    imageAlt: 'A double smash burger with melted cheese and crispy beef strips held up against a navy background.',
  },
  ticker: ['Single Smash', 'Double Smash', 'Remix', 'Nash Tenders', 'Loaded Fries', 'Hot Chicken Sando', 'Pink Tropical'],
  promo: {
    enabled: true,
    eyebrow: 'Student perks',
    title: ['Less class.', 'More smash.'],
    big: '15% OFF',
    details: ['Show a valid student ID', 'Every day, 12 – 4 PM', 'Dine-in & takeaway', '1 – 30 November 2026'],
    badge: 'We smash better',
  },
  signature: {
    eyebrow: 'The one everyone orders',
    name: 'Double Smash',
    desc: 'Double Wagyu patties, smoky beef strips and molten cheese, stacked high with truffle BBQ sauce. Messy on purpose.',
    price: 'AED 38',
    quote: 'Honestly feels premium without being expensive.',
    quoteBy: 'Google review',
    imageAlt: 'Close-up of a double smash burger with cheese dripping over two crispy-edged patties.',
  },
  menu: {
    eyebrow: 'The menu',
    title: 'Pick your damage.',
    note: 'Prices in AED, as listed on Talabat.',
    tabs: [
      {
        id: 'burgers',
        label: 'Burgers',
        items: [
          { name: 'Single Smash', desc: 'Beef patty, cheese, jalapeños, in-house sauce.', price: '27', image: 'dish-single-smash' },
          { name: 'Double Smash', desc: 'Double Wagyu patties, smoky beef strips, molten cheese, truffle BBQ.', price: '38', image: 'dish-double-smash', tag: 'Best seller' },
          { name: 'Remix', desc: 'Double beef, crispy jalapeño poppers, pickled onions, cabbage, cheese, house sauce.', price: '48', image: 'dish-remix' },
          { name: 'Chicken Sando', desc: 'Golden fried chicken, lettuce, creamy garlic parmesan on a toasted bun.', price: '23' },
          { name: 'Hot Chicken Sando', desc: 'Nash heat-dusted chicken, coleslaw, sweet-spicy sauce. Crunch first, fire after.', price: '27', image: 'dish-hot-sando', tag: 'Spicy' },
        ] as Item[],
      },
      {
        id: 'chicken',
        label: 'Chicken & fries',
        items: [
          { name: 'Nash Tenders', desc: 'Tenders in Nashville butter and bold spice, garlic parmesan dip.', price: '27', image: 'dish-nash-tenders', tag: 'Must try' },
          { name: 'Chicken Tenders', desc: 'Crispy chicken fingers with Maple Blaze sauce.', price: '23' },
          { name: 'Loaded Chicken Fries', desc: 'Curly fries, fried chicken, jalapeños, Blaze, garlic and parmesan.', price: '30', image: 'dish-loaded-fries' },
          { name: 'Loaded Beef Fries', desc: 'Curly fries piled with beef, jalapeños and garlic parmesan.', price: '35' },
          { name: 'Chicken Slaw', desc: 'Nashville chicken tossed with crisp slaw and pickled onions.', price: '30' },
          { name: 'Just Fries', desc: 'Skin-on fries, lightly salted.', price: '14' },
        ] as Item[],
      },
      {
        id: 'combos',
        label: 'Combos',
        items: [
          { name: 'Meal for 1', desc: 'Single Smash, classic fries and a cold drink.', price: '47' },
          { name: 'Double Smash Combo', desc: 'Double Smash, loaded chicken fries and a cold drink.', price: '74' },
          { name: 'Heat Crunch Combo', desc: 'Hot Chicken Sando, spicy fries, Nash tenders and a cold drink.', price: '74' },
          { name: 'Family Meal for 3', desc: '3 Single Smash, 2 loaded chicken fries and 3 cold drinks.', price: '159', tag: 'Share it' },
        ] as Item[],
      },
      {
        id: 'drinks',
        label: 'Drinks & dips',
        items: [
          { name: 'Pink Tropical', desc: 'Strawberry, muddled mint and lime over ice.', price: '20', image: 'drink-pink-tropical' },
          { name: 'Iced Milo', desc: 'Chilled, creamy and chocolatey.', price: '23' },
          { name: 'Soft drinks', desc: 'Pepsi, Diet Pepsi, Mountain Dew.', price: '6' },
          { name: 'Water', desc: 'Still.', price: '4' },
          { name: 'Garlic dip', desc: 'Creamy garlic.', price: '3' },
          { name: 'Maple Blaze dip', desc: 'Salty, sweet, a little heat.', price: '3' },
        ] as Item[],
      },
    ],
  },
  reviews: {
    eyebrow: 'Don’t take our word for it',
    title: '4.8 stars. 750+ reviews.',
    items: [
      { text: 'The Double Smashy Burger was so good, and the loaded fries were honestly my favourite.' },
      { text: 'Feels premium without being expensive. The Nash Tenders are a must try too.' },
      { text: 'Buns were soft and the sauce was amazing. Passion lemonade very refreshing.' },
      { text: 'Their chicken loaded fries are a must, and very friendly staff.' },
      { text: 'Not too light and not too heavy. The taste was outstanding.' },
    ],
    source: 'Google review',
    cta: 'Read all reviews',
  },
  challenge: {
    eyebrow: 'In-store challenge',
    title: 'Push-up challenge.',
    sub: 'Think you’re strong enough? Ask the crew at the counter for today’s rules.',
  },
  visit: {
    eyebrow: 'Pull up',
    title: 'Hungry at 2 AM? Same.',
    addressLabel: 'Find us',
    address: 'Al Manbar Building, Shop 5–6, University City Road, Muwaileh Commercial, Sharjah',
    hoursLabel: 'Hours',
    hours: ['Sat – Thu · 12 PM – 2:30 AM', 'Friday · 1:30 PM – 2:30 AM'],
    deliveryLabel: 'Delivery',
    delivery: 'Talabat · Keeta',
  },
  footer: {
    rights: '© 2026 Bunzai Burgers',
    conceptNote: 'Concept website proposal. Not the official Bunzai Burgers site.',
    top: 'Back to top',
  },
};

export type Content = typeof en;

const ar: Content = {
  meta: {
    title: 'بنزاي برجر · برجر سماش في مويلح، الشارقة',
    description:
      'برجر سماش بلحم واغيو، وتندرز ناشفيل، وبطاطس كيرلي محمّلة بالصوصات في مويلح التجارية بالشارقة. مفتوح حتى ٢:٣٠ فجرًا.',
  },
  nav: {
    label: 'القائمة الرئيسية',
    links: [
      { href: '#menu', label: 'المنيو' },
      { href: '#deals', label: 'العروض' },
      { href: '#reviews', label: 'التقييمات' },
      { href: '#visit', label: 'الموقع' },
    ],
    switchLabel: 'English',
    switchLang: 'en',
    skip: 'انتقل إلى المحتوى',
    home: 'بنزاي برجر، الصفحة الرئيسية',
  },
  cta: { order: 'اطلب عبر طلبات', orderShort: 'اطلب', directions: 'الاتجاهات', call: 'اتصل بنا' },
  concept: 'نسخة تجريبية',
  hero: {
    eyebrow: 'مويلح التجارية · مفتوح حتى ٢:٣٠ فجرًا',
    lines: ['سماش', 'على', 'أصوله.'],
    sub: 'برجر سماش بلحم واغيو، وتندرز ناشفيل مقرمشة، وبطاطس كيرلي غارقة بالصوص. نكهة قوية وأسعار معقولة.',
    stickers: ['٤٫٨★ على جوجل', '+٧٥٠ تقييم', 'أغلبها أقل من ٤٠ درهم'],
    ring: 'WE SMASH BETTER • BUNZAI BURGERS • ', // decorative ring: kept in English (curved RTL text renders poorly)
    imageAlt: 'برجر سماش مزدوج بالجبن الذائب وشرائح اللحم المقرمشة على خلفية كحلية.',
  },
  ticker: ['سنجل سماش', 'دبل سماش', 'ريمكس', 'ناش تندرز', 'بطاطس محمّلة', 'ساندو دجاج حار', 'بينك تروبيكال'],
  promo: {
    enabled: true,
    eyebrow: 'عرض الطلاب',
    title: ['كلاس أقل.', 'سماش أكثر.'],
    big: 'خصم ١٥٪',
    details: ['أظهر بطاقة طالب سارية', 'يوميًا، ١٢ – ٤ عصرًا', 'داخل المطعم والسفري', '١ – ٣٠ نوفمبر ٢٠٢٦'],
    badge: 'سماش على أصوله',
  },
  signature: {
    eyebrow: 'الطلب اللي الكل يطلبه',
    name: 'دبل سماش',
    desc: 'قطعتا لحم واغيو، وشرائح لحم مدخّن، وجبن ذائب، مع صوص باربكيو بالكمأة. فوضوي عن قصد.',
    price: '٣٨ درهم',
    quote: 'إحساس فاخر بدون ما يكون غالي.',
    quoteBy: 'تقييم على جوجل (مترجم)',
    imageAlt: 'لقطة قريبة لبرجر سماش مزدوج والجبن يسيل على قطعتي لحم بأطراف مقرمشة.',
  },
  menu: {
    eyebrow: 'المنيو',
    title: 'اختر ضربتك.',
    note: 'الأسعار بالدرهم كما هي على طلبات.',
    tabs: [
      {
        id: 'burgers',
        label: 'البرجر',
        items: [
          { name: 'سنجل سماش', desc: 'قطعة لحم، جبن، هالبينو، وصوص البيت.', price: '٢٧', image: 'dish-single-smash' },
          { name: 'دبل سماش', desc: 'قطعتا واغيو، شرائح لحم مدخّن، جبن ذائب، وباربكيو بالكمأة.', price: '٣٨', image: 'dish-double-smash', tag: 'الأكثر طلبًا' },
          { name: 'ريمكس', desc: 'قطعتا لحم، هالبينو بوبرز مقرمش، بصل مخلل، ملفوف، جبن، وصوص البيت.', price: '٤٨', image: 'dish-remix' },
          { name: 'ساندو دجاج', desc: 'دجاج مقلي ذهبي، خس، وصوص ثوم وبارميزان على خبز محمّص.', price: '٢٣' },
          { name: 'ساندو دجاج حار', desc: 'دجاج بتتبيلة ناشفيل الحارة، كول سلو، وصوص حلو وحار. القرمشة أولًا، ثم النار.', price: '٢٧', image: 'dish-hot-sando', tag: 'حار' },
        ] as Item[],
      },
      {
        id: 'chicken',
        label: 'الدجاج والبطاطس',
        items: [
          { name: 'ناش تندرز', desc: 'تندرز بزبدة ناشفيل وبهارات قوية، مع صوص ثوم وبارميزان.', price: '٢٧', image: 'dish-nash-tenders', tag: 'لازم تجربه' },
          { name: 'تشكن تندرز', desc: 'أصابع دجاج مقرمشة مع صوص ميبل بليز.', price: '٢٣' },
          { name: 'بطاطس دجاج محمّلة', desc: 'بطاطس كيرلي، دجاج مقلي، هالبينو، بليز، ثوم وبارميزان.', price: '٣٠', image: 'dish-loaded-fries' },
          { name: 'بطاطس لحم محمّلة', desc: 'بطاطس كيرلي مع لحم طري، هالبينو، وصوص ثوم وبارميزان.', price: '٣٥' },
          { name: 'تشكن سلو', desc: 'دجاج ناشفيل مع سلطة كول سلو مقرمشة وبصل مخلل.', price: '٣٠' },
          { name: 'بطاطس فقط', desc: 'بطاطس بقشرها مملّحة بخفة.', price: '١٤' },
        ] as Item[],
      },
      {
        id: 'combos',
        label: 'الوجبات',
        items: [
          { name: 'وجبة لشخص', desc: 'سنجل سماش، بطاطس، ومشروب بارد.', price: '٤٧' },
          { name: 'كومبو دبل سماش', desc: 'دبل سماش، بطاطس دجاج محمّلة، ومشروب بارد.', price: '٧٤' },
          { name: 'كومبو هيت كرنش', desc: 'ساندو دجاج حار، بطاطس حارة، ناش تندرز، ومشروب بارد.', price: '٧٤' },
          { name: 'وجبة عائلية لـ ٣', desc: '٣ سنجل سماش، ٢ بطاطس دجاج محمّلة، و٣ مشروبات باردة.', price: '١٥٩', tag: 'للمشاركة' },
        ] as Item[],
      },
      {
        id: 'drinks',
        label: 'المشروبات والصوصات',
        items: [
          { name: 'بينك تروبيكال', desc: 'فراولة، نعناع مهروس، وليمون على الثلج.', price: '٢٠', image: 'drink-pink-tropical' },
          { name: 'آيسد ميلو', desc: 'بارد، كريمي، وغني بالشوكولاتة.', price: '٢٣' },
          { name: 'مشروبات غازية', desc: 'بيبسي، دايت بيبسي، ماونتن ديو.', price: '٦' },
          { name: 'ماء', desc: 'عادي.', price: '٤' },
          { name: 'صوص الثوم', desc: 'ثوم كريمي.', price: '٣' },
          { name: 'صوص ميبل بليز', desc: 'مالح، حلو، وحرارة خفيفة.', price: '٣' },
        ] as Item[],
      },
    ],
  },
  reviews: {
    eyebrow: 'لا تاخذها منّا',
    title: '٤٫٨ نجوم. +٧٥٠ تقييم.',
    items: [
      { text: 'برجر الدبل سماش كان رائع، والبطاطس المحمّلة كانت المفضلة عندي فعلًا.' },
      { text: 'إحساس فاخر بدون ما يكون غالي. والناش تندرز لازم تجربها.' },
      { text: 'الخبز طري والصوص رهيب. وليمونادة الباشن منعشة جدًا.' },
      { text: 'بطاطس الدجاج المحمّلة لازم، والموظفين ودودين جدًا.' },
      { text: 'لا ثقيل ولا خفيف، الطعم كان ممتاز.' },
    ],
    source: 'تقييم على جوجل (مترجم)',
    cta: 'كل التقييمات',
  },
  challenge: {
    eyebrow: 'تحدّي داخل المطعم',
    title: 'تحدّي الضغط.',
    sub: 'تحس إنك قدّها؟ اسأل الفريق عند الكاونتر عن قوانين اليوم.',
  },
  visit: {
    eyebrow: 'تعال',
    title: 'جوعان الساعة ٢ الفجر؟ وإحنا بعد.',
    addressLabel: 'موقعنا',
    address: 'بناية المنبر، محل ٥–٦، شارع المدينة الجامعية، مويلح التجارية، الشارقة',
    hoursLabel: 'المواعيد',
    hours: ['السبت – الخميس · ١٢ ظهرًا – ٢:٣٠ فجرًا', 'الجمعة · ١:٣٠ ظهرًا – ٢:٣٠ فجرًا'],
    deliveryLabel: 'التوصيل',
    delivery: 'طلبات · كيتا',
  },
  footer: {
    rights: '© ٢٠٢٦ بنزاي برجر',
    conceptNote: 'مقترح تصميم موقع. ليس الموقع الرسمي لبنزاي برجر.',
    top: 'العودة للأعلى',
  },
};

export const content: Record<Lang, Content> = { en, ar };
