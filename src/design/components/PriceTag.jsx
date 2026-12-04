export const egp = (n) =>
  new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(n)

/** PriceTag — prices are always tabular and LTR-locked inside RTL text. */
export default function PriceTag({ value, className = '', size = 'md' }) {
  const sizes = { sm: 'text-b-2', md: 'text-h3', lg: 'text-h1' }
  return (
    <span className={`num inline-flex items-baseline gap-1 font-display font-extrabold ${sizes[size]} ${className}`}>
      {egp(value)}
      <span className="text-cap font-semibold opacity-70">ج.م</span>
    </span>
  )
}
