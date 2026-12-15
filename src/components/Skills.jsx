import { hardSkills, softSkills } from '../data'
import { useLanguage } from '../hooks/useLanguage'
import { Icon } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const SKILL_CATEGORIES = [
  { key: 'development', icon: 'code' },
  { key: 'database', icon: 'clipboard' },
  { key: 'tools', icon: 'briefcase' },
  { key: 'cms', icon: 'file' },
  { key: 'design', icon: 'palette' },
  { key: 'productivity', icon: 'clipboard' },
]

const SOFT_SKILL_NAMES_KM = [
  'ការគ្រប់គ្រងគម្រោង',
  'ការងារជាក្រុម និងកិច្ចសហការ',
  'ការដោះស្រាយបញ្ហា',
  'ការសម្របខ្លួន',
  'ការទំនាក់ទំនង',
  'ការគ្រប់គ្រងពេលវេលា / កិច្ចការ',
]

export default function Skills() {
  const { t, isKm } = useLanguage()

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={
            <>
              {t.skills.title.before}
              <span className="text-gradient">{t.skills.title.highlight}</span>
            </>
          }
          description={t.skills.description}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const skills = hardSkills.filter((skill) => skill.category === category.key)
            if (skills.length === 0) return null

            return (
              <Reveal key={category.key} delay={index * 60}>
                <article className="glass-panel h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-slate-900">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                      <Icon name={category.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t.skills.categories[category.key]}
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {isKm && skill.name === 'Photoshop (Basic)'
                          ? 'Photoshop (មូលដ្ឋាន)'
                          : skill.name}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-16">
          <div className="mb-6">
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.skills.softTitle}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.skills.softSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, index) => (
              <Reveal key={skill.name} delay={index * 50}>
                <div className="group flex cursor-default items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2 pl-2 pr-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 dark:border-white/10 dark:bg-slate-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    <Icon name={skill.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {isKm ? SOFT_SKILL_NAMES_KM[index] : skill.name}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
