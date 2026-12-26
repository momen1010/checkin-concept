/**
 * منيو مطعم الشريعي — مفرّغ من صورة المنيو الرسمية اللي بعتها صاحب المطعم
 * (منيو الفيسبوك، ديسمبر ٢٠٢٦). الأسعار بالجنيه المصري زي ما هي على المنيو.
 * الأصناف اللي مكتوب عليها «راجع السعر» أو «راجع الاسم» هي اللي مش اتقريت
 * بثقة من الصورة، ومكتوب عنها في تقرير التفريغ.
 * لما الموقع يتوصل بفايربيز، المنيو بيتحمّل من مجموعة `menu` والملف ده fallback.
 * الأصناف اللي ليها `sizes` بتظهر شرايط مقاسات على الكارت، و price = أرخص مقاس.
 */
export const categories = [
  { id: 'pizza', name: 'بيتزا المطاعم' },
  { id: 'sandwiches', name: 'السندوتشات' },
  { id: 'combos', name: 'وجبات الشريعي' },
  { id: 'sweets', name: 'فطائر حلو' },
  { id: 'crepe-meals', name: 'كريب المطاعم' },
  { id: 'pasta', name: 'المكرونة' },
  { id: 'extras', name: 'الإضافات' },
  { id: 'crepe-drink', name: 'كريبة ومشربة' },
  { id: 'crepe', name: 'الكريب' },
  { id: 'mealbox', name: 'الميل بوكس والمسحب' },
  { id: 'nagger', name: 'وجبة نجر' },
  { id: 'shawarma', name: 'الشاورما' },
  { id: 'pizza-big', name: 'البيتزا' },
  { id: 'hawawshi', name: 'حواوشي إيطالي' },
  { id: 'juices', name: 'العصائر' },
  { id: 'waffle', name: 'الوافل' },
  { id: 'pancake', name: 'البان كيك' },
]

const SZ = (pairs) => pairs.map(([label, price]) => ({ label, price }))

