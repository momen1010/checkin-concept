import { Link } from 'react-router-dom'

/**
 * Button — the only clickable surface in the system.
 * variants: primary | dark | yellow | outline | ghost
 * sizes: sm | md | lg
 */
const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-bold ' +
  'transition-all duration-2 ease-std select-none disabled:opacity-40 disabled:pointer-events-none'

const sizes = {
  sm: 'h-10 px-4 text-b-2 rounded-pill',
  md: 'h-12 px-6 text-b-1 rounded-pill',
  lg: 'h-14 px-8 text-h3 rounded-pill',
}

const variants = {
  primary: 'bg-red-600 text-white shadow-md hover:bg-red-500 hover:-translate-y-0.5 active:translate-y-0',
  dark: 'bg-ink text-cream hover:bg-red-700',
  yellow: 'bg-yellow-400 text-ink border-2 border-ink shadow-sticker hover:-translate-y-0.5 active:translate-y-0',
  outline: 'border-2 border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream',
  ghost: 'text-ink/80 hover:text-red-600',
}

export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  const Tag = as || 'button'
  return <Tag className={cls} {...rest}>{children}</Tag>
}
