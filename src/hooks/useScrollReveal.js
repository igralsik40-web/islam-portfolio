import { useEffect, useRef, useState } from 'react'

// Хук следит за элементом через стандартный IntersectionObserver
// и сообщает, когда тот появился в зоне видимости.
// Возвращает ref (его нужно повесить на элемент) и флаг isVisible.
export function useScrollReveal({ threshold = 0.12, once = true } = {}) {
  const ref = useRef(null)

  // Если браузер не поддерживает IntersectionObserver,
  // сразу считаем блок видимым (он покажется без анимации).
  const [isVisible, setIsVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Элемент показался на экране — запускаем анимацию
            setIsVisible(true)

            // Если анимация нужна только один раз — перестаём следить
            if (once) {
              observer.unobserve(entry.target)
            }
          } else if (!once) {
            // Иначе прячем элемент, когда он снова ушёл за пределы экрана
            setIsVisible(false)
          }
        })
      },
      {
        threshold, // какую часть элемента должно быть видно (12%)
        rootMargin: '0px 0px -48px 0px', // запускаем чуть раньше, чем блок дойдёт до края
      },
    )

    observer.observe(element)

    // Отключаем наблюдатель, когда компонент удаляется со страницы
    return () => observer.disconnect()
  }, [threshold, once])

  return { ref, isVisible }
}
