import { useEffect, useState } from 'react'

// Ключ, под которым выбранная тема хранится в localStorage браузера
const STORAGE_KEY = 'islam-dev-theme'

// Читаем тему, которую пользователь выбрал в прошлый раз.
// Если выбора ещё не было — включаем светлую тему по умолчанию.
function getInitialTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY)
  return savedTheme === 'dark' ? 'dark' : 'light'
}

// Хук хранит текущую тему и применяет её ко всему документу.
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  // При каждой смене темы обновляем атрибут data-theme у <html>
  // и запоминаем выбор, чтобы он сохранился после перезагрузки страницы.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  // Переключаем тему: light → dark и наоборот
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return { theme, toggleTheme }
}
