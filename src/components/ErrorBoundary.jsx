import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled application error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[var(--bg)] px-8 text-center">
          <p className="mb-4 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
            Something went wrong
          </p>
          <h1 className="mb-8 font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[var(--text)]">
            Unexpected error
          </h1>
          <p className="mb-8 max-w-[360px] font-[family-name:var(--font-body)] text-[14px] leading-[1.7] text-[var(--text-secondary)]">
            The page hit an unexpected problem. Reload it, or return to the home page.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-press inline-flex h-[54px] cursor-pointer items-center justify-center border border-[var(--text)] bg-transparent px-10 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--text)] transition-all duration-[220ms] ease-[var(--ease-out)] hover:bg-[var(--text)] hover:text-[var(--bg)]"
            >
              Reload page
            </button>
            <a
              href="/"
              className="inline-flex h-[54px] items-center justify-center border border-[var(--border)] px-10 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--text)] no-underline transition-all duration-[220ms] ease-[var(--ease-out)] hover:border-[var(--text)]"
            >
              Go home
            </a>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
