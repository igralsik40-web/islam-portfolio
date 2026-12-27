import Reveal from './Reveal'
import {
  WhatsAppIcon,
  InstagramIcon,
  GithubIcon,
  TelegramIcon,
  ArrowUpIcon,
} from './Icons'
import './Contacts.css'

// Соответствие ключа из translations.js и SVG-иконки
const ICONS = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  github: GithubIcon,
  telegram: TelegramIcon,
}

// Раздел «Контакты» и футер. Анимация строго снизу вверх.
function Contacts({ t, footer }) {
  // Плавный возврат к началу страницы
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section id="contacts" className="contacts">
        <div className="container">
          {/* Заголовок раздела появляется первым — снизу вверх */}
          <Reveal direction="up">
            <div className="section-head">
              <p className="section-head__eyebrow">{t.eyebrow}</p>
              <h2 className="section-head__title">{t.title}</h2>
              <p className="section-head__subtitle">{t.subtitle}</p>
            </div>
          </Reveal>

          {/* Четыре карточки-ссылки в ряд */}
          <div className="contacts__grid">
            {t.items.map((item, index) => {
              const Icon = ICONS[item.id] ?? GithubIcon

              return (
                <Reveal
                  key={item.id}
                  direction="up"
                  delay={index * 90}
                  className="contacts__reveal"
                >
                  <a
                    className="card contact-card"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="contact-card__label">{item.label}</span>
                    <span className="contact-card__value">{item.value}</span>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Футер: копирайт и кнопка возврата наверх */}
      <footer className="footer">
        <Reveal direction="up">
          <div className="container footer__inner">
            <p className="footer__copyright">{footer.copyright}</p>

            <button
              type="button"
              className="footer__top"
              onClick={scrollToTop}
              aria-label={footer.topLabel}
              title={footer.topLabel}
            >
              <ArrowUpIcon size={18} />
            </button>
          </div>
        </Reveal>
      </footer>
    </>
  )
}

export default Contacts
