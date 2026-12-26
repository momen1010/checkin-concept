import { useEffect, useState } from 'react'

const HIDE_KEY = 'checkin-install-hidden'

/** InstallPrompt — small "ثبّت التطبيق" card, only when the browser offers install. */
export default function InstallPrompt() {
  const [evt, setEvt] = useState(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    try { if (localStorage.getItem(HIDE_KEY) === '1') setHidden(true) } catch { /* ignore */ }
    const onPrompt = (e) => { e.preventDefault(); setEvt(e) }
    const onInstalled = () => { setEvt(null); setHidden(true) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!evt || hidden) return null

  const install = async () => {
    try {
      await evt.prompt()
      await evt.userChoice
      setEvt(null)
    } catch { /* user dismissed */ }
  }

  const dismiss = () => {
    setHidden(true)
    try { localStorage.setItem(HIDE_KEY, '1') } catch { /* ignore */ }
  }

  return (
    <div className="fixed start-3 bottom-4 z-40 w-[min(20rem,calc(100vw-1.5rem))] rounded-lg border border-line bg-paper p-3 shadow-lg">
      <div className="flex items-start gap-2">
        <img src="/images/icon-192.png" alt="" className="h-9 w-9 rounded-md" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-b2 font-bold">ثبّت الشريعي على موبايلك</p>
          <p className="mt-0.5 text-cap text-ink-mute">تطبيق بيفتح بنقرة، وأسرع من المتصفح.</p>
          <div className="mt-2 flex gap-2">
            <button onClick={install} className="rounded-pill bg-red-600 px-3 py-1 text-cap font-bold text-white">ثبّت</button>
            <button onClick={dismiss} className="rounded-pill border border-line px-3 py-1 text-cap font-bold text-ink-soft">مش دلوقتي</button>
          </div>
        </div>
      </div>
    </div>
  )
}
