/**
 * منيو مطعم الشريعي — مفرّغ من صور المنيو الرسمية اللي بعتها صاحب المطعم
 * (تلات صور، ديسمبر ٢٠٢٦). الصور محفوظة في /workspace/menu-source/.
 * التفريغ سطر بسطر في /workspace/menu-reread-notes.txt.
 *
 * قواعد:
 * - الأسعار اللي على الصورة هي اللي على الموقع، من غير أي تصرف.
 * - اللي مش مقروء بثقة عليه badge «راجع ...» ومكتوب في تقرير التفريغ.
 * - الميل بوكس والزنجر بتنزل «قطع» مش مقاسات، لأن المنيو بيعرضها كسلم كميات.
 * - ملاحظة المنيو المطبوعة: «لاضافة ارز على الطلب يتم اضافة 25 جنيه» —
 *   معمولة صنف إضافة تحت الإضافات.
 * - لما الموقع يتوصل بفايربيز، المنيو بيتحمّل من مجموعة `menu` والملف ده fallback.
 */
export const categories = [
  { id: 'fattayer', name: 'فطائر المطاعم' },
  { id: 'sandwiches', name: 'السندوتشات' },
  { id: 'combos', name: 'وجبات الشريعي' },
  { id: 'crepe-masry', name: 'الكريب المصري' },
  { id: 'extras', name: 'الإضافات' },
  { id: 'sweets', name: 'فطائر حلو' },
  { id: 'pasta', name: 'المكرونة' },
  { id: 'kreiba', name: 'كريبة ومشربة' },
  { id: 'pizza', name: 'البيتزا' },
  { id: 'mealbox', name: 'الميل بوكس' },
  { id: 'zinger', name: 'وجبة زنجر' },
  { id: 'shawarma', name: 'الشاورما' },
  { id: 'crepe', name: 'الكريب' },
  { id: 'hawawshi', name: 'حواوشي إيطالي' },
  { id: 'waffle', name: 'الوافل' },
  { id: 'drinks', name: 'المشروبات' },
  { id: 'pancake', name: 'البان كيك' },
]

const SZ = (pairs) => pairs.map(([label, price]) => ({ label, price }))

// فطائر المطاعم: أربع خانات على المنيو — صغير / M / L / XL (الأسعار من اليمين للشمال)
const FT4 = SZ([['صغير', 130], ['M', 190], ['L', 210], ['XL', 240]])
const FT4MIX = SZ([['صغير', 130], ['M', 195], ['L', 225], ['XL', 260]])
// البيتزا: تلات أسعار على المنيو من غير أسماء مقاسات مطبوعة، الأصغر الأول
const PZ3 = (a, b, c) => SZ([['صغير', a], ['وسط', b], ['كبير', c]])
// الكريب والمكرونة والحلو: عمودين
const P2 = (a, b) => SZ([['عادي', a], ['كبير', b]])

