import { NavLink, useLocation } from 'react-router-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  applyThemeToDocument,
  getInitialTheme,
  getStoredTheme,
  storeTheme,
} from '../lib/theme'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'About' },
]

function ThemeToggle({ dark, onToggle, menuFocusable = false }) {
  const focusProps = menuFocusable ? { 'data-menu-focusable': '' } : {}

  return (
    <button
      type="button"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={onToggle}
      {...focusProps}
      className="btn-press cursor-pointer border-none bg-transparent p-2 font-[family-name:var(--font-body)] text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-dim)] transition-colors duration-[220ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
    >
      <span className="inline-flex items-center gap-3">
        <span
          className={`transition-opacity duration-[220ms] ease-[var(--ease-out)] ${
            dark ? 'opacity-100' : 'opacity-40'
          }`}
        >
          Dark
        </span>
        <span className="relative h-px w-[28px] bg-[var(--text-dim)]">
          <span
            className={`absolute top-1/2 h-[5px] w-[5px] -translate-y-1/2 rounded-full bg-[var(--text)] transition-all duration-[250ms] ease-[var(--ease-out)] ${
              dark ? 'left-0' : 'left-[23px]'
            }`}
          />
        </span>
        <span
          className={`transition-opacity duration-[220ms] ease-[var(--ease-out)] ${
            dark ? 'opacity-40' : 'opacity-100'
          }`}
        >
          Light
        </span>
      </span>
    </button>
  )
}

function Navbar() {
  const location = useLocation()
  const [dark, setDark] = useState(() => getInitialTheme() === 'dark')
  const [menuState, setMenuState] = useState({
    open: false,
    path: location.pathname,
  })

  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  const menuOpen = menuState.open && menuState.path === location.pathname

  const closeMenu = useCallback(() => {
    setMenuState((previous) => ({ ...previous, open: false }))
  }, [])

  const toggleMenu = useCallback(() => {
    setMenuState((previous) => {
      const isOpen = previous.open && previous.path === location.pathname
      return isOpen
        ? { open: false, path: location.pathname }
        : { open: true, path: location.pathname }
    })
  }, [location.pathname])

  const toggleTheme = useCallback(() => {
    setDark((previous) => {
      const next = !previous
      storeTheme(next ? 'dark' : 'light')
      return next
    })
  }, [])

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    applyThemeToDocument(theme)
  }, [dark])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      if (!getStoredTheme()) setDark(event.matches)
    }

    if (mq.addEventListener) mq.addEventListener('change', onChange)
    else mq.addListener(onChange)

    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange)
      else mq.removeListener(onChange)
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setMenuState((previous) => ({ ...previous, open: false }))
      }
    }

    if (mq.addEventListener) mq.addEventListener('change', closeOnDesktop)
    else mq.addListener(closeOnDesktop)

    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', closeOnDesktop)
      else mq.removeListener(closeOnDesktop)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return undefined

    if (menuOpen) {
      main.setAttribute('inert', '')
      main.setAttribute('aria-hidden', 'true')
    } else {
      main.removeAttribute('inert')
      main.removeAttribute('aria-hidden')
    }

    return () => {
      main.removeAttribute('inert')
      main.removeAttribute('aria-hidden')
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined

    // Wait for the menu's visibility transition to start before moving focus,
    // otherwise the first link is still hidden and cannot receive focus.
    const focusTimer = window.setTimeout(() => {
      const menu = menuRef.current
      const firstItem = menu?.querySelector('[data-menu-focusable]')
      if (menu && firstItem && !menu.contains(document.activeElement)) {
        firstItem.focus()
      }
    }, 60)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        toggleRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = [...document.querySelectorAll('[data-menu-focusable]')].filter(
        (element) => element.offsetParent !== null
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !focusable.includes(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !focusable.includes(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, closeMenu])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-[12px] font-medium uppercase tracking-[0.18em] no-underline transition-[color,opacity] duration-[180ms] ease-[var(--ease-out)] ${
      isActive
        ? 'text-[var(--text)]'
        : 'text-[var(--text-secondary)] opacity-80 hover:text-[var(--text)] hover:opacity-100'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `relative py-3 text-[15px] font-medium uppercase tracking-[0.18em] no-underline transition-[color,opacity] duration-[180ms] ease-[var(--ease-out)] ${
      isActive
        ? 'text-[var(--text)]'
        : 'text-[var(--text-secondary)] opacity-80 hover:text-[var(--text)] hover:opacity-100'
    }`

  return (
    <div className="relative">
      <nav className="fixed left-0 top-0 z-50 h-[72px] w-full border-b border-[var(--border)] bg-[var(--bg)]/70 backdrop-blur-[20px] backdrop-saturate-[1.4]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--text)]"
        >
          Skip to content
        </a>

        <div className="relative mx-auto flex h-full max-w-[1200px] items-center justify-center px-6 sm:px-8 md:px-16">
          <button
            ref={toggleRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            data-menu-focusable=""
            className="btn-press absolute left-6 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border-none bg-transparent p-2 text-2xl text-[var(--text)] md:hidden sm:left-8"
            onClick={toggleMenu}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-[300ms] ease-[var(--ease-out)] ${
                  menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 bg-current transition-opacity duration-[200ms] ease-[var(--ease-out)] ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-[300ms] ease-[var(--ease-out)] ${
                  menuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>

          <div className="hidden items-center justify-center gap-8 md:flex md:gap-12">
            {links.map(({ to, label, end }) => (
              <NavLink key={to} to={to} className={linkClass} end={end}>
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--text)]/40"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        style={{ willChange: 'transform' }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        className={`fixed left-0 top-[72px] z-40 flex h-[calc(100dvh-72px)] w-full flex-col items-center justify-center gap-8 overflow-y-auto bg-[var(--bg)] transition-[opacity,visibility] duration-[250ms] ease-[var(--ease-out)] md:hidden ${
          menuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            className={mobileLinkClass}
            end={end}
            data-menu-focusable=""
            onClick={closeMenu}
          >
            {({ isActive }) => (
              <>
                {label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator-mobile"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--text)]/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    style={{ willChange: 'transform' }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
        <ThemeToggle dark={dark} onToggle={toggleTheme} menuFocusable />
      </div>
    </div>
  )
}

export default Navbar
