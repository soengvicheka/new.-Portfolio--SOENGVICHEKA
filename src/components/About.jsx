import { useState } from 'react'
import { education, profile } from '../data'
import { useProfilePhoto } from '../hooks/useProfilePhoto'
import { useProfileCv } from '../hooks/useProfileCv'
import { useLanguage } from '../hooks/useLanguage'
import Avatar from './Avatar'
import ChangePhotoButton from './ChangePhotoButton'
import ChangePhotoOverlay from './ChangePhotoOverlay'
import ChangeCvButton from './ChangeCvButton'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'

export default function About() {
  const [expanded, setExpanded] = useState(false)
  const [saved, setSaved] = useState(false)
  const [cvSaved, setCvSaved] = useState(false)
  const [cvError, setCvError] = useState(null)
  const [photoError, setPhotoError] = useState(null)
  const { photo } = useProfilePhoto()
  const { cv: uploadedCv, clear: clearCv } = useProfileCv()
  const { t } = useLanguage()
  const photoLocked = profile.photoLocked
  const profilePhoto = photo?.exists && photo.url ? photo.url : '/about-photo.png'
  const cvSource = uploadedCv?.url || profile.cv
  const cvName = uploadedCv?.name || profile.cvFileName
  const recentEducation = education[0]
  const recentDegree = t.education.degrees[0]
  const recentSchool = t.education.schools[0]

  const showSaved = () => {
    setSaved(true)
    setPhotoError(null)
    setTimeout(() => setSaved(false), 2400)
  }

  const showPhotoError = (message) => {
    setPhotoError(message)
    setTimeout(() => setPhotoError(null), 3600)
  }

  const showCvSaved = () => {
    setCvSaved(true)
    setCvError(null)
    setTimeout(() => setCvSaved(false), 2400)
  }

  const details = [
    { icon: 'location', label: t.about.location, value: profile.location },
    { icon: 'mail', label: t.about.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: t.about.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ]

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(17rem,0.82fr)_minmax(0,1.3fr)] lg:gap-16">
          <Reveal delay={100}>
            <div className="profile-card glass-panel overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900">
              <div className="relative">
                <Avatar
                  src={profilePhoto}
                  alt={`${t.about.portraitOf} ${profile.name}`}
                  initials="VS"
                  className="aspect-[4/4.6] w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/15 to-slate-950/10" />

                {!photoLocked && <ChangePhotoOverlay onSaved={showSaved} onError={showPhotoError} />}

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {t.about.openToWork}
                </span>

                {!photoLocked && (
                  <div className="absolute right-4 top-4 z-20">
                    <ChangePhotoButton
                      onSaved={showSaved}
                      onError={showPhotoError}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/55 text-white shadow-lg backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-indigo-500"
                    />
                  </div>
                )}

                {!photoLocked && photoError && (
                  <p
                    role="alert"
                    className="pointer-events-none absolute right-4 top-16 max-w-[80%] rounded-full bg-rose-500/90 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur"
                  >
                    {photoError}
                  </p>
                )}

                {saved && (
                  <p
                    role="status"
                    className="pointer-events-none absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/70 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur"
                  >
                    <Icon name="check" className="h-3.5 w-3.5 text-emerald-400" />
                    {t.about.photoSaved}
                  </p>
                )}

                <div className="absolute bottom-14 left-0 right-0 p-5">
                  <p className="font-display text-xl font-bold text-white drop-shadow">
                    {profile.name}
                  </p>
                  <p className="text-sm font-medium text-slate-300">{profile.title}</p>
                </div>

                <dl className="absolute -bottom-4 left-0 z-10 grid w-fit max-w-[calc(100%-2rem)] grid-cols-2 gap-x-2 rounded-xl border border-white/10 bg-indigo-600 px-3 py-2.5 text-white shadow-xl shadow-indigo-950/30 sm:px-4 sm:py-3">
                  {[
                    { value: `${profile.yearsExperience}+`, label: t.hero.yearsExp },
                    { value: `${profile.projectsCompleted}+`, label: t.hero.projectsDone },
                  ].map((item) => (
                    <div key={item.label} className="min-w-[6.25rem] text-center">
                      <dt className="sr-only">{item.label}</dt>
                      <dd className="font-display text-lg font-bold leading-tight sm:text-xl">
                        {item.value}
                      </dd>
                      <p className="mt-1 text-[9px] font-medium leading-tight text-indigo-100 sm:text-[11px]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </dl>
              </div>

              <dl className="divide-y divide-slate-100 pt-8 dark:divide-white/5">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="group/row flex items-center gap-3.5 px-4 py-3 transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-white/5 sm:px-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover/row:bg-gradient-to-br group-hover/row:from-indigo-500 group-hover/row:to-cyan-400 group-hover/row:text-white dark:text-indigo-300">
                      <Icon name={item.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        {item.label}
                      </dt>
                      <dd className="break-words text-sm font-medium text-slate-800 dark:text-slate-200">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="transition-colors hover:text-indigo-500 dark:hover:text-indigo-300"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                    {item.href && (
                      <Icon
                        name="arrow-right"
                        className="ml-auto h-4 w-4 shrink-0 text-slate-300 opacity-0 transition-all duration-300 group-hover/row:translate-x-0.5 group-hover/row:opacity-100 dark:text-slate-600"
                      />
                    )}
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="min-w-0 lg:pt-1">
            <SectionHeading
              eyebrow={t.about.eyebrow}
              title={
                <>
                  {t.about.title.before}
                  <span className="text-gradient">{t.about.title.highlight}</span>
                </>
              }
              description={t.about.description}
              align="left"
            />

            <Reveal>
              <div className="mt-6">
                <p className="text-base leading-7 text-slate-700 dark:text-slate-300 sm:text-lg sm:leading-8">
                  {t.about.shortBio}
                </p>

                <div
                  id="about-extended"
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 pt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                      {t.about.extendedBio.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  aria-expanded={expanded}
                  aria-controls="about-extended"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 dark:text-indigo-300 dark:hover:text-cyan-300"
                >
                  {expanded ? t.about.less : t.about.more}
                  <Icon
                    name="chevron-right"
                    className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <article className="glass-panel flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Icon name="graduation" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t.education.eyebrow}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {recentDegree}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {recentSchool} · {recentEducation.year}
                    </p>
                  </div>
                </article>

                <article className="glass-panel flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                    <Icon name="briefcase" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t.about.availabilityLabel}
                    </h3>
                    <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-400">
                      {t.about.availability}
                    </p>
                  </div>
                </article>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="glass-panel mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900 sm:p-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {t.about.cv}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Icon name="file" className="h-4 w-4 shrink-0 text-indigo-400" />
                    <span className="truncate text-sm font-medium text-slate-600 dark:text-slate-300" title={cvName}>
                      {cvName}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {uploadedCv?.exists && (
                      <button
                        type="button"
                        onClick={() => {
                          clearCv()
                          setCvError(null)
                        }}
                        aria-label={t.about.resetCv}
                        title={t.about.resetCvTitle}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-rose-400/60 hover:text-rose-500 dark:border-white/10 dark:text-slate-400 dark:hover:text-rose-400"
                      >
                        <Icon name="refresh" className="h-4 w-4" />
                      </button>
                    )}
                    <ChangeCvButton
                      onSaved={showCvSaved}
                      onError={setCvError}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-indigo-400/60 hover:text-indigo-500 dark:border-white/10 dark:text-slate-400 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
                    />
                  </div>
                </div>

                <a
                  href={cvSource}
                  download={cvName}
                  className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-indigo-600 px-7 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
                >
                  <Icon name="download" className="h-4 w-4" />
                  {t.about.downloadCv}
                </a>

                {cvSaved && (
                  <p
                    role="status"
                    className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                  >
                    <Icon name="check" className="h-3.5 w-3.5" />
                    {t.about.cvSaved}
                  </p>
                )}
                {cvError && (
                  <p
                    role="alert"
                    className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400"
                  >
                    <Icon name="close" className="h-3.5 w-3.5 shrink-0" />
                    {cvError}
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  )
}
