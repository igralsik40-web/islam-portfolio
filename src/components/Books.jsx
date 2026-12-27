import Reveal from './Reveal'
import { CalendarIcon } from './Icons'
import './Books.css'

// Раздел «Мои книги»: три широкие горизонтальные карточки друг под другом.
// Все элементы выезжают строго снизу вверх (без горизонтального сдвига).
function Books({ t }) {
  return (
    <section id="books" className="books">
      <div className="container">
        {/* Заголовок раздела появляется первым — снизу вверх */}
        <Reveal direction="up">
          <div className="section-head">
            <p className="section-head__eyebrow">{t.eyebrow}</p>
            <h2 className="section-head__title">{t.title}</h2>
            <p className="section-head__subtitle">{t.subtitle}</p>
          </div>
        </Reveal>

        <div className="books__list">
          {t.items.map((book, index) => (
            // Небольшая задержка, чтобы карточки появлялись по очереди
            <Reveal key={book.title} direction="up" delay={index * 100} className="books__reveal">
              <article className="card books-card">
                {/* Крупный полупрозрачный номер в правом верхнем углу */}
                <span className="books-card__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Стилизованная 3D-обложка книги слева */}
                <div className="books-card__cover-wrap" aria-hidden="true">
                  <div className="books-card__cover">
                    <span className="books-card__cover-spine" />
                    <span className="books-card__cover-label">{book.coverLabel}</span>
                    <span className="books-card__cover-title">{book.coverTitle}</span>
                    <span className="books-card__cover-author">islam.dev</span>
                  </div>
                </div>

                {/* Текстовая часть справа */}
                <div className="books-card__body">
                  <p className="books-card__date">
                    <CalendarIcon size={14} />
                    <span>{book.date}</span>
                  </p>
                  <h3 className="books-card__title">{book.title}</h3>
                  <p className="books-card__text">{book.text}</p>

                  {/* Серые теги */}
                  <ul className="books-card__tags">
                    {book.tags.map((tag) => (
                      <li key={tag} className="books-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Books
