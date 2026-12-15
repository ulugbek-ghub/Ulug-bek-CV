import Typewriter from '../../components/Typewriter'
import ScrollReveal from '../../components/ScrollReveal'
import { site } from '../../data/site'

function Contact() {
  return (
    <section className="mx-auto min-h-dvh max-w-[1200px] px-6 pb-[100px] pt-[100px] sm:px-8 md:px-16 md:pb-[160px]">
      <ScrollReveal>
        <p className="mb-6 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
          Contact
        </p>
      </ScrollReveal>
      <ScrollReveal stagger={1}>
        <h1 className="mb-16 font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[var(--text)]">
          <Typewriter text="Get in touch" delay={55} />
        </h1>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-24">
        <div className="min-w-0 space-y-8">
          <ScrollReveal stagger={2}>
            <div>
              <p className="mb-2 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="break-words font-[family-name:var(--font-body)] text-[14px] text-[var(--text-secondary)] no-underline transition-colors duration-[200ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
              >
                {site.email}
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal stagger={3}>
            <div>
              <p className="mb-2 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                Phone
              </p>
              <a
                href={`tel:${site.phone}`}
                className="font-[family-name:var(--font-body)] text-[14px] text-[var(--text-secondary)] no-underline transition-colors duration-[200ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
              >
                {site.phoneDisplay}
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal stagger={4}>
            <div>
              <p className="mb-2 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                Location
              </p>
              <p className="font-[family-name:var(--font-body)] text-[14px] text-[var(--text-secondary)]">
                {site.location}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="space-y-8">
          <ScrollReveal stagger={3}>
            <div>
              <p className="mb-2 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                GitHub
              </p>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-body)] text-[14px] text-[var(--text-secondary)] no-underline transition-colors duration-[200ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
              >
                @ulugbek-ghub
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal stagger={4}>
            <div>
              <p className="mb-2 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                Instagram
              </p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-body)] text-[14px] text-[var(--text-secondary)] no-underline transition-colors duration-[200ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
              >
                @ulugbekk.s
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <ScrollReveal>
        <div className="mt-24 border-t border-[var(--border)] pt-8">
          <p className="font-[family-name:var(--font-body)] text-[11px] text-[var(--text-dim)]">
            Available for freelance — let&apos;s work together.
          </p>
        </div>
      </ScrollReveal>
    </section>
  )
}

export default Contact
