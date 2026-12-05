import { profile } from '../data'
import { Icon } from './Icons'

export default function Welcome({ onEnter }) {
  return (
    <main className="relative flex min-h-screen min-h-svh items-center justify-center overflow-hidden bg-white px-6 py-16 text-center dark:bg-slate-950">
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/10"
        aria-hidden="true"
      />

      <section className="relative mx-auto max-w-3xl animate-fade-up">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 font-display text-xl font-bold text-white shadow-xl shadow-indigo-500/25">
          VS
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600 dark:text-cyan-300">
          {profile.name}
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          Welcome to <span className="text-gradient">My Portfolio</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          Explore my work, experience, and the ideas behind what I create.
        </p>
        <button
          type="button"
          onClick={onEnter}
          className="group mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
        >
          Enter Portfolio
          <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </section>
    </main>
  )
}
