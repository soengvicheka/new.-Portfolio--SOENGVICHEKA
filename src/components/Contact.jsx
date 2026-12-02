import { useLanguage } from '../hooks/useLanguage'
import { profile, socials } from '../data'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'

const infoCards = [
  { icon: 'mail', labelKey: 'email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'phone', labelKey: 'phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: 'location', labelKey: 'location', value: profile.location },
]

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={
            <>
              {t.contact.title.before}
              <span className="text-gradient">{t.contact.title.highlight}</span>
            </>
          }
          description={t.contact.description}
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {infoCards.map((card, index) => {
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {t.about[card.labelKey]}
                  </span>
                  <span className="mt-1 block truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                    {card.value}
                  </span>
                </span>
              </>
            )
            const className =
              'flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-500/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/10 dark:bg-slate-900'

            return (
              <Reveal key={card.labelKey} delay={index * 70}>
                {card.href ? (
                  <a href={card.href} className={className}>
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={220} className="mx-auto mt-8 max-w-5xl">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{t.contact.orSocial}</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-300"
                >
                  <Icon name={social.icon} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
