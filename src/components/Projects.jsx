import { useEffect, useRef, useState } from 'react'
import { projects } from '../data'
import { useLanguage } from '../hooks/useLanguage'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'

// ---------------------------------------------------------------------------
//  Project type badge
//  ------------------
//  Driven entirely by the `type` value on each project in src/data.js — set
//  `type: 'Personal Project' | 'School Project'` there and the badge updates
//  automatically. Unknown values fall back to a neutral style.
// ---------------------------------------------------------------------------
const PROJECT_TYPE_STYLES = {
  'Personal Project': {
    icon: 'user',
    className:
      'bg-sky-50 text-sky-700 ring-sky-600/10 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/25',
  },
  'School Project': {
    icon: 'graduation',
    className:
      'bg-violet-50 text-violet-700 ring-violet-600/10 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/25',
  },
}

const DEFAULT_PROJECT_TYPE_STYLE = {
  icon: 'clipboard',
  className:
    'bg-slate-100 text-slate-700 ring-slate-600/10 dark:bg-white/10 dark:text-slate-300 dark:ring-white/20',
}

export default function Projects() {
  const { t, isKm } = useLanguage()
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)

  const visibleProjects = projects.map((project, index) => ({
    ...project,
    title: isKm ? t.projects.titles[index] : project.title,
    description: isKm ? t.projects.descriptions[index] : project.description,
  }))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !selectedProject) return undefined

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [selectedProject])

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={
            <>
              {t.projects.title.before}
              <span className="text-gradient">{t.projects.title.highlight}</span>
            </>
          }
          description={t.projects.description}
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const typeStyle = PROJECT_TYPE_STYLES[project.type] ?? DEFAULT_PROJECT_TYPE_STYLE
            return (
            <Reveal key={project.title} delay={(index % 3) * 90}>
              <article className="case-study-card glass-panel group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900">
                {/* Image */}
                <div className="case-study-image relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={project.image}
                    alt={`${t.projects.screenshotOf} ${project.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {project.type && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
                      <Icon name={typeStyle.icon} className="h-3.5 w-3.5" />
                      {t.projects.types?.[project.type] ?? project.type}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-500 dark:text-white dark:group-hover:text-indigo-300">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-indigo-300"
                    >
                      {t.projects.details}
                      <Icon name="arrow-right" className="h-3.5 w-3.5" />
                    </button>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} ${t.projects.onGithub}`}
                        className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-white/10 dark:text-slate-300"
                      >
                        <Icon name="github" className="h-3.5 w-3.5" />
                        {t.projects.code}
                      </a>
                    )}
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.projects.liveDemoOf} ${project.title}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      <Icon name="external" className="h-3.5 w-3.5" />
                      {t.projects.liveDemo}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
            )
          })}
        </div>

        <Reveal delay={120} className="mt-12 text-center">
          <a
            href="https://github.com/vichekas"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/15 dark:text-slate-200 dark:hover:text-indigo-300"
          >
            <Icon name="github" className="h-4 w-4" />
            {t.projects.seeMore}
            <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-details-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto max-h-[90vh] w-[min(92vw,48rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/70 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
      >
        {selectedProject && (
          <>
            <div className="relative aspect-[16/8] overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img src={selectedProject.image} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label={t.projects.closeDetails}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur transition-colors hover:bg-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                {t.projects.overview}
              </p>
              <h2 id="project-details-title" className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {selectedProject.title}
              </h2>
              {selectedProject.type && (
                <span
                  className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${PROJECT_TYPE_STYLES[selectedProject.type]?.className ?? DEFAULT_PROJECT_TYPE_STYLE.className}`}
                >
                  <Icon
                    name={PROJECT_TYPE_STYLES[selectedProject.type]?.icon ?? DEFAULT_PROJECT_TYPE_STYLE.icon}
                    className="h-3.5 w-3.5"
                  />
                  {t.projects.types?.[selectedProject.type] ?? selectedProject.type}
                </span>
              )}
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{selectedProject.description}</p>
              <h3 className="mt-6 text-sm font-semibold text-slate-900 dark:text-white">{t.projects.technologies}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <li key={tech} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold dark:border-white/10"
                  >
                    <Icon name="github" className="h-4 w-4" />
                    {t.projects.code}
                  </a>
                )}
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  <Icon name="external" className="h-4 w-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
