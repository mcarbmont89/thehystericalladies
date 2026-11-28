'use client'
import { useEffect } from 'react'

/*
 * The site is written in English (the original's English copy). Visitors whose browser language is not English
 * get the page translated automatically to that language with the Google Translate
 * website widget (no language menu). The `googtrans` cookie tells the widget which
 * pair to apply; the widget's own banner and tooltips are hidden in globals.css.
 */
declare global {
  interface Window {
    google?: { translate?: { TranslateElement: new (opts: object, id: string) => unknown } }
    googleTranslateInit?: () => void
  }
}

export default function AutoTranslate() {
  useEffect(() => {
    const lang = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase()
    if (lang.startsWith('en')) return

    // Google uses zh-CN / zh-TW; everything else by base code.
    const target = lang.startsWith('zh') ? (lang.includes('tw') || lang.includes('hant') ? 'zh-TW' : 'zh-CN') : lang.split('-')[0]
    const value = `/en/${target}`
    document.cookie = `googtrans=${value}; path=/`
    document.cookie = `googtrans=${value}; path=/; domain=${location.hostname}`

    window.googleTranslateInit = () => {
      if (window.google?.translate) {
        new window.google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element')
      }
    }
    const s = document.createElement('script')
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateInit'
    s.async = true
    document.body.appendChild(s)
  }, [])

  return <div id="google_translate_element" aria-hidden="true" className="hidden" />
}
