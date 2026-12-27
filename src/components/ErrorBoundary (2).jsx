import { Component } from 'react'

/**
 * ErrorBoundary — a single broken section must never leave the customer
 * staring at a blank page. Catches a render error, keeps the rest of the
 * page usable, and offers a reload.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    // keep the detail in the console for whoever is debugging, never on screen
    console.error('render failed', error, info)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="shell py-16 text-center">
        <img src="/images/logo-mark.png" alt="مطعم الشريعي" width="88" height="88" className="mx-auto mb-4 block" />
        <h1 className="text-h2 font-extrabold text-ink">حصلت مشكلة في تحميل الصفحة</h1>
        <p className="mt-2 text-b1 text-ink-soft">جرّب تحديث الصفحة، ولو المشكلة كملت كلّمنا.</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-pill bg-accent px-5 py-2.5 font-bold text-on-accent transition-colors duration-2 hover:bg-accent-hot"
        >
          حدّث الصفحة
        </button>
      </div>
    )
  }
}
