import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { useProfilePhoto } from '../hooks/useProfilePhoto'
import { profile, socials } from '../data'
import { Icon } from './Icons'

export default function Contact() {
  const { t } = useLanguage()
  const { photo } = useProfilePhoto()
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()
    if (!name || !email || message.length < 10) {
      setStatus({ type: 'error', message: t.contact.form.validation })
      return
    }

    setSending(true)
    setStatus({ type: 'idle', message: '' })

    try {
      const response = await fetch('/api/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: 'Portfolio contact',
          message,
        }),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok || !result?.ok) {
        setStatus({ type: 'error', message: result?.error || t.contact.form.error })
        return
      }

      form.reset()
      setStatus({ type: 'success', message: t.contact.form.success })
    } catch (error) {
      setStatus({ type: 'error', message: error.message || t.contact.form.error })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact-section scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="contact-panel glass-panel">
          <div className="contact-art">
            <img src={photo?.url || profile.image || '/profile.jpg'} alt={`${profile.name} portrait`} loading="lazy" />
            <span className="contact-vertical-label">{t.contact.createTogether}</span>
            <span className="contact-art-caption">{profile.location}</span>
          </div>

          <div className="contact-copy">
            <span className="section-eyebrow">{t.contact.eyebrow}</span>
            <h2 className="section-title">
              {t.contact.title.before}
              <em>{t.contact.title.highlight}</em>
            </h2>
            <p className="section-description">{t.contact.description}</p>

            <div className="contact-details">
              <a href={`mailto:${profile.email}`}>
                <Icon name="mail" className="h-4 w-4" />
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <Icon name="phone" className="h-4 w-4" />
                <span>{profile.phone}</span>
              </a>
              <p>
                <Icon name="location" className="h-4 w-4" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="contact-socials" aria-label={t.contact.orSocial}>
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-fields-row">
              <label>
                <span>{t.contact.form.name}</span>
                <input name="name" type="text" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                <span>{t.contact.form.email}</span>
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <label>
              <span>{t.contact.form.message}</span>
              <textarea name="message" rows="5" required minLength={10} maxLength={4000} />
            </label>
            {status.message && (
              <p className={`contact-feedback ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                {status.message}
              </p>
            )}
            <button type="submit" disabled={sending}>
              {sending ? t.contact.form.sending : t.contact.form.send}
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
