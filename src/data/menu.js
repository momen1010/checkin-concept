/**
 * Demo menu for the Check-In concept site.
 * Prices are illustrative EGP placeholders, not the restaurant's real menu.
 * When the site is connected to Firebase, the menu loads from Firestore
 * collection `menu` and this file is the offline fallback.
 */
export const categories = [
  { id: 'chicken', name: 'الفراخ المقلية' },
  { id: 'burgers', name: 'البرجر' },
  { id: 'sandwiches', name: 'الساندوتشات' },
  { id: 'sides', name: 'الجانبية' },
  { id: 'drinks', name: 'المشروبات' },
]

export const items = [
  {
    id: 'bucket-8',
    cat: 'chicken',
    name: 'باكيت ٨ قطع',
    desc: 'ثماني قطع فراخ مقرمشة بالخلطة السرية، مع فرايز وكاتشب البيت.',
    price: 340,
    img: '/images/item-bucket.webp',
    badge: 'الأكثر طلباً',
    signature: true,
  },
  {
    id: 'strips-5',
    cat: 'chicken',
    name: 'ستريبس × ٥',
    desc: 'صوابع فراخ كرسبي برهانة خفيفة، تغمس في صوص شك-إن الأحمر.',
    price: 130,
    img: '/images/item-strips.webp',
    signature: true,
  },
  {
    id: 'wings-6',
    cat: 'chicken',
    name: 'وينجز حراق × ٦',
    desc: 'أجنحة مقرمشة متقلبة في صوص حراق لامع، مع رانش بيت الصنع.',
    price: 145,
    img: '/images/item-wings.webp',
    spicy: true,
    signature: true,
  },
  {
    id: 'rice-box',
    cat: 'chicken',
    name: 'رايس بوكس كرسبي',
    desc: 'رز متبل أصفر فوقيه قطعتين كرسبي وصوص أبيض. وجبة كاملة في بوكس.',
    price: 150,
    img: '/images/item-ricebox.webp',
  },
  {
    id: 'burger-crisp',
    cat: 'burgers',
    name: 'برجر كرسبي كلاسيك',
    desc: 'صدر فراخ متبل ومقلي على العجين البريوش مع مخلل وصوص البيت.',
    price: 155,
    img: '/images/item-burger.webp',
    badge: 'الأكثر طلباً',
    signature: true,
  },
  {
    id: 'burger-double',
    cat: 'burgers',
    name: 'برجر كرسبي دبل',
    desc: 'قطعتين صدر كرسبي فوق بعض، جبنة شيدر ذايبة، مخلل وصوص مدخن.',
    price: 215,
    img: '/images/item-burger-double.webp',
  },
  {
    id: 'wrap-spicy',
    cat: 'sandwiches',
    name: 'راب كرسبي حراق',
    desc: 'فراخ مقرمشة ملفوفة مع خس ومخلل وصوص الحبق الحار.',
    price: 105,
    img: '/images/item-wrap.webp',
    spicy: true,
    signature: true,
  },
  {
    id: 'sandwich-sub',
    cat: 'sandwiches',
    name: 'ساندوتش سوب كرسبي',
    desc: 'عيش سوب طازة، قطع كرسبي، خس مقرمش وصوص شيبوتلي.',
    price: 115,
    img: '/images/item-sandwich.webp',
    signature: true,
  },
  {
    id: 'fries-loaded',
    cat: 'sides',
    name: 'لودد فرايز',
    desc: 'فرايز مغطاة بجبنة شيدر ذايبة وقطع فراخ مقرمشة وهالبينو.',
    price: 95,
    img: '/images/item-fries.webp',
    badge: 'جديد',
    spicy: true,
    signature: true,
  },
  {
    id: 'fries-classic',
    cat: 'sides',
    name: 'فرايز كلاسيك',
    desc: 'فرايز ذهبية بملح البحر، بتتحمر على دفعتين زي الفراخ بالظبط.',
    price: 45,
    img: '/images/item-fries-classic.webp',
  },
  {
    id: 'coleslaw',
    cat: 'sides',
    name: 'كول سلو البيت',
    desc: 'كرنب وجزر طازة بصوص كريمي خفيف، بيهدّي الحراق على مزاجك.',
    price: 35,
    img: '/images/item-coleslaw.webp',
  },
  {
    id: 'shake-vanilla',
    cat: 'drinks',
    name: 'ميلك شيك فانيليا',
    desc: 'سايكل فانيليا ثقيل مع كريمة مخفوقة فوقها.',
    price: 75,
    img: '/images/item-shake.webp',
  },
  {
    id: 'soda',
    cat: 'drinks',
    name: 'مشروب غازي',
    desc: 'كوب مثلج من اختيارك، مع الفرايز بيبقى لازم.',
    price: 30,
    img: '/images/item-soda.webp',
  },
]

export const signature = items.filter((i) => i.signature)

export const heroSlides = [
  {
    id: 's1',
    kicker: 'المعنى الحقيقي للفرايد تشيكن',
    title: 'القرمشة اللي بتعمل فرق',
    body: 'فراخ طازة بتتبل كل يوم وتتحمر على دفعتين، لحد ما تطلع القشرة اللي بتتحكي عنها.',
    img: '/images/hero-combo.webp',
    cta: 'شوف المنيو',
    to: '/menu',
    itemId: 'bucket-8',
  },
]

