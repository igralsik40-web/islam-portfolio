import ResumeCard from './ResumeCard'
import { ArrowRightIcon, CheckIcon, MailIcon } from './Icons'
import './Hero.css'

// Первый экран. Показывается сразу при загрузке страницы, без анимаций.
// Анимация появления при прокрутке есть только у раздела «Обо мне».
function Hero({ t }) {
  // Плавная прокрутка к разделу по его id (например, к #projects или #contacts)
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="top">
      {/* Декоративные цветовые пятна на фоне */}
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Слева — карточка-резюме (видна сразу, без анимации) */}
        <div className="hero__left">
          <ResumeCard resume={t.resume} />
        </div>

        {/* Справа — бейдж, заголовок, достижения, статистика и кнопки */}
        <div className="hero__right">
          <p className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {t.hero.badge}
          </p>

          <h1 className="hero__title">
            {t.hero.title}
            <span className="hero__title-dot" aria-hidden="true">
              .
            </span>
          </h1>

          <ul className="check-list hero__points">
            {t.hero.points.map((point) => (
              <li key={point} className="check-list__item">
                <span className="check-list__icon">
                  <CheckIcon size={14} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="hero__stats">
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="hero__buttons">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('projects')}
            >
              {t.hero.primaryButton}
              <ArrowRightIcon size={18} />
            </button>

            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollToSection('contacts')}
            >
              <MailIcon size={18} />
              {t.hero.secondaryButton}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
