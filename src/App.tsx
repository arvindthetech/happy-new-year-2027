import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { NightSkyCanvas } from './components/NightSkyCanvas'
import { LanguageProvider } from './hooks/useLanguage'
import { CreatePage } from './pages/CreatePage'
import { LandingPage } from './pages/LandingPage'
import { OpenPage } from './pages/OpenPage'
import { SharePage } from './pages/SharePage'
import { initAnalytics } from './utils/analytics'

// Lazy-load secondary routes so initial viral landing bundle stays razor-thin
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function PageFallback() {
  return (
    <div className="relative z-10 flex min-h-dvh items-center justify-center text-base font-semibold text-[#8E161A]">
      लोड हो रहा है…
    </div>
  )
}

export function App() {
  const [celebrationActive, setCelebrationActive] = useState(false)

  useEffect(() => {
    initAnalytics()
  }, [])

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <NightSkyCanvas fireworksBoost={celebrationActive} />
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route
                path="/open"
                element={<OpenPage onCelebrationChange={setCelebrationActive} />}
              />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/share" element={<SharePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LanguageProvider>
    </ErrorBoundary>
  )
}

export default App
