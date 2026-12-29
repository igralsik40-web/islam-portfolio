import { useEffect, useRef } from 'react'
import { CloseIcon, ExternalLinkIcon, GithubIcon } from './Icons'
import './ProjectModal.css'

// Модальное окно с подробным описанием учебного проекта.
// Открывается по круглой кнопке ↗ на карточке проекта (см. Projects.jsx).
function ProjectModal({ project, labels, closeLabel, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    // Запоминаем кнопку, с которой открыли окно, чтобы вернуть на неё фокус при закрытии
    const previouslyFocused = document.activeElement

    // Закрытие по клавише Escape
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Пока окно открыто, страница под ним не прокручивается
    document.body.style.overflow = 'hidden'

    // Переводим фокус на кнопку закрытия (удобно для клавиатуры)
    closeButtonRef.current?.focus()

    // Убираем всё за собой, когда окно закрывается
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''

      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [onClose])

  return (
    <div
      className="project-modal"
      onMouseDown={(event) => {
        // Клик по затемнённому фону (вне самого окна) тоже закрывает окно
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="project-modal__window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal__header">
          <p className="project-modal__eyebrow">{labels.eyebrow}</p>
          <h2 id="project-modal-title" className="project-modal__title">
            {project.title}
          </h2>

          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="project-modal__content">
          {/* Подробное описание проекта */}
          <p className="project-modal__text">{project.details}</p>

          {/* Стек технологий */}
          <h3 className="project-modal__subtitle">{labels.stackTitle}</h3>
          <ul className="project-modal__stack">
            {project.stack.map((tech) => (
              <li key={tech} className="project-modal__tech">
                {tech}
              </li>
            ))}
          </ul>

          {/* Кнопки: GitHub и живой сайт проекта */}
          <div className="project-modal__actions">
            <a
              className="btn btn--primary project-modal__github"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={18} />
              {labels.github}
            </a>

            <a
              className="btn btn--outline project-modal__demo"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLinkIcon size={18} />
              {labels.demo}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
