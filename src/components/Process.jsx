import { process } from '../data'
import { useLanguage } from '../hooks/useLanguage'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'

export default function Process() {
  const { t, isKm } = useLanguage()

  const steps = process.map((step, index) => ({
    ...step,
    title: isKm ? t.process.titles[index] : step.title,
    description: isKm ? t.process.descriptions[index] : step.description,
  }))

  return (
    <section id="process" className="process-section scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={
            <>
              {t.process.title.before}
              <span className="text-gradient">{t.process.title.highlight}</span>
            </>
          }
          description={t.process.description}
        />

        <ol className="process-track mt-14">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60} as="li" className="process-step">
              <span className="process-step-icon" aria-hidden="true">
                <Icon name={step.icon} className="h-5 w-5" />
              </span>
              <span className="process-step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
