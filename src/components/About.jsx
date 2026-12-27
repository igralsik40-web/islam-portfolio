import Reveal from './Reveal'
import { ArticleIcon, CheckIcon } from './Icons'
import './About.css'

// Раздел «Обо мне»: слева ключевые достижения и анонс статьи,
// справа — навыки, дизайн-инструменты и языки.
function About({ t, onOpenArticle }) {
  return (
    <section id="about" className="about">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        <div className="about__grid">
          {/* Левая карточка появляется при прокрутке снизу вверх после заголовка */}
          <Reveal direction="up" delay={150} className="about__reveal">
            <article className="card about-card">
              <h3 className="about-card__title">{t.achievementsTitle}</h3>

              <ul className="check-list about__achievements">
                {t.achievements.map((achievement) => (
                  <li key={achievement} className="check-list__item">
                    <span className="check-list__icon">
                      <CheckIcon size={14} />
                    </span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              {/* Плашка с анонсом статьи — по клику открывает модальное окно */}
              <div className="about__promo">
                <span className="about__promo-icon" aria-hidden="true">
                  <ArticleIcon size={20} />
                </span>
                <div className="about__promo-text">
                  <p className="about__promo-title">{t.promoTitle}</p>
                  <p className="about__promo-note">{t.promoText}</p>
                </div>
                <button
                  type="button"
                  className="btn btn--soft about__promo-btn"
                  onClick={onOpenArticle}
                >
                  {t.promoButton} <span aria-hidden="true">&gt;</span>
                </button>
              </div>
            </article>
          </Reveal>

          {/* Правая карточка появляется при прокрутке снизу вверх одновременно с левой */}
          <Reveal direction="up" delay={150} className="about__reveal">
            <article className="card about-card">
              {/* Навыки программирования */}
              <div className="about-card__group">
                <h3 className="about-card__title">{t.skillsTitle}</h3>
                <ul className="badges">
                  {t.skills.map((skill) => (
                    <li key={skill} className="badge">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Дизайн-инструменты */}
              <div className="about-card__group">
                <h4 className="about-card__subtitle">{t.designTitle}</h4>
                <ul className="badges badges--outline">
                  {t.designTools.map((tool) => (
                    <li key={tool} className="badge">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Языки и уровень владения */}
              <div className="about-card__group">
                <h4 className="about-card__subtitle">{t.languagesTitle}</h4>
                <ul className="lang-list">
                  {t.languages.map((language) => (
                    <li key={language.name} className="lang-list__item">
                      <span className="lang-list__name">{language.name}</span>
                      <span className="lang-list__level">{language.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
