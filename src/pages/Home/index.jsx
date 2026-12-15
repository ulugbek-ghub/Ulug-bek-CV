import { Link } from 'react-router-dom'
import ScrollReveal from '../../components/ScrollReveal'
import BrushedMetalText from '../../components/BrushedMetalText'
import pfp from '../../assets/ulugbek-pfp.jpg'
import { site } from '../../data/site'

function Home() {
  return (
    <section className="relative mx-auto flex min-h-dvh max-w-[1200px] flex-col justify-center px-6 pb-16 pt-[100px] sm:px-8 md:px-16">
      <div className="flex w-full flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <ScrollReveal>
            <p className="mb-8 font-[family-name:var(--font-body)] text-[12px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
              {site.role}
            </p>
          </ScrollReveal>

          <ScrollReveal stagger={1}>
            <BrushedMetalText
              text={site.name}
              delay={60}
              className="mb-10 text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.045em]"
            />
          </ScrollReveal>

          <ScrollReveal stagger={2}>
            <p className="mb-12 max-w-[400px] font-[family-name:var(--font-body)] text-[14px] leading-[1.7] text-[var(--text-secondary)]">
              Full stack developer from Urgench, Uzbekistan, building responsive,
              user-focused web applications with clean architecture.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger={3}>
            <div className="mb-12 flex items-center gap-5">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press text-[var(--text-secondary)] transition-[transform,color] duration-[200ms] ease-[var(--ease-out)] hover:scale-110 hover:text-[var(--text)]"
                aria-label="GitHub"
              >
                <svg className="h-5 w-5" aria-hidden="true">
                  <use href="/icons.svg#github-icon" />
                </svg>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press text-[var(--text-secondary)] transition-[transform,color] duration-[200ms] ease-[var(--ease-out)] hover:scale-110 hover:text-[var(--text)]"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" aria-hidden="true">
                  <use href="/icons.svg#instagram-icon" />
                </svg>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger={4}>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex h-[54px] cursor-pointer items-center justify-center border border-[var(--text)] bg-transparent px-10 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--text)] no-underline transition-[transform,background-color,color,border-color] duration-[220ms] ease-[var(--ease-out)] will-change-transform hover:scale-[1.02] hover:bg-[var(--text)] hover:text-[var(--bg)] active:scale-[0.98]"
              >
                Contact
              </Link>
              <Link
                to="/projects"
                className="inline-flex h-[54px] cursor-pointer items-center justify-center border border-[var(--border)] bg-transparent px-10 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--text-secondary)] no-underline transition-[transform,background-color,color,border-color] duration-[220ms] ease-[var(--ease-out)] will-change-transform hover:scale-[1.02] hover:border-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] active:scale-[0.98]"
              >
                Projects
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="relative flex-shrink-0 self-center">
          <ScrollReveal stagger={2}>
            <div className="portrait-card relative h-[200px] w-[200px] sm:h-[260px] sm:w-[260px] md:h-[320px] md:w-[320px]">
              <div className="portrait-frame h-full w-full">
                <img
                  src={pfp}
                  alt="Ulug'bek Safarboyev"
                  width="640"
                  height="640"
                  fetchPriority="high"
                  className="portrait-image h-full w-full rounded-[11px] object-cover"
                />
                <span aria-hidden="true" className="portrait-rim" />
                <span aria-hidden="true" className="portrait-sheen" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="absolute bottom-12 right-6 hidden text-right font-[family-name:var(--font-body)] text-[11px] uppercase leading-loose tracking-[0.15em] text-[var(--text-dim)] sm:block sm:right-8 md:right-16">
        <span className="block">Based in</span>
        <span className="block text-[var(--text-secondary)]">{site.location}</span>
      </div>
    </section>
  )
}

export default Home
