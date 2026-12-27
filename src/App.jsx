import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Books from './components/Books'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contacts from './components/Contacts'
import ArticleModal from './components/ArticleModal'
import { translations } from './data/translations'
import { useTheme } from './hooks/useTheme'

function App() {
  // Тема хранится в хуке useTheme (он же сохраняет выбор в localStorage)
  const { theme, toggleTheme } = useTheme()

  // Язык интерфейса: 'ru' или 'en'. Выбор тоже запоминаем в localStorage.
  const [lang, setLang] = useState(() => {
    const savedLang = localStorage.getItem('islam-dev-lang')
    return savedLang === 'en' ? 'en' : 'ru'
  })

  // Открыто ли модальное окно со статьёй
  const [isArticleOpen, setIsArticleOpen] = useState(false)

  // При смене языка сообщаем его браузеру (атрибут lang у <html>),
  // обновляем заголовок вкладки и сохраняем выбор
  useEffect(() => {
    localStorage.setItem('islam-dev-lang', lang)
    document.documentElement.lang = lang
    document.title = translations[lang].pageTitle
  }, [lang])

  // useCallback, чтобы функции не создавались заново при каждом рендере
  const openArticle = useCallback(() => setIsArticleOpen(true), [])
  const closeArticle = useCallback(() => setIsArticleOpen(false), [])

  // Объект со всеми текстами для выбранного языка
  const t = translations[lang]

  return (
    <>
      {/* Шапка получает тему, язык и обработчики их переключения */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={setLang}
        t={t.header}
      />

      <main>
        {/* Первый экран */}
        <Hero t={t} />

        {/* Раздел «Обо мне» */}
        <About t={t.about} onOpenArticle={openArticle} />

        {/* Раздел «Образование» */}
        <Education t={t.education} />

        {/* Раздел «Топ достижения» */}
        <Achievements t={t.achievements} />

        {/* Раздел «Мои книги» */}
        <Books t={t.books} />

        {/* Раздел «Мои проекты» */}
        <Projects t={t.projects} closeLabel={t.modal.close} />

        {/* Раздел «Опыт работы» */}
        <Experience t={t.experience} />

        {/* Раздел «Контакты» и футер */}
        <Contacts t={t.contacts} footer={t.footer} />
      </main>

      {/* Модальное окно со статьёй появляется только после клика по кнопке */}
      {isArticleOpen && (
        <ArticleModal article={t.article} onClose={closeArticle} closeLabel={t.modal.close} />
      )}
    </>
  )
}

export default App