export const items = [

  // ── بيتزا المطاعم ──
  { id: 'pz-sogok', cat: 'pizza', name: 'بيتزا سجق', sizes: SZ([['عادي', 150], ['M', 190], ['L', 210], ['XL', 240]]), price: 150 },
  { id: 'pz-lahma-mfruma', cat: 'pizza', name: 'بيتزا لحمة مفرومة', sizes: SZ([['عادي', 150], ['M', 190], ['L', 210], ['XL', 240]]), price: 150 },
  { id: 'pz-shawarma-firakh', cat: 'pizza', name: 'بيتزا شاورما فراخ', sizes: SZ([['عادي', 150], ['M', 190], ['L', 210], ['XL', 240]]), price: 150 },
  { id: 'pz-strips', cat: 'pizza', name: 'بيتزا استربس', sizes: SZ([['عادي', 150], ['M', 190], ['L', 210], ['XL', 240]]), price: 150 },
  { id: 'pz-salami', cat: 'pizza', name: 'بيتزا سلامي', sizes: SZ([['عادي', 150], ['M', 190], ['L', 210], ['XL', 240]]), price: 150 },
  { id: 'pz-mix-firakh', cat: 'pizza', name: 'بيتزا ميكس فراخ', sizes: SZ([['عادي', 150], ['M', 195], ['L', 225], ['XL', 240]]), price: 150 },
  { id: 'pz-mix-lohom', cat: 'pizza', name: 'بيتزا ميكس لحوم', sizes: SZ([['عادي', 150], ['M', 195], ['L', 225], ['XL', 240]]), price: 150 },
  { id: 'pz-mix-gibn', cat: 'pizza', name: 'بيتزا ميكس جبن', sizes: SZ([['عادي', 150], ['M', 195], ['L', 225], ['XL', 240]]), price: 150 },
  { id: 'pz-gambari', cat: 'pizza', name: 'بيتزا جمبري', sizes: SZ([['L', 250], ['XL', 290]]), price: 250, badge: 'راجع السعر' },
  { id: 'pz-elshary', cat: 'pizza', name: 'بيتزا الشريعي', sizes: SZ([['L', 250], ['XL', 290]]), price: 250, badge: 'راجع السعر', signature: true },

  // ── الشطائر ──
  { id: 'sd-burger-lahma', cat: 'sandwiches', name: 'سندوتش برجر لحمة', price: 65 },
  { id: 'sd-horum-lohom', cat: 'sandwiches', name: 'سندوتش الهورم الترايب لحوم', price: 180 },
  { id: 'sd-horum-firakh', cat: 'sandwiches', name: 'سندوتش الهورم الترايب فراخ', price: 180 },
  { id: 'sd-burger-1door', cat: 'sandwiches', name: 'سندوتش برجر لحمة ١ دور', price: 95 },
  { id: 'sd-burger-2door', cat: 'sandwiches', name: 'سندوتش برجر لحمة ٢ دور', price: 150 },
  { id: 'sd-crispy', cat: 'sandwiches', name: 'سندوتش كريسبي', price: 95 },
  { id: 'sd-crispy-2door', cat: 'sandwiches', name: 'سندوتش كريسبي ٢ دور', price: 150 },
  { id: 'sd-burger-fransawi', cat: 'sandwiches', name: 'سندوتش برجر فرنساوي', price: 65 },
  { id: 'sd-shabkn-ranch', cat: 'sandwiches', name: 'سندوتش شبكن رانش', price: 105 },
  { id: 'sd-kibda-grill', cat: 'sandwiches', name: 'سندوتش كبدة جريل', price: 25 },
  { id: 'sd-fahita', cat: 'sandwiches', name: 'سندوتش فاهيتا', price: 75 },
  { id: 'sd-shish-tawook', cat: 'sandwiches', name: 'سندوتش شيش طاووق', price: 75 },
  { id: 'sd-sogok', cat: 'sandwiches', name: 'سندوتش سجق', price: 25, badge: 'راجع الاسم' },

  // ── وجبات الشريعي ──
  { id: 'wg-super-elshary', cat: 'combos', name: 'وجبة سوبر الشريعي', price: 185, signature: true },
  { id: 'wg-shish-tawook', cat: 'combos', name: 'وجبة شيش طاووق', price: 120 },
  { id: 'wg-strips-3', cat: 'combos', name: 'وجبة استربس ٣ قطع بالرز', price: 150 },

  // ── فطائر حلو ──
  { id: 'ft-sukr-sada', cat: 'sweets', name: 'فطيرة سكر سادة', sizes: SZ([['صغير', 45], ['كبير', 65]]), price: 45, badge: 'راجع السعر' },
  { id: 'ft-sukr-laban', cat: 'sweets', name: 'فطيرة سكر ولبن', sizes: SZ([['صغير', 60], ['كبير', 90]]), price: 60, badge: 'راجع السعر' },
  { id: 'ft-mkasarat-asal', cat: 'sweets', name: 'فطيرة مكسرات وعسل', sizes: SZ([['صغير', 95], ['كبير', 120]]), price: 95 },
  { id: 'ft-fustuk-asal', cat: 'sweets', name: 'فطيرة فستق وعسل', sizes: SZ([['صغير', 110], ['كبير', 150]]), price: 110 },
  { id: 'ft-mashuba-fustuk', cat: 'sweets', name: 'مسحوبة فستق وعسل', sizes: SZ([['صغير', 110], ['كبير', 150]]), price: 110, badge: 'راجع الاسم' },
  { id: 'ft-kunafa-fustuk', cat: 'sweets', name: 'كنافة فستق وعسل', sizes: SZ([['صغير', 100], ['كبير', 140]]), price: 100 },
  { id: 'ft-nutella', cat: 'sweets', name: 'فطيرة نوتيلا', sizes: SZ([['صغير', 110], ['كبير', 150]]), price: 110 },
  { id: 'ft-lotus', cat: 'sweets', name: 'فطيرة لوتس', sizes: SZ([['صغير', 120], ['كبير', 160]]), price: 120 },
  { id: 'ft-manga', cat: 'sweets', name: 'فطيرة مانجا', sizes: SZ([['صغير', 110], ['كبير', 190]]), price: 110, badge: 'راجع الاسم' },
  { id: 'ft-kunafa-manga', cat: 'sweets', name: 'كنافة مانجا', sizes: SZ([['صغير', 110], ['كبير', 150]]), price: 110 },
  { id: 'ft-mkasarat-fawakih', cat: 'sweets', name: 'فطيرة مكسرات فواكه', sizes: SZ([['صغير', 160], ['كبير', 220]]), price: 160, badge: 'راجع الاسم' },
  { id: 'ft-mkasarat-fawakih-nutella', cat: 'sweets', name: 'فطيرة مكسرات فواكه نوتيلا', sizes: SZ([['صغير', 190], ['كبير', 250]]), price: 190 },
  { id: 'ft-helw-elshary', cat: 'sweets', name: 'فطيرة حلو الشريعي', sizes: SZ([['صغير', 180], ['كبير', 240]]), price: 180 },

  // ── كريب المطاعم ──
  { id: 'cr-khudar', cat: 'crepe-meals', name: 'كريب خضار', price: 65 },
  { id: 'cr-batatis', cat: 'crepe-meals', name: 'كريب بطاطس', price: 65 },
  { id: 'cr-lolwa', cat: 'crepe-meals', name: 'كريب لولوة', price: 85 },
  { id: 'cr-mashroom', cat: 'crepe-meals', name: 'كريب مشروم', price: 75 },
  { id: 'pz2-khudar', cat: 'crepe-meals', name: 'بيتزا خضار', price: 140 },
  { id: 'pz2-mashroom', cat: 'crepe-meals', name: 'بيتزا مشروم', price: 140 },
  { id: 'pz2-lolwa', cat: 'crepe-meals', name: 'بيتزا لولوة', price: 140 },
  { id: 'pz2-gambari', cat: 'crepe-meals', name: 'بيتزا جمبري', price: 170 },

  // ── المكرونة ──
  { id: 'ps-nagrsko', cat: 'pasta', name: 'مكرونة نجرسكو', sizes: SZ([['صغير', 100], ['كبير', 125]]), price: 100 },
  { id: 'ps-strips', cat: 'pasta', name: 'مكرونة استربس', sizes: SZ([['صغير', 100], ['كبير', 125]]), price: 100 },
  { id: 'ps-mix-firakh', cat: 'pasta', name: 'مكرونة ميكس فراخ', sizes: SZ([['صغير', 100], ['كبير', 125]]), price: 100 },
  { id: 'ps-mix-lohom', cat: 'pasta', name: 'مكرونة ميكس لحوم', sizes: SZ([['صغير', 100], ['كبير', 125]]), price: 100 },
  { id: 'ps-gambari', cat: 'pasta', name: 'مكرونة جمبري', sizes: SZ([['صغير', 110], ['كبير', 125]]), price: 110 },
  { id: 'ps-lahma-mfruma', cat: 'pasta', name: 'مكرونة لحمة مفرومة', sizes: SZ([['صغير', 100], ['كبير', 125]]), price: 100 },

  // ── الإضافات ──
  { id: 'ex-batatis-wsat', cat: 'extras', name: 'باكت بطاطس وسط', price: 20 },
  { id: 'ex-batatis-kbir', cat: 'extras', name: 'باكت بطاطس كبير', price: 30 },
  { id: 'ex-mozzarella', cat: 'extras', name: 'إضافة موتزاريلا', price: 15 },
  { id: 'ex-mozzarella-sticks', cat: 'extras', name: 'إضافة صوابع جبنة موتزاريلا', price: 20 },
  { id: 'ex-romy', cat: 'extras', name: 'إضافة رومي', price: 20 },
  { id: 'ex-shkn', cat: 'extras', name: 'إضافة أي نوع الشكن', price: 45 },
  { id: 'ex-batatis', cat: 'extras', name: 'إضافة بطاطس', price: 10, badge: 'راجع السعر' },
  { id: 'ex-beef', cat: 'extras', name: 'إضافة أي نوع بيف', price: 45 },
  { id: 'ex-gambari', cat: 'extras', name: 'إضافة جمبري', price: 50 },
  { id: 'ex-rice', cat: 'extras', name: 'طبق أرز بسمتي', price: 30 },
  { id: 'ex-sauce-cheddar', cat: 'extras', name: 'إضافة صوص شيدر', price: 20 },
  { id: 'ex-sauce-ranch', cat: 'extras', name: 'إضافة صوص رانش', price: 20 },
  { id: 'ex-sauce-bbq', cat: 'extras', name: 'إضافة صوص باربيكيو', price: 20 },
  { id: 'ex-stuffing', cat: 'extras', name: 'إضافة حشو اطراف', price: 20, badge: 'راجع السعر' },
  { id: 'ex-coleslaw', cat: 'extras', name: 'إضافة كول سلو', price: 15 },
  { id: 'ex-toumiya', cat: 'extras', name: 'إضافة تومية', price: 5 },
  { id: 'ex-kaiser', cat: 'extras', name: 'إضافة عيش كيزر', price: 5 },
  { id: 'ex-chicken-piece', cat: 'extras', name: 'فرخ صدر او ورك للوجبة', price: 20 },

  // ── كريبة ومشربة ──
  { id: 'cd-koreiba', cat: 'crepe-drink', name: 'كريبة', sizes: SZ([['عادي', 60], ['M', 120], ['L', 230], ['XL', 460]]), price: 60, badge: 'راجع السعر' },
  { id: 'cd-mashraba', cat: 'crepe-drink', name: 'مشربة', sizes: SZ([['عادي', 110], ['M', 220], ['L', 440], ['XL', 885]]), price: 110, badge: 'راجع السعر' },

  // ── الكريب ──
  { id: 'kr-firakh-bania', cat: 'crepe', name: 'كريب فراخ بانية', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-kofta', cat: 'crepe', name: 'كريب كفتة', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-sogok', cat: 'crepe', name: 'كريب سجق', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-burger-firakh', cat: 'crepe', name: 'كريب برجر فراخ', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-burger-lahma', cat: 'crepe', name: 'كريب برجر لحمة', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-kibda', cat: 'crepe', name: 'كريب كبدة', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-sosis', cat: 'crepe', name: 'كريب سوسيس', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-mashroom-kash', cat: 'crepe', name: 'كريب مشروم بالكاش', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60, badge: 'راجع الاسم' },
  { id: 'kr-mix-gibn', cat: 'crepe', name: 'كريب ميكس جبن', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-batatis', cat: 'crepe', name: 'كريب بطاطس', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-mashroom', cat: 'crepe', name: 'كريب مشروم', sizes: SZ([['صغير', 65], ['كبير', 80]]), price: 65 },
  { id: 'kr-gambari', cat: 'crepe', name: 'كريب جمبري', price: 110 },
  { id: 'kr-chicken-takms', cat: 'crepe', name: 'كريب تشيكن تاكمس', price: 110, badge: 'راجع الاسم' },
  { id: 'kr-chicken-ranch', cat: 'crepe', name: 'كريب تشيكن رانش', price: 110 },
  { id: 'kr-chicken-bbq', cat: 'crepe', name: 'كريب تشيكن باربكيو', price: 110 },
  { id: 'kr-tona', cat: 'crepe', name: 'كريب تونة', sizes: SZ([['صغير', 60], ['كبير', 80]]), price: 60 },
  { id: 'kr-fahita-firakh', cat: 'crepe', name: 'كريب فاهيتا فراخ', sizes: SZ([['صغير', 95], ['كبير', 115]]), price: 95 },
  { id: 'kr-strips', cat: 'crepe', name: 'كريب استربس', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-zinger', cat: 'crepe', name: 'كريب زنجر', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-mix-firakh', cat: 'crepe', name: 'كريب ميكس فراخ', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-shawarma-firakh', cat: 'crepe', name: 'كريب شاورما فراخ', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-shish-tawook', cat: 'crepe', name: 'كريب شيش طاووق', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-mix-lohom', cat: 'crepe', name: 'كريب ميكس لحوم', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-mashroom2', cat: 'crepe', name: 'كريب مشروم', sizes: SZ([['صغير', 85], ['كبير', 105]]), price: 85 },
  { id: 'kr-nutella', cat: 'crepe', name: 'كريب نوتيلا', price: 45 },
  { id: 'kr-nutella-mix', cat: 'crepe', name: 'كريب نوتيلا ميكس', price: 70 },
  { id: 'kr-nutella-moz', cat: 'crepe', name: 'كريب نوتيلا بالموز', price: 70 },
  { id: 'kr-roll-strips', cat: 'crepe', name: 'كريب رول استربس', price: 120 },
  { id: 'kr-roll-shawarma', cat: 'crepe', name: 'كريب رول شاورما', price: 120 },
  { id: 'kr-mix-egy-shawarma', cat: 'crepe', name: 'كريب ميكس ايجي شاورما', sizes: SZ([['صغير', 95], ['كبير', 120]]), price: 95 },
  { id: 'kr-koromba', cat: 'crepe', name: 'كريب كرنبة', price: 120, badge: 'راجع الاسم' },
  { id: 'kr-burger-takms', cat: 'crepe', name: 'كريب برجر تاكمس', price: 100, badge: 'راجع الاسم' },

  // ── الميل بوكس والمسحب ──
  { id: 'mb-1', cat: 'mealbox', name: 'ميل بوكس ١ قطعة', price: 45 },
  { id: 'mb-2', cat: 'mealbox', name: 'ميل بوكس ٢ قطعة', sizes: SZ([['صغير', 75], ['كبير', 110]]), price: 75 },
  { id: 'mb-3', cat: 'mealbox', name: 'ميل بوكس ٣ قطع', sizes: SZ([['صغير', 115], ['كبير', 145]]), price: 115 },
  { id: 'mb-4', cat: 'mealbox', name: 'ميل بوكس ٤ قطع', price: 205 },
  { id: 'mb-5', cat: 'mealbox', name: 'ميل بوكس ٥ قطع', price: 255 },
  { id: 'mb-6', cat: 'mealbox', name: 'ميل بوكس ٦ قطع', price: 305 },
  { id: 'mb-9', cat: 'mealbox', name: 'ميل بوكس ٩ قطع', price: 450 },
  { id: 'mb-12', cat: 'mealbox', name: 'ميل بوكس ١٢ قطعة', price: 575 },

  // ── وجبة نجر ──
  { id: 'ng-2', cat: 'nagger', name: 'وجبة نجر ٢ قطعة', sizes: SZ([['صغير', 75], ['كبير', 110]]), price: 75 },
  { id: 'ng-3', cat: 'nagger', name: 'وجبة نجر ٣ قطع', sizes: SZ([['صغير', 115], ['كبير', 145]]), price: 115 },
  { id: 'ng-5', cat: 'nagger', name: 'وجبة نجر ٥ قطع', price: 205 },
  { id: 'ng-6', cat: 'nagger', name: 'وجبة نجر ٦ قطع', price: 255 },
  { id: 'ng-7', cat: 'nagger', name: 'وجبة نجر ٧ قطع', price: 305 },
  { id: 'ng-14', cat: 'nagger', name: 'وجبة نجر ١٤ قطعة', price: 415 },

  // ── الشاورما ──
  { id: 'sh-souri', cat: 'shawarma', name: 'ساندوتش شاورما سوري', sizes: SZ([['صغير', 45], ['كبير', 55]]), price: 45 },
  { id: 'sh-fransawi', cat: 'shawarma', name: 'ساندوتش شاورما فرنساوي', price: 80 },
  { id: 'sh-kibda', cat: 'shawarma', name: 'ساندوتش شاورما كبدة', price: 45 },
  { id: 'sh-batatis', cat: 'shawarma', name: 'ساندوتش بطاطس', price: 30 },
  { id: 'sh-batatis-mozz', cat: 'shawarma', name: 'ساندوتش بطاطس موتزاريلا', price: 40 },
  { id: 'sh-dagag', cat: 'shawarma', name: 'فئة شاورما دجاج', sizes: SZ([['صغير', 110], ['كبير', 135]]), price: 110, signature: true },
  { id: 'sh-arabi-meal', cat: 'shawarma', name: 'وجبة شاورما عربي', sizes: SZ([['صغير', 100], ['كبير', 145]]), price: 100 },
  { id: 'sh-arabi-extra', cat: 'shawarma', name: 'وجبة شاورما عربي اكسترا', sizes: SZ([['صغير', 140], ['كبير', 175]]), price: 140 },
  { id: 'sh-arabi-family', cat: 'shawarma', name: 'وجبة شاورما عربي عائلي', price: 170, badge: 'راجع السعر' },
  { id: 'sh-kilo', cat: 'shawarma', name: 'شاورما بالكيلو (عيش - تومية - مخلل)', sizes: SZ([['صغير', 90], ['كبير', 145]]), price: 90 },

  // ── البيتزا ──
  { id: 'pzb-margherita', cat: 'pizza-big', name: 'بيتزا مارجريتا', sizes: SZ([['صغير', 110], ['وسط', 140], ['كبير', 165]]), price: 110 },
  { id: 'pzb-sogok', cat: 'pizza-big', name: 'بيتزا سجق', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-kofta', cat: 'pizza-big', name: 'بيتزا كفتة', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-burger', cat: 'pizza-big', name: 'بيتزا برجر', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-bania', cat: 'pizza-big', name: 'بيتزا بانية', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-mashroom', cat: 'pizza-big', name: 'بيتزا مشروم', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-sosis-lahma', cat: 'pizza-big', name: 'بيتزا سوسيس لحمة', sizes: SZ([['صغير', 120], ['وسط', 140], ['كبير', 180]]), price: 120 },
  { id: 'pzb-strips', cat: 'pizza-big', name: 'بيتزا استربس', sizes: SZ([['صغير', 130], ['وسط', 160], ['كبير', 205]]), price: 130 },
  { id: 'pzb-lahma-mfruma', cat: 'pizza-big', name: 'بيتزا لحمة مفرومة', sizes: SZ([['صغير', 130], ['وسط', 160], ['كبير', 205]]), price: 130 },
  { id: 'pzb-shawarma-firakh', cat: 'pizza-big', name: 'بيتزا شاورما فراخ', sizes: SZ([['صغير', 130], ['وسط', 160], ['كبير', 205]]), price: 130 },
  { id: 'pzb-shish-tawook', cat: 'pizza-big', name: 'بيتزا شيش طاووق', sizes: SZ([['صغير', 130], ['وسط', 160], ['كبير', 205]]), price: 130 },
  { id: 'pzb-mix-firakh', cat: 'pizza-big', name: 'بيتزا ميكس فراخ', sizes: SZ([['صغير', 135], ['وسط', 170], ['كبير', 215]]), price: 135 },
  { id: 'pzb-mix-lohom', cat: 'pizza-big', name: 'بيتزا ميكس لحوم', sizes: SZ([['صغير', 135], ['وسط', 170], ['كبير', 215]]), price: 135 },
  { id: 'pzb-mix-gibn', cat: 'pizza-big', name: 'بيتزا ميكس جبن', sizes: SZ([['صغير', 135], ['وسط', 170], ['كبير', 215]]), price: 135 },
  { id: 'pzb-fahita', cat: 'pizza-big', name: 'بيتزا فاهيتا', sizes: SZ([['صغير', 140], ['وسط', 180], ['كبير', 220]]), price: 140 },
  { id: 'pzb-chicken-ranch', cat: 'pizza-big', name: 'بيتزا تشيكن رانش', sizes: SZ([['صغير', 150], ['وسط', 185], ['كبير', 235]]), price: 150 },
  { id: 'pzb-chicken-bbq', cat: 'pizza-big', name: 'بيتزا تشيكن باربكيو', sizes: SZ([['صغير', 150], ['وسط', 185], ['كبير', 235]]), price: 150 },
  { id: 'pzb-salami', cat: 'pizza-big', name: 'بيتزا سلامي', sizes: SZ([['صغير', 160], ['وسط', 190], ['كبير', 205]]), price: 160, badge: 'راجع السعر' },
  { id: 'pzb-tona', cat: 'pizza-big', name: 'بيتزا تونة', sizes: SZ([['وسط', 180], ['كبير', 195]]), price: 180, badge: 'راجع السعر' },
  { id: 'pzb-gambari', cat: 'pizza-big', name: 'بيتزا جمبري', sizes: SZ([['وسط', 195], ['كبير', 225]]), price: 195, badge: 'راجع السعر' },
  { id: 'pzb-four-season', cat: 'pizza-big', name: 'بيتزا فور سيزون', sizes: SZ([['وسط', 195], ['كبير', 225]]), price: 195, badge: 'راجع السعر' },
  { id: 'pzb-broli', cat: 'pizza-big', name: 'بيتزا برولي', sizes: SZ([['وسط', 195], ['كبير', 225]]), price: 195, badge: 'راجع السعر' },

  // ── حواوشي إيطالي ──
  { id: 'hw-mix-firakh', cat: 'hawawshi', name: 'حواوشي إيطالي ميكس فراخ', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-mix-lohom', cat: 'hawawshi', name: 'حواوشي إيطالي ميكس لحوم', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-mix-gibn', cat: 'hawawshi', name: 'حواوشي إيطالي ميكس جبن', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-shawarma-firakh', cat: 'hawawshi', name: 'حواوشي إيطالي شاورما فراخ', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-strips', cat: 'hawawshi', name: 'حواوشي إيطالي استربس', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-mashroom', cat: 'hawawshi', name: 'حواوشي إيطالي مشروم', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },
  { id: 'hw-shish', cat: 'hawawshi', name: 'حواوشي إيطالي شيش', sizes: SZ([['صغير', 130], ['كبير', 180]]), price: 130 },

  // ── العصائر ──
  { id: 'j-water-small', cat: 'juices', name: 'مياه معدنية صغير', price: 10 },
  { id: 'j-water-big', cat: 'juices', name: 'مياه معدنية كبير', price: 25 },
  { id: 'j-pepsi-can', cat: 'juices', name: 'كانز بيبسي', price: 25 },
  { id: 'j-pepsi-liter', cat: 'juices', name: 'لتر بيبسي', price: 50 },

  // ── الوافل ──
  { id: 'wf-nutella', cat: 'waffle', name: 'وافل نوتيلا', price: 35 },
  { id: 'wf-waffle', cat: 'waffle', name: 'وافل وافل', price: 35, badge: 'راجع الاسم' },
  { id: 'wf-nutella-moz', cat: 'waffle', name: 'وافل نوتيلا موز', price: 45 },
  { id: 'wf-nutella-tofa7', cat: 'waffle', name: 'وافل نوتيلا تفاح', price: 45 },
  { id: 'wf-nutella-oreo', cat: 'waffle', name: 'وافل نوتيلا اوريو', price: 50 },
  { id: 'wf-lotus', cat: 'waffle', name: 'وافل لوتس', price: 50 },
  { id: 'wf-mango-sauce', cat: 'waffle', name: 'وافل صوص مانجو', price: 50 },
  { id: 'wf-hohoz', cat: 'waffle', name: 'وافل هوهوز', price: 50, badge: 'راجع الاسم' },
  { id: 'wf-mix-sauces', cat: 'waffle', name: 'وافل ميكس صوصات', price: 60 },
  { id: 'wf-mix-fruits', cat: 'waffle', name: 'وافل ميكس فواكه', price: 70 },
  { id: 'wf-caramel', cat: 'waffle', name: 'وافل كراميل', price: 50 },
  { id: 'wf-marwiya', cat: 'waffle', name: 'وافل مروية', price: 50, badge: 'راجع الاسم' },
  { id: 'wf-eshta-mango', cat: 'waffle', name: 'وافل فشطة مانجو', price: 60 },
  { id: 'wf-nutella-white', cat: 'waffle', name: 'وافل نوتيلا + وايت', price: 60 },
  { id: 'wf-eshta-strawberry', cat: 'waffle', name: 'وافل فشطة فراولة', price: 70 },
  { id: 'wf-elshary', cat: 'waffle', name: 'وافل الشريعي', price: 80 },
  { id: 'wf-harm-elshary', cat: 'waffle', name: 'وافل حرم الشريعي', price: 110, badge: 'راجع الاسم' },
  { id: 'wf-pistachio', cat: 'waffle', name: 'وافل بيستاشيو', price: 90 },
  { id: 'wf-bomb', cat: 'waffle', name: 'وافل القنبلة', price: 80 },
  { id: 'wf-nutella-big', cat: 'waffle', name: 'وافل نوتيلا كبير', price: 110 },

  // ── البان كيك ──
  { id: 'pk-15', cat: 'pancake', name: 'بان كيك ١٥ قطعة', price: 50 },
  { id: 'pk-25', cat: 'pancake', name: 'بان كيك ٢٥ قطعة', price: 70 },
]

export const signature = items.filter((i) => i.signature)

export const heroSlides = [
  {
    id: 's1',
    kicker: 'المعنى الحقيقي للفرايد تشيكن',
    title: 'القرمشة اللي بتعمل فرق',
    body: 'فراخ طازة بتتبل كل يوم وتتحمر على دفعتين، لحد ما تطلع القشرة اللي بتتحكي عنها.',
    cta: 'شوف المنيو',
    to: '/menu',
    itemId: 'wg-super-elshary',
  },
]

/**
 * العروض — بتتدار من لوحة التحكم (مجموعة offers على فايربيز).
 * المنيو الجديد مالوش عروض مجمّعة، فالقائمة فاضية لحد ما تتحدد من اللوحة.
 */
export const offers = { crunch: [], saytara: [] }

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
    name: 'مركز الفشن',
    area: 'مركز الفشن',
    hours: 'مفتوحين ٢٤ ساعة',
    phone: '01119346488',
    services: ['دليفري', 'استلام من الفرع'],
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('مركز الفشن'),
  },
]
