/**
 * Real Check-In menu — transcribed from the restaurant's official menu
 * (photos supplied by the owner, December 2026). Prices in EGP.
 * When the site is connected to Firebase, the menu loads from Firestore
 * collection `menu` and this file is the offline fallback.
 * Items with `sizes` show size chips on the card; price = first size.
 */
export const categories = [
  { id: 'chicken', name: 'وجبات الفرايد تشيكن' },
  { id: 'family', name: 'الوجبات العائلية' },
  { id: 'strips', name: 'وجبات الاستربس' },
  { id: 'sandwiches', name: 'ساندوتشات الدجاج' },
  { id: 'burgers', name: 'البرجر' },
  { id: 'special', name: 'ساندوتشات سبيشال' },
  { id: 'wraps', name: 'الراب' },
  { id: 'sides', name: 'الأصناف الجانبية' },
  { id: 'extras', name: 'الإضافات' },
  { id: 'refreshers', name: 'مشروبات الانتعاش' },
  { id: 'shakes', name: 'الميلك شيك' },
  { id: 'icecream', name: 'الآيس كريم' },
  { id: 'drinks', name: 'المشروبات' },
]

const S = (single, double) => [{ label: 'سنجل', price: single }, { label: 'دبل', price: double }]

export const items = [
  // ── وجبات الفرايد تشيكن ──
  { id: 'snack-box', cat: 'chicken', name: 'وجبة سناك بوكس', desc: '٢ قطعة فراخ - بطاطس - كولسلو - عيش.', price: 110, img: '/images/item-bucket.webp' },
  { id: 'dinner-box', cat: 'chicken', name: 'وجبة دينر بوكس', desc: '٣ قطع فراخ - بطاطس - كولسلو - عيش.', price: 140, img: '/images/item-bucket.webp' },
  { id: 'filo-meal', cat: 'chicken', name: 'وجبة فايلو ميل', desc: '٢ قطعة فراخ - ارز كبير - بطاطس - كولسلو - عيش.', price: 150, img: '/images/item-ricebox.webp' },
  { id: 'big-dinner', cat: 'chicken', name: 'وجبة بيج دينر', desc: '٤ قطع فراخ - بطاطس - كولسلو - عيش.', price: 185, img: '/images/item-bucket.webp', signature: true },
  { id: 'twins', cat: 'chicken', name: 'وجبة التوينز', desc: '٤ قطع فراخ - ٢ قطعة استربس - ارز كبير - بطاطس كبير - ٢ كولسلو - ٤ عيش.', price: 270, img: '/images/table-spread.webp', signature: true, badge: 'تكفي اتنين' },

  // ── الوجبات العائلية ──
  { id: 'family-meal', cat: 'family', name: 'فاميلي ميل', desc: '٩ قطع فراخ - بطاطس كبير - ٣ كولسلو - ٨ عيش.', price: 380, img: '/images/table-spread.webp' },
  { id: 'big-family', cat: 'family', name: 'بيج فاميلي ميل', desc: '١٢ قطعة فراخ - ٢ بطاطس كبير - ٤ كولسلو - ١٢ عيش.', price: 500, img: '/images/table-spread.webp', signature: true },
  { id: 'family-mix', cat: 'family', name: 'فاميلي ميكس ميل', desc: '١٢ قطعة فراخ - ٦ قطع استربس - ٢ ارز كبير - ٢ بطاطس كبير - ٦ كولسلو - ١٤ عيش.', price: 800, img: '/images/table-spread.webp', badge: 'وليمة' },

  // ── وجبات الاستربس ──
  { id: 'strips-3', cat: 'strips', name: 'وجبة ٣ قطع استربس', desc: '٣ قطع استربس - بطاطس - كولسلو - عيش.', price: 110, img: '/images/item-strips.webp' },
  { id: 'strips-5', cat: 'strips', name: 'وجبة ٥ قطع استربس', desc: '٥ قطع استربس - بطاطس - كولسلو - عيش.', price: 160, img: '/images/item-strips.webp' },
  { id: 'strips-7', cat: 'strips', name: 'وجبة ٧ قطع استربس', desc: '٧ قطع استربس - بطاطس - كولسلو - عيش.', price: 200, img: '/images/item-strips.webp', signature: true },

  // ── ساندوتشات الدجاج ──
  { id: 'fajita', cat: 'sandwiches', name: 'فاهيتا', desc: 'ساندوتش فاهيتا فراخ بالخضار والصوص.', price: 75, img: '/images/item-sandwich.webp' },
  { id: 'strips-sand', cat: 'sandwiches', name: 'استربس', desc: 'ساندوتش استربس كرسبي.', price: 85, img: '/images/item-sandwich.webp' },
  { id: 'zinger', cat: 'sandwiches', name: 'زنجر', desc: 'زنجر فراخ حراق بالخلطة السرية.', price: 85, sizes: S(85, 130), img: '/images/item-sandwich.webp', spicy: true, signature: true },
  { id: 'messy', cat: 'sandwiches', name: 'ميسي تشيكن', desc: 'ساندوتش فراخ بصوص ميسي الغني.', price: 85, sizes: S(85, 130), img: '/images/item-sandwich.webp' },
  { id: 'grill', cat: 'sandwiches', name: 'تشيكن جريل', desc: 'ساندوتش فراخ مشوية.', price: 85, sizes: S(85, 130), img: '/images/item-sandwich.webp' },
  { id: 'ranch', cat: 'sandwiches', name: 'تشيكن رانش', desc: 'ساندوتش فراخ بصوص الرانش.', price: 85, sizes: S(85, 130), img: '/images/item-sandwich.webp' },
  { id: 'bacon', cat: 'sandwiches', name: 'تشيكن بيكون', desc: 'ساندوتش فراخ مع شرائح البيكون.', price: 110, sizes: S(110, 160), img: '/images/item-sandwich.webp' },
  { id: 'cheesy', cat: 'sandwiches', name: 'تشيزي تشيكن', desc: 'ساندوتش فراخ بالجبنة السايحة.', price: 110, sizes: S(110, 160), img: '/images/item-sandwich.webp' },
  { id: 'chicken-mix', cat: 'sandwiches', name: 'تشيكن ميكس', desc: 'ساندوتش فراخ ميكس.', price: 140, sizes: [{ label: 'دبل', price: 140 }, { label: 'تربل', price: 190 }], img: '/images/item-sandwich.webp' },
  { id: 'monster', cat: 'sandwiches', name: 'تشيكن مونستر', desc: 'أكبر ساندوتش عندنا — للجعانين بجد.', price: 150, sizes: [{ label: 'دبل', price: 150 }, { label: 'تربل', price: 200 }], img: '/images/item-burger-double.webp', badge: 'الأضخم', signature: true },

  // ── البرجر ──
  { id: 'tasty', cat: 'burgers', name: 'تيستي برجر', desc: 'برجر لحم بصوص تيستي.', price: 95, sizes: S(95, 160), img: '/images/item-burger.webp' },
  { id: 'bbq', cat: 'burgers', name: 'باربكيو برجر', desc: 'برجر لحم بصوص الباربكيو المدخن.', price: 95, sizes: S(95, 160), img: '/images/item-burger.webp' },
  { id: 'mafroom', cat: 'burgers', name: 'برجر مفروم', desc: 'برجر لحم مفروم على الطريقة الكلاسيك.', price: 100, img: '/images/item-burger.webp', badge: 'جديد' },
  { id: 'mushroom', cat: 'burgers', name: 'برجر مشروم', desc: 'برجر لحم بالمشروم والجبنة.', price: 130, img: '/images/item-burger.webp' },
  { id: 'pineapple', cat: 'burgers', name: 'برجر أناناس', desc: 'برجر لحم مع شريحة أناناس مشوية.', price: 130, img: '/images/item-burger.webp', badge: 'جديد' },
  { id: 'king-cheese', cat: 'burgers', name: 'كينج تشيز برجر', desc: 'برجر لحم بطبقات الجبنة.', price: 140, sizes: S(140, 200), img: '/images/item-burger-double.webp' },
  { id: 'fried-cheese', cat: 'burgers', name: 'فرايد تشيز برجر', desc: 'برجر مع جبنة مقلية مقرمشة.', price: 150, img: '/images/item-burger-double.webp' },

  // ── ساندوتشات سبيشال ──
  { id: 'chicken-curry', cat: 'special', name: 'تشيكن كوري', desc: 'ساندوتش فراخ بصوص الكوري.', price: 70, img: '/images/item-sandwich.webp', badge: 'جديد' },
  { id: 'cheetos', cat: 'special', name: 'تشيكن شيتوس', desc: 'أوريجينال - سبايسي.', price: 85, img: '/images/item-sandwich.webp', badge: 'جديد' },
  { id: 'shrimp', cat: 'special', name: 'ساندوتش جمبري', desc: 'ساندوتش جمبري مقرمش.', price: 120, img: '/images/item-sandwich.webp', badge: 'جديد' },

  // ── الراب ──
  { id: 'healthy-wrap', cat: 'wraps', name: 'هيلثي راب', desc: 'راب فراخ لايت.', price: 75, img: '/images/item-wrap.webp' },
  { id: 'mayo-wrap', cat: 'wraps', name: 'مايو كاب راب', desc: 'راب فراخ بصوص المايو.', price: 80, img: '/images/item-wrap.webp' },
  { id: 'royal-wrap', cat: 'wraps', name: 'رويال راب', desc: 'راب فراخ رويال.', price: 100, img: '/images/item-wrap.webp' },

  // ── الأصناف الجانبية ──
  { id: 'rice', cat: 'sides', name: 'ارز مبهر سادة', desc: 'ارز مبهر على طريقة تشك-إن.', price: 25, sizes: [{ label: 'صغير', price: 25 }, { label: 'كبير', price: 35 }], img: '/images/item-ricebox.webp' },
  { id: 'curry-cup', cat: 'sides', name: 'كاب كوري', desc: 'كاب قطع فراخ بصوص الكوري.', price: 60, img: '/images/item-ricebox.webp', badge: 'جديد' },
  { id: 'cheddar-fries', cat: 'sides', name: 'بطاطس شيدر', desc: 'فرايز بصوص الشيدر السايح.', price: 60, img: '/images/item-fries.webp' },
  { id: 'onion-rings', cat: 'sides', name: 'حلقات بصل', desc: '٣ قطع حلقات بصل مقرمشة.', price: 30, img: '/images/item-fries-classic.webp' },
  { id: 'mozzarella', cat: 'sides', name: 'موزاريلا استكس', desc: '٣ قطع موزاريلا استكس بالجبنة السايحة.', price: 50, img: '/images/item-mozzarella.webp' },
  { id: 'malino', cat: 'sides', name: 'بطاطس مالينو', desc: 'بطاطس مالينو بالصوص.', price: 65, img: '/images/item-fries.webp' },
  { id: 'shilos', cat: 'sides', name: 'بطاطس شيلوس', desc: 'بطاطس شيلوس.', price: 55, img: '/images/item-fries.webp', badge: 'جديد' },
  { id: 'checkin-cup', cat: 'sides', name: 'تشك-ان كاب', desc: 'كاب تشك-إن المشكل.', price: 60, img: '/images/item-strips.webp', badge: 'جديد' },
  { id: 'rizo', cat: 'sides', name: 'ريزو', desc: 'ريزو فراخ بالارز والصوص.', price: 85, img: '/images/item-ricebox.webp', signature: true },
  { id: 'jerezo', cat: 'sides', name: 'جيريزو', desc: 'جيريزو فراخ ١٠٠٪.', price: 150, img: '/images/item-ricebox.webp' },

  // ── الإضافات ──
  { id: 'bread', cat: 'extras', name: 'كيس عيش', desc: 'الكيس فيه ٢ عيش.', price: 5, img: '/images/item-sandwich.webp' },
  { id: 'coleslaw', cat: 'extras', name: 'كولسلو', desc: 'كولسلو بيت الصنع.', price: 10, img: '/images/item-coleslaw.webp' },
  { id: 'toum', cat: 'extras', name: 'ثومية', desc: 'ثومية طازة.', price: 10, img: '/images/item-coleslaw.webp' },
  { id: 'fries-pack', cat: 'extras', name: 'باكيت بطاطس', desc: 'فرايز ذهبية مقرمشة.', price: 25, sizes: [{ label: 'صغير', price: 25 }, { label: 'كبير', price: 35 }], img: '/images/item-fries-classic.webp' },
  { id: 'turkey', cat: 'extras', name: 'شريحة تركي مدخن', desc: 'إضافة لأي ساندوتش.', price: 30, img: '/images/item-sandwich.webp' },
  { id: 'beef-bacon', cat: 'extras', name: 'شريحة بيف بيكون', desc: 'إضافة لأي ساندوتش.', price: 30, img: '/images/item-sandwich.webp' },
  { id: 'strip-piece', cat: 'extras', name: 'قطعة استربس', desc: 'قطعة استربس إضافية.', price: 40, img: '/images/item-strips.webp' },
  { id: 'chicken-piece', cat: 'extras', name: 'قطعة فراخ', desc: 'قطعة فراخ مقرمشة إضافية.', price: 55, img: '/images/item-wings.webp' },
  { id: 'sauce', cat: 'extras', name: 'صوص إضافي', desc: 'شيدر - باربكيو - رانش - رويال - صوص حار - تشك إن - مايونيز - تيستي.', price: 25, img: '/images/item-fries.webp' },

  // ── مشروبات الانتعاش ──
  { id: 'mojito-strawberry', cat: 'refreshers', name: 'ستروبيري موهيتو', desc: 'موهيتو فراولة بالنعناع.', price: 65, img: '/images/item-soda.webp' },
  { id: 'strawberry-blue', cat: 'refreshers', name: 'ستروبيري بلو', desc: 'مشروب فراولة بلو.', price: 65, img: '/images/item-soda.webp' },
  { id: 'passion-splash', cat: 'refreshers', name: 'باشون سبلاش', desc: 'باشون فروت منعش.', price: 65, img: '/images/item-soda.webp' },
  { id: 'tropical-passion', cat: 'refreshers', name: 'تروبيكال باشون', desc: 'خلطة استوائية بالباشون فروت.', price: 65, img: '/images/item-soda.webp' },
  { id: 'raspberry-blueberry', cat: 'refreshers', name: 'راسبيري بلو بيري', desc: 'توت العليق والبلو بيري.', price: 65, img: '/images/item-soda.webp' },
  { id: 'blueberry-mojito', cat: 'refreshers', name: 'بلو بيري موهيتو', desc: 'موهيتو بلو بيري بالنعناع.', price: 65, img: '/images/item-soda.webp' },

  // ── الميلك شيك ──
  { id: 'shake-strawberry', cat: 'shakes', name: 'ستروبيري ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-raspberry', cat: 'shakes', name: 'راسبيري ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-blueberry', cat: 'shakes', name: 'بلو بيري ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-coconut', cat: 'shakes', name: 'كوكونت ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-chocolate', cat: 'shakes', name: 'شوكليت ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-cappuccino', cat: 'shakes', name: 'كابتشينو ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-dolce', cat: 'shakes', name: 'دولتشي ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },
  { id: 'shake-vanilla', cat: 'shakes', name: 'فانيليا ميلك شيك', desc: '', price: 75, img: '/images/item-shake.webp' },

  // ── الآيس كريم ──
  { id: 'ice-chocolate', cat: 'icecream', name: 'آيس كريم شوكولاتة', desc: '', price: 35, img: '/images/item-icecream.webp' },
  { id: 'ice-caramel', cat: 'icecream', name: 'آيس كريم كراميل', desc: '', price: 35, img: '/images/item-icecream.webp' },
  { id: 'ice-strawberry', cat: 'icecream', name: 'آيس كريم ستروبيري', desc: '', price: 35, img: '/images/item-icecream.webp' },
  { id: 'ice-blueberry', cat: 'icecream', name: 'آيس كريم بلو بيري', desc: '', price: 35, img: '/images/item-icecream.webp' },

  // ── المشروبات ──
  { id: 'v-cola', cat: 'drinks', name: 'V-COLA', desc: 'مشروب غازي في كولا.', price: 20, img: '/images/item-soda.webp' },
  { id: 'water', cat: 'drinks', name: 'مياه', desc: 'زجاجة مياه معدنية.', price: 10, img: '/images/item-soda.webp' },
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
    itemId: 'big-dinner',
  },
]

