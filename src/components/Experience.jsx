import Reveal from './Reveal'
import './Experience.css'

// Раздел «Опыт работы»: вертикальная линия таймлайна слева с точками
// и три карточки опыта. Анимация строго снизу вверх, без сдвига в сторону.
function Experience({ t }) {
  return (
    <section id="experience" className="experience">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        {/* Таймлайн: линия рисуется псевдоэлементом, точки — у каждой карточки */}
        <div className="experience__timeline">
          {t.items.map((item, index) => (
            // Небольшая задержка, чтобы карточки появлялись по очереди
            <Reveal
              key={item.period}
              direction="up"
              delay={index * 120}
              className="experience__item"
            >
              <article className="card experience-card">
                {/* Период, должность и место */}
                <p className="experience-card__period">{item.period}</p>
                <h3 className="experience-card__role">{item.role}</h3>
                <p className="experience-card__company">{item.company}</p>

                {/* Обязанности и результаты — список с оранжевыми точками */}
                <ul className="experience-card__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
