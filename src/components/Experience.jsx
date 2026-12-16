import { education, workExperience } from '../data'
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

        <div className="mx-auto mt-12 max-w-6xl">
          <div className="glass-panel overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900">
            <div className="grid lg:grid-cols-2">
              <section className="p-6 sm:p-8 lg:border-r lg:border-slate-200/70 dark:lg:border-white/10">
                <header className="flex items-center justify-between gap-4 border-b border-slate-200/70 pb-5 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {t.experience.educationLabel}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {t.experience.learningTitle}
                    </p>
                  </div>
                  <Icon name="graduation" className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-300" />
                </header>

                <ol className="mt-7 space-y-8 border-l border-indigo-300/60 pl-6 dark:border-indigo-300/30">
                  {studies.map((item, index) => (
                    <li key={item.year} className="relative">
                      <span className="absolute -left-[1.94rem] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-500 bg-white shadow-[0_0_0_4px_rgb(99_102_241_/_0.10)] dark:border-indigo-300 dark:bg-slate-900">
                        <span className="h-1 w-1 rounded-full bg-indigo-500 dark:bg-indigo-300" />
                      </span>
                      <Reveal delay={index * 70}>
                        <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">
                          {item.year}
                        </p>
                        <h4 className="mt-1 font-semibold text-slate-900 dark:text-white">
                          {item.degree}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.school}
                        </p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="p-6 sm:p-8">
                <header className="flex items-center justify-between gap-4 border-b border-slate-200/70 pb-5 dark:border-white/10">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {t.experience.workLabel}
                  </h3>
                  <Icon name="briefcase" className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-300" />
                </header>

                <ol className="mt-7 space-y-8 border-l border-indigo-300/60 pl-6 dark:border-indigo-300/30">
                  {workExperience.map((item, index) => (
                    <li key={item.company} className="relative">
                      <span className="absolute -left-[1.94rem] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-500 bg-white shadow-[0_0_0_4px_rgb(99_102_241_/_0.10)] dark:border-indigo-300 dark:bg-slate-900">
                        <span className="h-1 w-1 rounded-full bg-indigo-500 dark:bg-indigo-300" />
                      </span>
                      <Reveal delay={index * 70}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h4 className="font-semibold text-slate-900 dark:text-white">
                              {item.company}
                            </h4>
                            <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                              {item.position}
                            </p>
                          </div>
                          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-700 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-3 text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">
                          {item.duration}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.location}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {item.technologies.map((technology) => (
                            <li
                              key={technology}
                              className="rounded-full border border-indigo-300/50 bg-indigo-500/5 px-3 py-1.5 text-xs font-semibold text-indigo-800 dark:border-indigo-300/20 dark:text-indigo-200"
                            >
                              {technology}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>

          <Reveal className="mt-6">
            <article className="glass-panel rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-8">
              <section>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {t.experience.aboutInternshipTitle}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  {t.experience.internshipOverview}
                </p>
              </section>

              <section className="mt-7 border-t border-slate-200/70 pt-6 dark:border-white/10">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {t.experience.timelineTitle}
                </h3>
                <ol className="relative ml-2 mt-6 border-l border-indigo-300/60 pl-6 dark:border-indigo-300/30">
                  {t.experience.timeline.map((milestone, index) => (
                    <li key={milestone.period} className="relative pb-7 last:pb-0">
                      <span className="absolute -left-[1.94rem] top-1 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white shadow-[0_0_0_4px_rgb(99_102_241_/_0.10)] dark:border-indigo-300 dark:bg-slate-900" />
                      <Reveal delay={index * 70}>
                        <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">
                          {milestone.period}
                        </p>
                        <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                          {milestone.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                          {milestone.description}
                        </p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </section>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
