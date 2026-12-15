import Typewriter from '../../components/Typewriter'
import ScrollReveal from '../../components/ScrollReveal'
import movieApp from '../../assets/movie-app.jpg'
import todoList from '../../assets/todo-list.png'
import usdUzs from '../../assets/usd-uzs.png'
import colorPalette from '../../assets/color-pallete.png'

const projects = [
  {
    title: 'NepuTV',
    desc: 'Android TV WebView wrapper for nepu.to with full D-pad navigation, hardware-accelerated 4K playback, and automatic TV keyboard support.',
    url: 'https://github.com/ulugbek-ghub/NepuTV',
    img: movieApp,
    width: 1101,
    height: 619,
  },
  {
    title: 'To-Do-List-React',
    desc: 'A clean and functional to-do list app built with React — add, complete, and manage your daily tasks.',
    url: 'https://github.com/ulugbek-ghub/To-Do-List-React',
    img: todoList,
    width: 968,
    height: 760,
  },
  {
    title: 'USD-to-UZS-React',
    desc: "Simple USD to Uzbek so'm currency converter.",
    url: 'https://github.com/ulugbek-ghub/USD-to-UZS-React',
    websiteUrl: 'https://usd-to-uzs-react.vercel.app',
    img: usdUzs,
    width: 598,
    height: 404,
  },
  {
    title: 'Color Palette React',
    desc: 'Interactive color palette generator — pick, preview, and explore color combinations.',
    url: 'https://github.com/ulugbek-ghub/Color-Pallete-React',
    img: colorPalette,
    width: 752,
    height: 788,
  },
]

function Projects() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-[100px] pt-[100px] sm:px-8 md:px-16 md:pb-[160px]">
      <ScrollReveal>
        <p className="mb-6 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
          Projects
        </p>
      </ScrollReveal>
      <ScrollReveal stagger={1}>
        <h1 className="mb-12 font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[var(--text)]">
          <Typewriter text="Selected work" delay={55} />
        </h1>
      </ScrollReveal>
      <div className="grid grid-cols-1 gap-px bg-[var(--border)] md:auto-rows-fr md:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} stagger={Math.min(index + 1, 4)}>
            <article className="card-shadow card-lift group relative flex h-full flex-col bg-[var(--surface)] p-6 sm:p-8">
              <a
                href={project.websiteUrl || project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — opens in a new tab`}
                className="mb-6 block no-underline"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg)]">
                  <img
                    src={project.img}
                    alt={`${project.title} preview`}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-70 transition-[transform,opacity] duration-[450ms] ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
              </a>
              <h3 className="mb-3 font-[family-name:var(--font-body)] text-[13px] font-medium uppercase tracking-[0.15em] text-[var(--text)]">
                {project.title}
              </h3>
              <p className="mb-5 font-[family-name:var(--font-body)] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                {project.desc}
              </p>
              <div className="mt-auto flex gap-3">
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live website — opens in a new tab`}
                    className="btn-press inline-flex items-center rounded bg-[var(--text)] px-4 py-2 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--bg)] no-underline transition-[transform,opacity] duration-[200ms] ease-[var(--ease-out)] hover:opacity-80"
                  >
                    Website
                  </a>
                )}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code — opens in a new tab`}
                  className="btn-press inline-flex items-center rounded border border-[var(--border)] px-4 py-2 font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--text)] no-underline transition-[transform,background-color,color,border-color] duration-[200ms] ease-[var(--ease-out)] hover:bg-[var(--text)] hover:text-[var(--bg)]"
                >
                  Repo
                </a>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

export default Projects
