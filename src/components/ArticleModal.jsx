import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons'
import './ArticleModal.css'

// Модальное окно со статьёй. Открывается по кнопке «Читать статью».
// Компонент появляется на странице только когда isArticleOpen === true (см. App.jsx).
function ArticleModal({ article, onClose, closeLabel }) {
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
      className="modal"
      onMouseDown={(event) => {
        // Клик по затемнённому фону (вне самого окна) тоже закрывает статью
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="modal__window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-title"
      >
        <div className="modal__header">
          <p className="modal__eyebrow">{article.eyebrow}</p>
          <h2 id="article-title" className="modal__title">
            {article.title}
          </h2>
          <p className="modal__meta">{article.meta}</p>

          <button
            ref={closeButtonRef}
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {/* Текст статьи собираем из блоков: абзац, подзаголовок или цитата */}
        <div className="modal__content">
          {article.blocks.map((block, index) => {
            if (block.type === 'heading') {
              return <h3 key={index}>{block.text}</h3>
            }

            if (block.type === 'quote') {
              return <blockquote key={index}>{block.text}</blockquote>
            }

            return <p key={index}>{block.text}</p>
          })}
        </div>
      </div>
    </div>
  )
}

export default ArticleModal