export const offers = {
  crunch: [
    {
      id: 'offer-crunch-1', n: '١', name: 'عرض القرمشة ١',
      desc: '٤ قطع فراخ مقرمشة + فرايز كلاسيك + مشروب غازي.',
      price: 210, img: '/images/item-bucket.webp', spicy: false,
    },
    {
      id: 'offer-crunch-2', n: '٢', name: 'عرض القرمشة ٢',
      desc: '٦ قطع فراخ + لودد فرايز + ٢ مشروب غازي.',
      price: 330, img: '/images/item-fries.webp', spicy: true,
    },
    {
      id: 'offer-crunch-3', n: '٣', name: 'عرض القرمشة ٣',
      desc: '٨ قطع فراخ + فرايز كبيرة + كول سلو + ٢ مشروب.',
      price: 420, img: '/images/item-bucket.webp', spicy: false,
    },
    {
      id: 'offer-crunch-4', n: '٤', name: 'عرض القرمشة ٤',
      desc: '١٢ قطعة فراخ + ٢ فرايز كبيرة + ٤ مشروبات. عيلة كاملة.',
      price: 640, img: '/images/table-spread.webp', spicy: false,
    },
    {
      id: 'offer-crunch-5', n: '٥', name: 'عرض القرمشة ٥',
      desc: '١٢ وينجز حراق + فرايز كلاسيك كبيرة + ٢ مشروب + رانش زيادة.',
      price: 330, img: '/images/item-wings.webp', spicy: true,
    },
  ],
  saytara: [
    {
      id: 'offer-saytara-1', n: '١', name: 'عرض السيطرة ١',
      desc: 'برجر كرسبي كلاسيك + فرايز + مشروب.',
      price: 185, img: '/images/item-burger.webp', spicy: false,
    },
    {
      id: 'offer-saytara-2', n: '٢', name: 'عرض السيطرة ٢',
      desc: 'راب كرسبي حراق + فرايز + مشروب.',
      price: 150, img: '/images/item-wrap.webp', spicy: true,
    },
    {
      id: 'offer-saytara-3', n: '٣', name: 'عرض السيطرة ٣',
      desc: 'ساندوتش سوب كرسبي + فرايز + مشروب.',
      price: 160, img: '/images/item-sandwich.webp', spicy: false,
    },
    {
      id: 'offer-saytara-4', n: '٤', name: 'عرض السيطرة ٤',
      desc: 'برجر كرسبي دبل + فرايز لودد + مشروب.',
      price: 260, img: '/images/item-burger-double.webp', spicy: false,
    },
    {
      id: 'offer-saytara-5', n: '٥', name: 'عرض السيطرة ٥',
      desc: '٢ برجر كلاسيك + ٢ فرايز + ٢ مشروب.',
      price: 340, img: '/images/item-burger.webp', spicy: false,
    },
    {
      id: 'offer-saytara-6', n: '٦', name: 'عرض السيطرة ٦',
      desc: 'راب حراق + سوب كرسبي + فرايز كبيرة + ٢ مشروب.',
      price: 310, img: '/images/item-wrap.webp', spicy: true,
    },
    {
      id: 'offer-saytara-7', n: '٧', name: 'عرض السيطرة ٧',
      desc: 'رايس بوكس كرسبي + ساندوتش سوب + مشروب.',
      price: 240, img: '/images/item-ricebox.webp', spicy: false,
    },
  ],
}

// kept for backward-compat imports
export const combos = offers.crunch


export const gallery = [
  { img: '/images/table-spread.webp', alt: 'صينية تشك-إن كاملة على الترابيزة', span: 'wide' },
  { img: '/images/item-bucket.webp', alt: 'باكيت فراخ مقرمشة', span: 'tall' },
  { img: '/images/item-fries.webp', alt: 'لودد فرايز بالجبنة', span: 'tall' },
  { img: '/images/item-wrap.webp', alt: 'راب كرسبي مقطوع نصين', span: 'tall' },
  { img: '/images/item-wings.webp', alt: 'وينجز بالصوص الحراق', span: 'wide' },
  { img: '/images/item-burger-double.webp', alt: 'برجر كرسبي دبل', span: 'tall' },
  { img: '/images/item-ricebox.webp', alt: 'رايس بوكس كرسبي', span: 'tall' },
]

export const ticker = ['فراخ طازة كل يوم', 'خلطة سرية', 'تتبيلة ١٢ ساعة', 'زيت نظيف دايماً', 'قرمشة حقيقية', 'صوصات بيت الصنع']

export const steps = [
  { n: '٠١', title: 'تتبيلة ١٢ ساعة', desc: 'الفراخ بتحط في التتبيلة قبلها بيوم، عشان الطعم يوصل لآخر لقمة مش بس القشرة.' },
  { n: '٠٢', title: 'تغطيس وتحمير مرتين', desc: 'تغطيسة جافة خفيفة، وتحمير على دفعتين بدرجة حرارة مظبوطة: قشرة هشة وقلب طري.' },
  { n: '٠٣', title: 'تتقدم على طول', desc: 'من الزيت للكرتونة للطاولة في دقائق. مفيش حاجة بتستنى تحت لمبة حرارية.' },
]

export const branches = [
  {
    name: 'الفرع الرئيسي',
    area: 'شارع الثورة، مصر الجديدة',
    hours: '١٢ ظهراً – ٢ صباحاً',
    phone: '01100000001',
    services: ['دليفري', 'استلام من الفرع'],
    map: '#',
  },
  {
    name: 'فرع مدينة نصر',
    area: 'عباس العقاد، مدينة نصر',
    hours: '١٢ ظهراً – ٢ صباحاً',
    phone: '01100000002',
    services: ['دليفري', 'استلام من الفرع'],
    map: '#',
  },
  {
    name: 'فرع التجمع',
    area: 'التسعين الشمالي، التجمع الخامس',
    hours: '١٢ ظهراً – ٣ صباحاً',
    phone: '01100000003',
    services: ['دليفري', 'سفرة داخل الفرع'],
    map: '#',
  },
]