/**
 * العروض — وجبات العيلة والاستربس من المنيو الرسمي للمطعم.
 * مفيش أسعار مخترعة: دي نفس أسعار المنيو.
 */
export const offers = {
  crunch: [
    { id: 'offer-family', n: '١', name: 'فاميلي ميل', desc: '٩ قطع فراخ - بطاطس كبير - ٣ كولسلو - ٨ عيش.', price: 380, img: '/images/table-spread.webp', family: 'crunch', sort: 1 },
    { id: 'offer-big-family', n: '٢', name: 'بيج فاميلي ميل', desc: '١٢ قطعة فراخ - ٢ بطاطس كبير - ٤ كولسلو - ١٢ عيش.', price: 500, img: '/images/table-spread.webp', family: 'crunch', sort: 2 },
    { id: 'offer-family-mix', n: '٣', name: 'فاميلي ميكس ميل', desc: '١٢ قطعة فراخ - ٦ قطع استربس - ٢ ارز كبير - ٢ بطاطس كبير - ٦ كولسلو - ١٤ عيش.', price: 800, img: '/images/table-spread.webp', family: 'crunch', sort: 3 },
    { id: 'offer-twins', n: '٤', name: 'وجبة التوينز', desc: '٤ قطع فراخ - ٢ قطعة استربس - ارز كبير - بطاطس كبير - ٢ كولسلو - ٤ عيش.', price: 270, img: '/images/table-spread.webp', family: 'crunch', sort: 4 },
  ],
  saytara: [
    { id: 'offer-strips-3', n: '١', name: 'وجبة ٣ قطع استربس', desc: '٣ قطع استربس - بطاطس - كولسلو - عيش.', price: 110, img: '/images/item-strips.webp', family: 'saytara', sort: 1 },
    { id: 'offer-strips-5', n: '٢', name: 'وجبة ٥ قطع استربس', desc: '٥ قطع استربس - بطاطس - كولسلو - عيش.', price: 160, img: '/images/item-strips.webp', family: 'saytara', sort: 2 },
    { id: 'offer-strips-7', n: '٣', name: 'وجبة ٧ قطع استربس', desc: '٧ قطع استربس - بطاطس - كولسلو - عيش.', price: 200, img: '/images/item-strips.webp', family: 'saytara', sort: 3 },
  ],
}

