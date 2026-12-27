import { useEffect, useState } from 'react'
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons'
import './Header.css'

// Пункты меню: id — это id раздела на странице, key — ключ текста в translations.
const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'education', key: 'education' },
  { id: 'achievements', key: 'achievements' },
  { id: 'books', key: 'books' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'contacts', key: 'contacts' },
]

// Липкая шапка сайта: логотип, меню, переключатели темы и языка.
function Header({ theme, onToggleTheme, lang, onChangeLang, t }) {
  // Открыто ли мобильное меню (на широких экранах меню всегда видно через CSS)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Если окно стало широким, мобильное меню больше не нужно — закрываем его
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Плавная прокрутка к разделу по его id
  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  // Клик по логотипу плавно возвращает на самый верх страницы
  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  // Подсказка для кнопки темы: описываем действие, которое произойдёт после клика
  const themeButtonLabel = theme === 'light' ? t.themeToDark : t.themeToLight

  return (
    <header className="header">
      <div className="container header__inner">
        {/* Логотип слева */}
        <a href="#top" className="header__logo" onClick={scrollToTop} aria-label={t.logoLabel}>
          islam<span>.dev</span>
        </a>

        {/* Меню по центру (на мобильных — выпадающая панель) */}
        <nav
          className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}
          aria-label={t.navLabel}
        >
          <ul className="header__menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="header__link"
                  onClick={() => scrollToSection(item.id)}
                >
                  {t.nav[item.key]}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Кнопки управления справа */}
        <div className="header__actions">
          {/* Переключение темы: показываем иконку темы, которая включится после клика */}
          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={themeButtonLabel}
            title={themeButtonLabel}
          >
            {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
          </button>

          {/* Переключатель языка EN / RU */}
          <div className="lang-switch" role="group" aria-label={t.langLabel}>
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'en' ? 'lang-switch__btn--active' : ''}`}
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'ru' ? 'lang-switch__btn--active' : ''}`}
              onClick={() => onChangeLang('ru')}
              aria-pressed={lang === 'ru'}
            >
              RU
            </button>
          </div>

          {/* Кнопка мобильного меню (видна только на узких экранах) */}
          <button
            type="button"
            className="icon-button header__burger"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-label={isMenuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
