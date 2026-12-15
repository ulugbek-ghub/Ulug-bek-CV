export function getStoredTheme() {
  try {
    const stored = localStorage.getItem('theme')
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

export function getInitialTheme() {
  const stored = getStoredTheme()
  if (stored) return stored

  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }

  return 'dark'
}

export function storeTheme(theme) {
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be unavailable in privacy-restricted contexts.
  }
}

export function applyThemeToDocument(theme) {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.style.colorScheme = theme

  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) {
    themeColor.setAttribute('content', theme === 'light' ? '#f0eeea' : '#0b0b0b')
  }
}