export const items = [

  // ── فطائر المطاعم ──
  { id: 'ftm-sogok', cat: 'fattayer', name: 'فطيرة سجق', sizes: FT4, price: 130 },
  { id: 'ftm-lahma-mfruma', cat: 'fattayer', name: 'فطيرة لحمة مفرومة', sizes: FT4, price: 130 },
  { id: 'ftm-shawarma-firakh', cat: 'fattayer', name: 'فطيرة شاورما فراخ', sizes: FT4, price: 130 },
  { id: 'ftm-strips', cat: 'fattayer', name: 'فطيرة استربس', sizes: FT4, price: 130 },
  { id: 'ftm-salami', cat: 'fattayer', name: 'فطيرة سلامي', sizes: FT4, price: 130 },
  { id: 'ftm-mix-firakh', cat: 'fattayer', name: 'فطيرة ميكس فراخ', sizes: FT4MIX, price: 130 },
  { id: 'ftm-mix-lohom', cat: 'fattayer', name: 'فطيرة ميكس لحوم', sizes: FT4MIX, price: 130 },
  { id: 'ftm-mix-gibn', cat: 'fattayer', name: 'فطيرة ميكس جبن', sizes: FT4MIX, price: 130 },
  { id: 'ftm-gambari', cat: 'fattayer', name: 'فطيرة جمبري', sizes: SZ([['وسط', 250], ['كبير', 290]]), price: 250, badge: 'راجع المقاس' },
  { id: 'ftm-elshary', cat: 'fattayer', name: 'فطيرة الشريعي', sizes: SZ([['وسط', 250], ['كبير', 290]]), price: 250, badge: 'راجع المقاس', signature: true },
  { id: 'ftm-maroog', cat: 'fattayer', name: 'مارووووج الشاورما', price: 150, badge: 'راجع الاسم' },

  // ── السندوتشات ──
  { id: 'sd-burger-lahma', cat: 'sandwiches', name: 'سندوتش برجر لحمة', price: 65 },
  { id: 'sd-horum-lohom', cat: 'sandwiches', name: 'سندوتش الهورم الرابع لحوم', price: 180, badge: 'راجع الاسم' },
  { id: 'sd-horum-firakh', cat: 'sandwiches', name: 'سندوتش الهورم الرابع فراخ', price: 180, badge: 'راجع الاسم' },
  { id: 'sd-burger-1door', cat: 'sandwiches', name: 'سندوتش برجر لحمة ١ دور', price: 95 },
  { id: 'sd-burger-2door', cat: 'sandwiches', name: 'سندوتش برجر لحمة ٢ دور', price: 150 },
  { id: 'sd-crispy', cat: 'sandwiches', name: 'سندوتش كريسبي', price: 95 },
  { id: 'sd-crispy-2door', cat: 'sandwiches', name: 'سندوتش كريسبي ٢ دور', price: 150 },
  { id: 'sd-zinger-fransawi', cat: 'sandwiches', name: 'سندوتش زنجر فرنساوي', price: 85 },
  { id: 'sd-shabkn-ranch', cat: 'sandwiches', name: 'سندوتش شبكن رانش', price: 105 },
  { id: 'sd-kibda-grill', cat: 'sandwiches', name: 'سندوتش كبدة جريل', price: 25 },
  { id: 'sd-sogok', cat: 'sandwiches', name: 'سندوتش سجق', price: 25 },
  { id: 'sd-fahita', cat: 'sandwiches', name: 'سندوتش فاهيتا', price: 75 },
  { id: 'sd-shish-tawook', cat: 'sandwiches', name: 'سندوتش شيش طاووق', price: 75 },

  // ── وجبات الشريعي ──
  { id: 'wg-super-elshary', cat: 'combos', name: 'وجبة سوبر الشريعي', price: 185, signature: true },
  { id: 'wg-shish-tawook', cat: 'combos', name: 'وجبة شيش طاووق', price: 130 },
  { id: 'wg-strips-3', cat: 'combos', name: 'وجبة استربس 3 قطع بالرز', price: 150 },
  { id: 'wg-burger', cat: 'combos', name: 'وجبة برجر', price: 120 },

  // ── الكريب المصري ──
  { id: 'cm-khudar', cat: 'crepe-masry', name: 'كريب خضار', price: 65 },
  { id: 'cm-batatis', cat: 'crepe-masry', name: 'كريب بطاطس', price: 65 },
  { id: 'cm-tuna', cat: 'crepe-masry', name: 'كريب تونة', price: 85 },
  { id: 'cm-mushroom', cat: 'crepe-masry', name: 'كريب مشروم', price: 75 },
  { id: 'cm-pizza-khudar', cat: 'crepe-masry', name: 'بيتزا خضار', price: 140 },
  { id: 'cm-pizza-mushroom', cat: 'crepe-masry', name: 'بيتزا مشروم', price: 140 },
  { id: 'cm-pizza-tuna', cat: 'crepe-masry', name: 'بيتزا تونة', price: 140 },
  { id: 'cm-pizza-gambari', cat: 'crepe-masry', name: 'بيتزا جمبري', price: 170 },

  // ── الإضافات ──
  { id: 'ex-batatis-s', cat: 'extras', name: 'باكت بطاطس وسط', price: 20 },
  { id: 'ex-batatis-l', cat: 'extras', name: 'باكت بطاطس كبير', price: 30 },
  { id: 'ex-mozzarella', cat: 'extras', name: 'إضافة موتزاريلا', price: 15 },
  { id: 'ex-mozz-sticks', cat: 'extras', name: 'إضافة صوابع جبنة موتزاريلا', price: 25 },
  { id: 'ex-romy', cat: 'extras', name: 'إضافة رومي', price: 20 },
  { id: 'ex-cheddar', cat: 'extras', name: 'إضافة صوص شيدر', price: 20 },
  { id: 'ex-ranch', cat: 'extras', name: 'إضافة صوص رانش', price: 20 },
  { id: 'ex-bbq', cat: 'extras', name: 'إضافة صوص باربيكيو', price: 20 },
  { id: 'ex-hashw', cat: 'extras', name: 'إضافة حشو اطراف', sizes: SZ([['صغير', 30], ['وسط', 35], ['كبير', 40]]), price: 30, badge: 'راجع المقاس' },
  { id: 'ex-chicken', cat: 'extras', name: 'إضافة اي نوع تشيكن', price: 45 },
  { id: 'ex-batatis', cat: 'extras', name: 'إضافة بطاطس', price: 10 },
  { id: 'ex-beef', cat: 'extras', name: 'إضافة اي نوع بيف', price: 45 },
  { id: 'ex-gambari', cat: 'extras', name: 'إضافة جمبري', price: 50 },
  { id: 'ex-rice', cat: 'extras', name: 'طبق أرز بسمتي', price: 30 },
  { id: 'ex-rice-add', cat: 'extras', name: 'إضافة أرز على الطلب', price: 25 },
  { id: 'ex-coleslaw', cat: 'extras', name: 'إضافة كول سلو', price: 30 },
  { id: 'ex-toumya', cat: 'extras', name: 'إضافة تومية', price: 5 },
  { id: 'ex-kaiser', cat: 'extras', name: 'إضافة عيش كيزر', price: 5 },
  { id: 'ex-farkh', cat: 'extras', name: 'فرخ صدر او ورك للوجبة', price: 20 },

  // ── فطائر حلو (عمودين) ──
  { id: 'sw-sukr-sada', cat: 'sweets', name: 'فطيرة سكر سادة', price: 45 },
  { id: 'sw-sukr-laban', cat: 'sweets', name: 'فطيرة سكر ولبن', price: 60 },
  { id: 'sw-mkasarat-kaster', cat: 'sweets', name: 'فطيرة مكسرات وكستر', sizes: P2(90, 95), price: 90 },
  { id: 'sw-fustuk-asal', cat: 'sweets', name: 'فطيرة فستق وعسل', sizes: P2(110, 120), price: 110 },
  { id: 'sw-basbusa', cat: 'sweets', name: 'بسبوسة فشطة وعسل', price: 110 },
  { id: 'sw-kunafa-fashta', cat: 'sweets', name: 'كنافة فشطة وعسل', price: 140 },
  { id: 'sw-nutella', cat: 'sweets', name: 'فطيرة نوتيلا', price: 110 },
  { id: 'sw-lotus', cat: 'sweets', name: 'فطيرة لوتس', sizes: P2(120, 140), price: 120 },
  { id: 'sw-manga-ab', cat: 'sweets', name: 'فطيرة مانجا وابت', price: 110 },
  { id: 'sw-kunafa-manga', cat: 'sweets', name: 'كنافة مانجا', price: 95 },
  { id: 'sw-mix-fawakih-sukr', cat: 'sweets', name: 'فطيرة ميكس فواكه سكر', sizes: P2(150, 160), price: 150 },
  { id: 'sw-mix-fawakih-nutella', cat: 'sweets', name: 'فطيرة ميكس فواكه نوتيلا', sizes: P2(160, 220), price: 160 },
  { id: 'sw-hilu-elshary', cat: 'sweets', name: 'فطيرة حلو الشريعي', sizes: P2(180, 240), price: 180, signature: true },

  // ── المكرونة (عمودين) ──
  { id: 'pa-ngrskwa', cat: 'pasta', name: 'مكرونة نجرسكوا', sizes: P2(100, 125), price: 100 },
  { id: 'pa-strips', cat: 'pasta', name: 'مكرونة استربس', sizes: P2(100, 125), price: 100 },
  { id: 'pa-mix-firakh', cat: 'pasta', name: 'مكرونة ميكس فراخ', sizes: P2(100, 125), price: 100 },
  { id: 'pa-mix-lohom', cat: 'pasta', name: 'مكرونة ميكس لحوم', sizes: P2(110, 125), price: 110 },
  { id: 'pa-gambari', cat: 'pasta', name: 'مكرونة جمبري', sizes: P2(100, 125), price: 100 },
  { id: 'pa-lahma-mfruma', cat: 'pasta', name: 'مكرونة لحمة مفرومة', sizes: P2(100, 125), price: 100 },

  // ── كريبة ومشربة (أوزان: ١/٨ / ١/٤ / ١/٢ / ١ كيلو) ──
  { id: 'kr-kreiba', cat: 'kreiba', name: 'كريبة', sizes: SZ([['⅛ كيلو', 60], ['¼ كيلو', 120], ['½ كيلو', 230], ['1 كيلو', 460]]), price: 60 },
  { id: 'kr-gambari', cat: 'kreiba', name: 'جمبري', sizes: SZ([['⅛ كيلو', 110], ['¼ كيلو', 220], ['½ كيلو', 440], ['1 كيلو', 880]]), price: 110 },

  // ── البيتزا ──
  { id: 'pz-margherita', cat: 'pizza', name: 'بيتزا مارجريتا', sizes: PZ3(110, 140, 165), price: 110 },
  { id: 'pz-sogok', cat: 'pizza', name: 'بيتزا سجق', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-kofta', cat: 'pizza', name: 'بيتزا كفتة', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-burger', cat: 'pizza', name: 'بيتزا برجر', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-banya', cat: 'pizza', name: 'بيتزا بانية', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-mushroom', cat: 'pizza', name: 'بيتزا مشروم', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-sosis-lahma', cat: 'pizza', name: 'بيتزا سوسيس لحمة', sizes: PZ3(120, 140, 180), price: 120 },
  { id: 'pz-strips', cat: 'pizza', name: 'بيتزا استربس', sizes: PZ3(130, 160, 200), price: 130 },
  { id: 'pz-lahma-mfruma', cat: 'pizza', name: 'بيتزا لحمة مفرومة', sizes: PZ3(130, 160, 200), price: 130 },
  { id: 'pz-shawarma-firakh', cat: 'pizza', name: 'بيتزا شاورما فراخ', sizes: PZ3(130, 160, 200), price: 130 },
  { id: 'pz-shish-tawook', cat: 'pizza', name: 'بيتزا شيش طاووق', sizes: PZ3(130, 160, 200), price: 130 },
  { id: 'pz-mix-firakh', cat: 'pizza', name: 'بيتزا ميكس فراخ', sizes: PZ3(135, 170, 210), price: 135 },
  { id: 'pz-mix-lohom', cat: 'pizza', name: 'بيتزا ميكس لحوم', sizes: PZ3(135, 170, 210), price: 135 },
  { id: 'pz-mix-gibn', cat: 'pizza', name: 'بيتزا ميكس جبن', sizes: PZ3(135, 170, 210), price: 135 },
  { id: 'pz-fahita', cat: 'pizza', name: 'بيتزا فاهيتا', sizes: PZ3(140, 180, 220), price: 140 },
  { id: 'pz-chicken-ranch', cat: 'pizza', name: 'بيتزا تشيكن رانش', sizes: PZ3(150, 185, 230), price: 150 },
  { id: 'pz-chicken-bbq', cat: 'pizza', name: 'بيتزا تشيكن باربيكيو', sizes: PZ3(150, 185, 230), price: 150 },
  { id: 'pz-salami', cat: 'pizza', name: 'بيتزا سلامي', sizes: P2(160, 195), price: 160, badge: 'راجع المقاس' },
  { id: 'pz-tuna', cat: 'pizza', name: 'بيتزا تونة', sizes: P2(180, 200), price: 180, badge: 'راجع المقاس' },
  { id: 'pz-gambari', cat: 'pizza', name: 'بيتزا جمبري', price: 250, badge: 'راجع السعر' },
  { id: 'pz-four-season', cat: 'pizza', name: 'بيتزا فور سيزون', sizes: P2(195, 220), price: 195, badge: 'راجع المقاس' },
  { id: 'pz-broli', cat: 'pizza', name: 'بيتزا برولي', sizes: P2(180, 210), price: 180, badge: 'راجع المقاس' },

  // ── الميل بوكس (سلم كميات، مش مقاسات) ──
  { id: 'mb-1', cat: 'mealbox', name: 'ميل بوكس (1 قطعة)', price: 65 },
  { id: 'mb-2', cat: 'mealbox', name: 'ميل بوكس (2 قطعة)', price: 110 },
  { id: 'mb-3', cat: 'mealbox', name: 'ميل بوكس (3 قطعة)', price: 160 },
  { id: 'mb-4', cat: 'mealbox', name: 'ميل بوكس (4 قطعة)', price: 205 },
  { id: 'mb-5', cat: 'mealbox', name: 'ميل بوكس (5 قطعة)', price: 250 },
  { id: 'mb-6', cat: 'mealbox', name: 'ميل بوكس (6 قطعة)', price: 300 },
  { id: 'mb-9', cat: 'mealbox', name: 'ميل بوكس فاميلي (9 قطعة)', price: 450 },
  { id: 'mb-12', cat: 'mealbox', name: 'ميل بوكس سوبر فاميلي (12 قطعة)', price: 570 },

  // ── وجبة زنجر (سلم كميات) ──
  { id: 'zg-2', cat: 'zinger', name: 'وجبة زنجر (2 قطعة)', price: 75 },
  { id: 'zg-3', cat: 'zinger', name: 'وجبة زنجر (3 قطعة)', price: 110 },
  { id: 'zg-4', cat: 'zinger', name: 'وجبة زنجر (4 قطعة)', price: 145 },
  { id: 'zg-5', cat: 'zinger', name: 'وجبة زنجر (5 قطعة)', price: 205 },
  { id: 'zg-6', cat: 'zinger', name: 'وجبة زنجر (6 قطعة)', price: 250 },
  { id: 'zg-7', cat: 'zinger', name: 'وجبة زنجر (7 قطعة)', price: 300 },
  { id: 'zg-14', cat: 'zinger', name: 'وجبة زنجر (14 قطعة)', price: 610 },

  // ── الشاورما ──
  { id: 'sh-suri', cat: 'shawarma', name: 'ساندوتش شاورما سوري', price: 65 },
  { id: 'sh-fransawi', cat: 'shawarma', name: 'ساندوتش شاورما فرنساوي', price: 80 },
  { id: 'sh-kibda', cat: 'shawarma', name: 'ساندوتش شاورما كبدة', price: 65 },
  { id: 'sh-batatis', cat: 'shawarma', name: 'ساندوتش بطاطس', price: 30 },
  { id: 'sh-batatis-mozz', cat: 'shawarma', name: 'ساندوتش بطاطس موتزاريلا', price: 40 },
  { id: 'sh-fatta', cat: 'shawarma', name: 'فتة شاورما دجاج', sizes: P2(110, 135), price: 110 },
  { id: 'wg-shawarma-arabi', cat: 'shawarma', name: 'وجبة شاورما عربي', sizes: P2(100, 165), price: 100 },
  { id: 'wg-shawarma-extra', cat: 'shawarma', name: 'وجبة شاورما عربي اكسترا', price: 240 },
  { id: 'wg-shawarma-family', cat: 'shawarma', name: 'وجبة شاورما عربي عائلي', price: 375 },
  { id: 'sh-kilo', cat: 'shawarma', name: 'شاورما بالكيلو (عيش - تومية - مخلل)', sizes: SZ([['ربع كيلو', 170], ['نصف كيلو', 345]]), price: 170 },

  // ── الكريب (عمودين) ──
  { id: 'cr-banya', cat: 'crepe', name: 'كريب فراخ بانية', sizes: P2(60, 80), price: 60 },
  { id: 'cr-kofta', cat: 'crepe', name: 'كريب كفتة', sizes: P2(60, 80), price: 60 },
  { id: 'cr-sogok', cat: 'crepe', name: 'كريب سجق', sizes: P2(60, 80), price: 60 },
  { id: 'cr-burger-firakh', cat: 'crepe', name: 'كريب برجر فراخ', sizes: P2(60, 80), price: 60 },
  { id: 'cr-burger-lahma', cat: 'crepe', name: 'كريب برجر لحمة', sizes: P2(60, 80), price: 60 },
  { id: 'cr-kibda', cat: 'crepe', name: 'كريب كبدة', sizes: P2(60, 80), price: 60 },
  { id: 'cr-sosis', cat: 'crepe', name: 'كريب سوسيس', sizes: P2(60, 80), price: 60 },
  { id: 'cr-mushroom-batatis', cat: 'crepe', name: 'كريب مشروم بطاطس', sizes: P2(60, 80), price: 60 },
  { id: 'cr-mix-gibn', cat: 'crepe', name: 'كريب ميكس جبن', sizes: P2(60, 90), price: 60 },
  { id: 'cr-batatis', cat: 'crepe', name: 'كريب بطاطس', sizes: P2(65, 90), price: 65 },
  { id: 'cr-mushroom', cat: 'crepe', name: 'كريب مشروم', sizes: P2(65, 90), price: 65 },
  { id: 'cr-gambari', cat: 'crepe', name: 'كريب جمبري', sizes: P2(110, 115), price: 110 },
  { id: 'cr-chicken-taxes', cat: 'crepe', name: 'كريب تشيكن تاكسس', sizes: P2(110, 115), price: 110 },
  { id: 'cr-chicken-ranch', cat: 'crepe', name: 'كريب تشيكن رانش', sizes: P2(110, 115), price: 110 },
  { id: 'cr-chicken-bbq', cat: 'crepe', name: 'كريب تشيكن باربيكيو', sizes: P2(110, 115), price: 110 },
  { id: 'cr-tuna', cat: 'crepe', name: 'كريب تونة', sizes: P2(60, 80), price: 60 },
  { id: 'cr-fahita', cat: 'crepe', name: 'كريب فاهيتا فراخ', sizes: P2(95, 115), price: 95 },
  { id: 'cr-strips', cat: 'crepe', name: 'كريب استربس', sizes: P2(85, 105), price: 85 },
  { id: 'cr-mix-firakh', cat: 'crepe', name: 'كريب ميكس فراخ', sizes: P2(85, 105), price: 85 },
  { id: 'cr-shawarma', cat: 'crepe', name: 'كريب شاورما فراخ', sizes: P2(85, 105), price: 85 },
  { id: 'cr-shish', cat: 'crepe', name: 'كريب شيش طاووق', sizes: P2(85, 105), price: 85 },
  { id: 'cr-mix-lohom', cat: 'crepe', name: 'كريب ميكس لحوم', sizes: P2(85, 105), price: 85 },
  { id: 'cr-mushroom-2', cat: 'crepe', name: 'كريب مشروم (تاني)', sizes: P2(65, 85), price: 65, badge: 'راجع الاسم' },
  { id: 'cr-nutella', cat: 'crepe', name: 'كريب نوتيلا', sizes: P2(65, 70), price: 65 },
  { id: 'cr-nutella-mix', cat: 'crepe', name: 'كريب نوتيلا ميكس', sizes: P2(70, 90), price: 70 },
  { id: 'cr-nutella-moz', cat: 'crepe', name: 'كريب نوتيلا بالموز', sizes: P2(70, 90), price: 70 },
  { id: 'cr-roll-strips', cat: 'crepe', name: 'كريب رول استربس', sizes: P2(120, 130), price: 120 },
  { id: 'cr-roll-shawarma', cat: 'crepe', name: 'كريب رول شاورما', sizes: P2(120, 130), price: 120 },
  { id: 'cr-mix-zinger-shawarma', cat: 'crepe', name: 'كريب ميكس زنجر شاورما', sizes: P2(95, 120), price: 95 },
  { id: 'cr-kono', cat: 'crepe', name: 'كريب كونو', sizes: P2(110, 120), price: 110 },
  { id: 'cr-burger-taxes', cat: 'crepe', name: 'كريب برجر تاكسس', sizes: P2(60, 80), price: 60 },

  // ── حواوشي إيطالي ──
  { id: 'hw-mix-firakh', cat: 'hawawshi', name: 'حواوشي ايطالي ميكس فراخ', sizes: P2(130, 180), price: 130 },
  { id: 'hw-mix-lohom', cat: 'hawawshi', name: 'حواوشي ايطالي ميكس لحوم', sizes: P2(130, 180), price: 130 },
  { id: 'hw-mix-gibn', cat: 'hawawshi', name: 'حواوشي ايطالي ميكس جبن', sizes: P2(130, 180), price: 130 },
  { id: 'hw-shawarma', cat: 'hawawshi', name: 'حواوشي ايطالي شاورما فراخ', sizes: P2(130, 180), price: 130 },
  { id: 'hw-strips', cat: 'hawawshi', name: 'حواوشي ايطالي استربس', sizes: P2(130, 180), price: 130 },
  { id: 'hw-mfrum', cat: 'hawawshi', name: 'حواوشي ايطالي مفروم', sizes: P2(130, 180), price: 130 },
  { id: 'hw-shish', cat: 'hawawshi', name: 'حواوشي ايطالي شيش', sizes: P2(130, 180), price: 130 },

  // ── الوافل ──
  { id: 'wf-nutella', cat: 'waffle', name: 'وافل نوتيلا', price: 35 },
  { id: 'wf-wabet', cat: 'waffle', name: 'وافل وابت', price: 35 },
  { id: 'wf-nutella-moz', cat: 'waffle', name: 'وافل نوتيلا موز', price: 45 },
  { id: 'wf-nutella-tofa7', cat: 'waffle', name: 'وافل نوتيلا تفاح', price: 45 },
  { id: 'wf-nutella-orio', cat: 'waffle', name: 'وافل نوتيلا اوريو', price: 50 },
  { id: 'wf-lotus', cat: 'waffle', name: 'وافل لوتس', price: 50 },
  { id: 'wf-mango', cat: 'waffle', name: 'وافل صوص مانجو', price: 50 },
  { id: 'wf-hohos', cat: 'waffle', name: 'وافل هوهوز', price: 50 },
  { id: 'wf-mix-sauces', cat: 'waffle', name: 'وافل ميكس صوصات', price: 60 },
  { id: 'wf-mix-fawakih', cat: 'waffle', name: 'وافل ميكس فواكه', price: 70 },
  { id: 'wf-caramel', cat: 'waffle', name: 'وافل كراميل', price: 50 },
  { id: 'wf-farawla', cat: 'waffle', name: 'وافل فراولة', price: 35 },
  { id: 'wf-fashta-mango', cat: 'waffle', name: 'وافل فشطة مانجو', price: 50 },
  { id: 'wf-nutella-wabet', cat: 'waffle', name: 'وافل نوتيلا + وابت', price: 45 },
  { id: 'wf-fashta-farawla', cat: 'waffle', name: 'وافل فشطة فراولة', price: 50 },
  { id: 'wf-elshary', cat: 'waffle', name: 'وافل الشريعي', price: 50, signature: true },
  { id: 'wf-haram-elshary', cat: 'waffle', name: 'وافل هرم الشريعي', price: 50 },
  { id: 'wf-pistachio', cat: 'waffle', name: 'وافل بيستاشيو', price: 90 },
  { id: 'wf-kobla', cat: 'waffle', name: 'وافل القبلة', price: 80 },
  { id: 'wf-torta', cat: 'waffle', name: 'وافل تورتة', price: 180 },

  // ── المشروبات ──
  { id: 'dr-water-s', cat: 'drinks', name: 'مياه معدنية صغير', price: 10 },
  { id: 'dr-water-l', cat: 'drinks', name: 'مياه معدنية كبير', price: 25 },
  { id: 'dr-pepsi-can', cat: 'drinks', name: 'كانز بيبسي', price: 25 },
  { id: 'dr-pepsi-liter', cat: 'drinks', name: 'لتر بيبسي', price: 50 },

  // ── البان كيك ──
  { id: 'pc-15', cat: 'pancake', name: 'بان كيك (15 قطعة)', price: 50 },
  { id: 'pc-25', cat: 'pancake', name: 'بان كيك (25 قطعة)', price: 70 },
]

export const signature = items.filter((i) => i.signature)

export const heroSlides = [
  {
    id: 's1',
    kicker: 'مطعم الشريعي',
    title: 'راعي اللمة الخلوة',
    body: 'فطائر وبيتزا وشاورما وكريب وحواوشي، من قلب مركز الفشن.',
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

// مفيش صور أكل على الموقع لحد ما تتوفر صور حقيقية للأصناف
export const gallery = []

export const ticker = ['مركز الفشن', 'اطلب على 01119346488', 'فطائر وبيتزا', 'كريب وحواوشي', 'وجبات الشريعي']

export const steps = [
  { n: '٠١', title: 'منيو كامل', desc: 'كل الأصناف اللي على منيو المطعم، بالسعر المكتوب عليه.' },
  { n: '٠٢', title: 'تختار وتطلب', desc: 'حط اللي عايزه في السلة وكمّل بيانات التوصيل.' },
  { n: '٠٣', title: 'توصيل أو استلام', desc: 'اطلب دليفري على مركز الفشن، أو استلم من الفرع.' },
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
