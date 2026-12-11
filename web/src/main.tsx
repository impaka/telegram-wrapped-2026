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
// stale-asset risk.
const isTelegram = Boolean((window as { Telegram?: { WebApp?: { initData?: string } } }).Telegram?.WebApp)
if (import.meta.env.PROD && 'serviceWorker' in navigator && !isTelegram) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline support is a progressive enhancement — ignore failures.
    })
  })
}
