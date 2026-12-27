import { Link } from 'react-router-dom'

/**
 * Button — the only clickable surface in the system.
 *
 * primary  : yellow fill, deep-red label. The most readable thing on a red page.
 * brand    : red fill for the few places that sit ON yellow.
 * soft     : recessed red well, for a secondary action inside a card.
 * ghost    : border only.
 * link     : inline text action.
 *
 * sizes: sm | md | lg   — every size is a 44px-plus target.
 */
const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-bold ' +
  'transition-all duration-2 ease-std select-none disabled:opacity-45 disabled:pointer-events-none ' +
  'focus-visible:outline-3 focus-visible:outline-accent'

const sizes = {
  sm: 'min-h-[40px] px-4 text-b2 rounded-pill',
  md: 'min-h-[48px] px-6 text-b1 rounded-pill',
  lg: 'min-h-[56px] px-8 text-h3 rounded-pill',
}

const variants = {
  primary: 'bg-accent text-on-accent shadow-accent-glow hover:bg-accent-hot hover:-translate-y-0.5 active:translate-y-0',
  brand: 'bg-brand text-ink shadow-2 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0',
  soft: 'bg-surface-soft text-ink border border-line hover:border-accent hover:text-accent',
  outline: 'border border-line text-ink hover:border-accent hover:text-accent',
  ghost: 'text-ink-dim hover:text-accent',
  link: 'text-accent underline decoration-2 underline-offset-4 hover:text-accent-hot',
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
