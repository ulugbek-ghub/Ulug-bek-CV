import Typewriter from '../../components/Typewriter'
import SkillCard from '../../components/SkillCard'
import ScrollReveal from '../../components/ScrollReveal'
import { skills } from '../../data/site'

function About() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-[100px] pt-[100px] sm:px-8 md:px-16 md:pb-[160px]">
      <div className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-24">
        <div>
          <ScrollReveal>
            <p className="mb-6 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
              About
            </p>
          </ScrollReveal>
          <ScrollReveal stagger={1}>
            <h1 className="mb-8 font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[var(--text)]">
              <Typewriter text="Developer from Uzbekistan" delay={55} />
            </h1>
          </ScrollReveal>
        </div>
        <div className="space-y-6">
          <ScrollReveal stagger={2}>
            <p className="font-[family-name:var(--font-body)] text-[14px] leading-[1.7] text-[var(--text-secondary)]">
              I&apos;m a full stack developer located in Khorezm, Urgench. I build
              responsive, user-friendly web applications with clean architecture and
              a focus on user experience.
            </p>
          </ScrollReveal>
          <ScrollReveal stagger={3}>
            <p className="font-[family-name:var(--font-body)] text-[14px] leading-[1.7] text-[var(--text-secondary)]">
              Over the past few years, I&apos;ve worked with mentors at IT-Park Urgench
              to sharpen my skills across the full stack and ship practical projects.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="border-t border-[var(--border)] pt-12">
        <ScrollReveal>
          <h2 className="mb-8 font-[family-name:var(--font-body)] text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--text-dim)]">
            Skills
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill, index) => (
            <ScrollReveal key={skill.name} stagger={Math.min(index + 1, 8)}>
              <SkillCard
                name={skill.name}
                percentage={skill.percentage}
                slug={skill.slug}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
