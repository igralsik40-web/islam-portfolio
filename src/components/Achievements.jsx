import Reveal from './Reveal'
import {
  TrophyIcon,
  MedalIcon,
  CertificateIcon,
  StarIcon,
  TargetIcon,
  LayersIcon,
  CodeIcon,
  BoltIcon,
  ArrowRightIcon,
} from './Icons'
import './Achievements.css'

// Соответствие ключа из translations.js и SVG-иконки карточки
const ICONS = {
  trophy: TrophyIcon,
  medal: MedalIcon,
  certificate: CertificateIcon,
  star: StarIcon,
  target: TargetIcon,
  layers: LayersIcon,
  code: CodeIcon,
  bolt: BoltIcon,
}

// Раздел «Топ достижения»: 9 карточек в сетке 3×3.
// Все элементы выезжают строго снизу вверх (без горизонтального сдвига).
function Achievements({ t }) {
  // Кнопка «Посмотреть все» плавно прокручивает к началу этого же раздела
  const scrollToTop = () => {
    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        <div className="achievements__grid">
          {t.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? TrophyIcon

            return (
              // Только вертикальное появление: direction="up" без сдвига в сторону
              <Reveal key={item.title} direction="up" delay={index * 60} className="achievements__reveal">
                <article className="card achievement-card">
                  {/* Верхняя строка: иконка в квадрате слева, год справа */}
                  <div className="achievement-card__top">
                    <span className="achievement-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="achievement-card__year">{item.year}</span>
                  </div>

                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__text">{item.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Светлая кнопка под сеткой, по центру */}
        <Reveal direction="up" className="achievements__more-wrap">
          <button
            type="button"
            className="btn btn--outline achievements__more"
            onClick={scrollToTop}
            aria-label={t.moreButtonLabel}
          >
            {t.moreButton}
            <ArrowRightIcon size={18} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export default Achievements
