import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Register the offline shell only in production builds, and only outside
// Telegram: inside the Mini App webview the service worker adds nothing but
// stale-asset risk. Presence of window.Telegram is not enough — the webview
// script loads on the open web too; only a non-empty initData proves Telegram.
const isTelegram = Boolean(
  (window as { Telegram?: { WebApp?: { initData?: string } } }).Telegram?.WebApp?.initData,
)
if (import.meta.env.PROD && 'serviceWorker' in navigator && !isTelegram) {
  const register = () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline support is a progressive enhancement — ignore failures.
    })
  }
  if (document.readyState === 'complete') register()
  else window.addEventListener('load', register, { once: true })
}
