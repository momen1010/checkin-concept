import Button from '@/design/components/Button.jsx'

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <span aria-hidden>
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-ink-mute"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M7 12a5 5 0 0 1 10 0"/><path d="M12 7V5"/><path d="M10 4h4"/></svg>
      </span>
      <h1 className="text-d3 font-extrabold">الصفحة مش موجودة</h1>
      <p className="max-w-sm text-b1 text-ink-soft">اللينك اللي جيت منه وصل لحتة فاضية. ارجع للمنيو وكمّل قرمشة.</p>
      <Button to="/">ارجع للرئيسية</Button>
    </div>
  )
}
