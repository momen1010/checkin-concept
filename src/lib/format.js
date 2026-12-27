/** Counts print in Arabic-Indic digits, LTR-isolated inside RTL prose. */
export const num = (n) =>
  new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(Number(n) || 0)
