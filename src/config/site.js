/**
 * Site config — single source of truth for what's real vs placeholder.
 * PLACEHOLDER values must be replaced with the restaurant's real data
 * before launch (see LAUNCH-CHECKLIST.md). Set demo=true to bring back
 * the "concept/illustrative" labels everywhere.
 */
export const site = {
  demo: false,
  name: 'مطعم الشريعي',
  nameEn: 'elshre3y',
  tagline: 'راعي اللمة الخلوة',
  url: 'https://checkin-concept.vercel.app', // PLACEHOLDER until custom domain
  currency: 'ج.م',
  // Real restaurant contacts (from the owner):
  phone: '01119346488',        // restaurant hotline — call button & branches
  whatsapp: '201119346488',     // WhatsApp orders go to the owner's number
  address: 'مركز الفشن',        // the only address the owner has given so far
  deliveryFee: 30,             // EGP, flat
  hours: 'مفتوحين ٢٤ ساعة',
}

/** Order statuses used by the admin dashboard. */
export const orderStatuses = [
  { id: 'new', name: 'جديد' },
  { id: 'preparing', name: 'بيتحضّر' },
  { id: 'on-way', name: 'في الطريق' },
  { id: 'done', name: 'اتسلّم' },
  { id: 'cancelled', name: 'ملغي' },
]