// kept for backward-compat imports
export const combos = offers.crunch

export const gallery = [
  { img: '/images/table-spread.webp', alt: 'صينية الشريعي كاملة على الترابيزة', span: 'wide' },
  { img: '/images/item-bucket.webp', alt: 'باكيت فراخ مقرمشة', span: 'tall' },
  { img: '/images/item-fries.webp', alt: 'بطاطس بالصوص', span: 'tall' },
  { img: '/images/item-wrap.webp', alt: 'راب مقطوع نصين', span: 'tall' },
  { img: '/images/item-wings.webp', alt: 'قطع فراخ مقرمشة', span: 'wide' },
  { img: '/images/item-burger-double.webp', alt: 'برجر دبل', span: 'tall' },
  { img: '/images/item-ricebox.webp', alt: 'وجبة بالارز', span: 'tall' },
]

export const ticker = ['مفتوحين ٢٤ ساعة', 'فراخ طازة كل يوم', 'خلطة سرية', 'زيت نظيف دايماً', 'قرمشة حقيقية', 'دليفري ٣٠ جنيه']

export const steps = [
  { n: '٠١', title: 'تتبيلة على الأصول', desc: 'الفراخ بتتبل بالخلطة السرية، عشان الطعم يوصل لآخر لقمة مش بس القشرة.' },
  { n: '٠٢', title: 'تحمير مظبوط', desc: 'قشرة هشة وقلب طري — القرمشة اللي بتتسمع من أول لقمة.' },
  { n: '٠٣', title: 'تتقدم على طول', desc: 'من الزيت للبوكس لإيدك في دقائق. مفتوحين ٢٤ ساعة.' },
]

export const branches = [
  {
    name: 'فرع بني مزار',
    area: 'شارع المحكمة - بجوار مدرسة التجارة بنات، بني مزار، المنيا',
    hours: 'مفتوحين ٢٤ ساعة',
    phone: '01140333302',
    services: ['دليفري', 'استلام من الفرع'],
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('تشك ان فرايد تشيكن شارع المحكمة بني مزار المنيا'),
  },
  {
    name: 'فرع مغاغة',
    area: 'شارع الثورة - شارع هايسندا - خلف صيدلية د/ أحمد السعيد، مغاغة، المنيا',
    hours: 'مفتوحين ٢٤ ساعة',
    phone: '01140333302',
    services: ['دليفري', 'استلام من الفرع'],
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('تشك ان فرايد تشيكن شارع الثورة مغاغة المنيا'),
  },
]
