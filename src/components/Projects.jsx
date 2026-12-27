import { useCallback, useState } from 'react'
import Reveal from './Reveal'
import ProjectModal from './ProjectModal'
import { ArrowUpRightIcon } from './Icons'
import './Projects.css'

// Раздел «Мои проекты»: сетка 3×3 из 9 карточек.
// Анимация: карточки появляются снизу вверх и по очереди (задержка растёт с индексом).
// У первой карточки есть поле demo — кнопка ведёт на живой сайт в новой вкладке.
// У остальных 8 кнопок открывает модальное окно с подробностями и ссылкой на GitHub.
function Projects({ t, closeLabel }) {
  // Индекс проекта, для которого открыто модальное окно (null — окно закрыто)
  const [activeIndex, setActiveIndex] = useState(null)

  // Данные берём по индексу, чтобы модалка обновлялась при смене языка
  const activeProject = activeIndex === null ? null : t.items[activeIndex]

  const closeModal = useCallback(() => setActiveIndex(null), [])

  return (
    <section id="projects" className="projects">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        <div className="projects__grid">
          {t.items.map((project, index) => (
            <Reveal
              key={project.title}
              direction="up"
              delay={index * 80}
              className="projects__reveal"
            >
              <article className="card project-card">
                {/* Метка «Главный проект» есть только у первой карточки */}
                {project.badge && (
                  <span className="project-card__badge">{project.badge}</span>
                )}

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__text">{project.text}</p>

                {/* Теги технологий внизу карточки */}
                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="project-card__tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Круглая кнопка со стрелкой ↗ в правом нижнем углу */}
                {project.demo ? (
                  <a
                    className="project-card__btn"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.openLiveLabel}: ${project.title}`}
                    title={`${t.openLiveLabel}: ${project.title}`}
                  >
                    <ArrowUpRightIcon size={20} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="project-card__btn"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`${t.openDetailsLabel}: ${project.title}`}
                    title={`${t.openDetailsLabel}: ${project.title}`}
                  >
                    <ArrowUpRightIcon size={20} />
                  </button>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Модальное окно с подробностями проекта */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          labels={t.modal}
          closeLabel={closeLabel}
          onClose={closeModal}
        />
      )}
    </section>
  )
}

export default Projects
