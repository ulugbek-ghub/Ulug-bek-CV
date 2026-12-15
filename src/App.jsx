import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import { computeIsForward } from './lib/navigation'
import { SITE_URL, getPageMeta } from './lib/seo'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Projects = lazy(() => import('./pages/Projects'))
const ErrorPage = lazy(() => import('./pages/Error'))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-dvh items-center justify-center"
    >
      <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
        Loading…
      </span>
    </div>
  )
}

function App() {
  const location = useLocation()
  const [navigationState, setNavigationState] = useState({
    prevPathname: null,
    isForward: true,
  })

  if (location.pathname !== navigationState.prevPathname) {
    setNavigationState({
      prevPathname: location.pathname,
      isForward: computeIsForward(location.pathname, navigationState.prevPathname),
    })
  }

  const meta = getPageMeta(location.pathname)

  useEffect(() => {
    document.title = meta.title

    const setMeta = (selector, attribute, value) => {
      const element = document.querySelector(selector)
      if (element) element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    setMeta('meta[name="robots"]', 'content', meta.noIndex ? 'noindex,follow' : 'index,follow')

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', meta.noIndex ? `${SITE_URL}/` : `${SITE_URL}${location.pathname}`)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', meta.noIndex ? `${SITE_URL}/` : `${SITE_URL}${location.pathname}`)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, meta])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition isForward={navigationState.isForward}>
                  <Suspense fallback={<RouteFallback />}>
                    <Home />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition isForward={navigationState.isForward}>
                  <Suspense fallback={<RouteFallback />}>
                    <About />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/projects"
              element={
                <PageTransition isForward={navigationState.isForward}>
                  <Suspense fallback={<RouteFallback />}>
                    <Projects />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition isForward={navigationState.isForward}>
                  <Suspense fallback={<RouteFallback />}>
                    <Contact />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition isForward={navigationState.isForward}>
                  <Suspense fallback={<RouteFallback />}>
                    <ErrorPage />
                  </Suspense>
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}

export default App
