import { useLanguage } from '../hooks/useLanguage'
import { useProfilePhoto } from '../hooks/useProfilePhoto'
import { profile, socials } from '../data'
import { Icon } from './Icons'

export default function Contact() {
  const { t } = useLanguage()
  const { photo } = useProfilePhoto()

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
        </div>
      </div>
    </section>
  )
}
