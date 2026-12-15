import { education, projects, workExperience } from '../data'
import { useLanguage } from '../hooks/useLanguage'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'

export default function Experience() {
  const { t, isKm } = useLanguage()

  const studies = education.map((item, index) => ({
    ...item,
    degree: isKm ? t.education.degrees[index] : item.degree,
    school: isKm ? t.education.schools[index] : item.school,
  }))

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={
            <>
              {t.experience.title.before}
              <span className="text-gradient">{t.experience.title.highlight}</span>
            </>
          }
          description={t.experience.description}
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
          {workExperience.map((item) => (
            <Reveal key={item.company} className="lg:col-span-2">
              <article className="glass-panel rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-8 lg:p-10">
                <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                      <Icon name="briefcase" className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                        {t.experience.workLabel}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {item.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.position}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold tracking-wider text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {item.status}
                  </span>
                </header>

                <dl className="mt-7 grid gap-5 border-t border-slate-100 pt-6 dark:border-white/10 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t.experience.durationLabel}
                    </dt>
                    <dd className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {item.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t.experience.locationLabel}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.location}
                    </dd>
                  </div>
                </dl>

                <section className="mt-8 border-t border-slate-100 pt-7 dark:border-white/10">
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.experience.aboutInternshipTitle}
                  </h4>
                  <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-8">
                    {t.experience.internshipOverview}
                  </p>
                </section>

                <section className="mt-9 border-t border-slate-100 pt-7 dark:border-white/10">
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.experience.timelineTitle}
                  </h4>
                  <ol className="relative ml-2 mt-6 border-l border-indigo-300/70 pl-6 dark:border-cyan-400/30">
                    {t.experience.timeline.map((milestone, index) => (
                      <li key={milestone.period} className="relative pb-8 last:pb-0">
                        <span className="absolute -left-[1.94rem] top-1 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white shadow-[0_0_0_4px_rgb(99_102_241_/_0.10)] dark:border-cyan-300 dark:bg-slate-900 dark:shadow-[0_0_0_4px_rgb(34_211_238_/_0.10)]" />
                        <Reveal delay={index * 70}>
                          <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-cyan-300">
                            {milestone.period}
                          </p>
                          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                            {milestone.title}
                          </p>
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-7">
                            {milestone.description}
                          </p>
                        </Reveal>
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="mt-8 border-t border-slate-100 pt-6 dark:border-white/10">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {t.experience.technologiesLabel}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs font-semibold text-cyan-800 dark:text-cyan-200"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </Reveal>
          ))}

          <Reveal>
            <article className="glass-panel h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <Icon name="graduation" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                    {t.experience.educationLabel}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.experience.learningTitle}
                  </h3>
                </div>
              </div>
              <ol className="mt-7 space-y-6 border-l border-slate-200 pl-5 dark:border-white/10">
                {studies.map((item) => (
                  <li key={item.year} className="relative">
                    <span className="absolute -left-[1.57rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-indigo-500 bg-white dark:bg-slate-900" />
                    <p className="font-display text-xs font-bold tracking-wide text-indigo-600 dark:text-indigo-300">
                      {item.year}
                    </p>
                    <h4 className="mt-1 font-semibold text-slate-900 dark:text-white">{item.degree}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.school}</p>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="glass-panel h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                  <Icon name="code" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                    {t.experience.projectLabel}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {t.experience.projectTitle}
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.experience.projectDescription}
              </p>
              <ul className="mt-6 space-y-3">
                {projects.map((project) => (
                  <li key={project.title} className="flex items-start gap-3 text-sm">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="min-w-0">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{project.title}</span>
                      <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                        {t.projects.types?.[project.type] ?? project.type} · {project.stack.join(' · ')}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#projects"
                className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 dark:text-indigo-300 dark:hover:text-cyan-300"
              >
                {t.experience.viewProjects}
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
