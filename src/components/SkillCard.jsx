function SkillCard({ name, percentage, slug }) {
  return (
    <div className="card-lift group relative flex h-full flex-col items-center justify-center bg-[var(--surface)] p-6 transition-[transform,background-color] duration-[220ms] ease-[var(--ease-out)]">
      <div className="mb-4 flex h-12 w-12 items-center justify-center">
        <svg
          className="h-8 w-8 text-[var(--text)] opacity-60 transition-opacity duration-[220ms] ease-[var(--ease-out)] group-hover:opacity-100"
          aria-hidden="true"
        >
          <use href={`/icons.svg#${slug}-icon`} />
        </svg>
      </div>
      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--text-secondary)] transition-colors duration-[220ms] ease-[var(--ease-out)] group-hover:text-[var(--text)]">
        {name}
      </span>
      <div
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        aria-valuetext={`${percentage}%`}
        className="mt-3 h-px w-full max-w-[48px] bg-[var(--border)]"
      >
        <div
          className="h-full bg-[var(--text)] transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default SkillCard
