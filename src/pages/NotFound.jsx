import Button from '@/design/components/Button.jsx'

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <span className="text-6xl" aria-hidden>🍗</span>
      <h1 className="text-d3 font-extrabold">الصفحة مش موجودة</h1>
      <p className="max-w-sm text-b-1 text-ink-soft">اللينك اللي جيت منه وصل لحتة فاضية. ارجع للمنيو وكمّل قرمشة.</p>
      <Button to="/">ارجع للرئيسية</Button>
    </div>
  )
}
