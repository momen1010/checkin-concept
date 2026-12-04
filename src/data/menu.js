/**
 * Demo menu for the Check-In concept site.
 * Prices are illustrative EGP placeholders, not the restaurant's real menu.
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
    id: 'wrap-spicy',
    cat: 'sandwiches',
    name: 'راب كرسبي حراق',
    desc: 'فراخ مقرمشة ملفوفة مع خس ومخلل وصوص الحبق الحار.',
    price: 105,
    img: '/images/item-wrap.webp',
    signature: true,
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
    id: 'fries-loaded',
    cat: 'sides',
    name: 'لودد فرايز',
    desc: 'فرايز مغطاة بجبنة شيدر ذايبة وقطع فراخ مقرمشة وجبنة هالبينو.',
    price: 95,
    img: '/images/item-fries.webp',
    badge: 'جديد',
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
    id: 'shake-vanilla',
    cat: 'drinks',
    name: 'ميلك شيك فانيليا',
    desc: 'سايكل فانيليا ثقيل مع كريمة مخفوقة فوقها.',
    price: 75,
    img: '/images/item-shake.webp',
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

export const combos = [
  {
    id: 'combo-family',
    name: 'عيلة تشك-إن',
    desc: '١٢ قطعة فراخ + لودد فرايز كبيرة + ٢ ساندوتش كرسبي + ٤ مشروبات. تكفي ٤ أفراد بجد.',
    price: 640,
    img: '/images/table-spread.webp',
    tag: 'وفّر ١٢٠ ج',
  },
  {
    id: 'combo-duo',
    name: 'ثنائي البطولات',
    desc: '٢ برجر كرسبي + فرايز لودد + ٢ ميلك شيك. لليوم اللي محتاج تعوض نفسك.',
    price: 420,
    img: '/images/hero-combo.webp',
    tag: 'وفّر ٧٥ ج',
  },
]

export const gallery = [
  { img: '/images/table-spread.webp', alt: 'صينية تشك-إن كاملة على الترابيزة', span: 'wide' },
  { img: '/images/item-bucket.webp', alt: 'باكيت فراخ مقرمشة', span: 'tall' },
  { img: '/images/item-fries.webp', alt: 'لودد فرايز بالجبنة', span: 'tall' },
  { img: '/images/item-wrap.webp', alt: 'راب كرسبي مقطوع نصين', span: 'tall' },
]

export const ticker = ['فراخ طازة كل يوم', 'خلطة سرية', 'تتبيلة ١٢ ساعة', 'زيت نظيف دايماً', 'قرمشة حقيقية', 'صوصات بيت الصنع']

export const steps = [
  { n: '٠١', title: 'تتبيلة ١٢ ساعة', desc: 'الفراخ بتحط في التتبيلة قبلها بيوم، عشان الطعم يوصل لآخر لقمة مش بس القشرة.' },
  { n: '٠٢', title: 'تغطيس وتحمير مرتين', desc: 'تغطيسة جافة خفيفة، وتحمير على دفعتين بدرجة حرارة مظبوطة: قشرة هشة وقلب طري.' },
  { n: '٠٣', title: 'تتقدم على طول', desc: 'من الزيت للكرتونة للطاولة في دقائق. مفيش حاجة بتستنى تحت لمبة حرارية.' },
]

export const branches = [
  { name: 'الفرع الرئيسي', area: 'شارع الثورة، مصر الجديدة', hours: '١٢ ظهراً – ٢ صباحاً', map: '#' },
  { name: 'فرع مدينة نصر', area: 'عباس العقاد، مدينة نصر', hours: '١٢ ظهراً – ٢ صباحاً', map: '#' },
  { name: 'فرع التجمع', area: 'التسعين الشمالي، التجمع الخامس', hours: '١٢ ظهراً – ٣ صباحاً', map: '#' },
]
