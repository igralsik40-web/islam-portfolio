import Reveal from './Reveal'
import { CapIcon, CodeIcon, BoltIcon, GlobeIcon, LayersIcon, TerminalIcon, MapPinIcon } from './Icons'
import './Education.css'

// Соответствие ключа из translations.js и SVG-иконки карточки
const ICONS = {
  cap: CapIcon,
  code: CodeIcon,
  bolt: BoltIcon,
  globe: GlobeIcon,
  layers: LayersIcon,
  terminal: TerminalIcon,
}

// Раздел «Образование»: заголовок появляется снизу вверх,
// затем по очереди слева направо выезжают 6 карточек (сетка 3×2).
function Education({ t }) {
  return (
    <section id="education" className="education">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        <div className="education__grid">
          {t.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? CapIcon

            return (
              // Небольшая задержка после заголовка, дальше шаг растёт с индексом —
              // карточки появляются слева направо по очереди
              <Reveal
                key={item.title}
                direction="left"
                delay={200 + index * 110}
                className="education__reveal"
              >
                <article className="card education-card">
                  {/* Верхняя строка: иконка и период обучения */}
                  <div className="education-card__top">
                    <span className="education-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="education-card__period">{item.period}</span>
                  </div>

                  <h3 className="education-card__title">{item.title}</h3>
                  <p className="education-card__subtitle">{item.subtitle}</p>
                  <p className="education-card__text">{item.text}</p>

                  {/* Город прижат к низу карточки */}
                  <p className="education-card__city">
                    <MapPinIcon size={14} />
                    <span>{item.city}</span>
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Education
