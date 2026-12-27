import { useScrollReveal } from '../hooks/useScrollReveal'
import './Reveal.css'

// Обёртка для плавного появления содержимого при прокрутке.
// direction="up"    — блок выезжает снизу вверх;
// direction="left"  — блок выезжает слева направо.
// delay — задержка в миллисекундах (удобно, чтобы карточки появлялись по очереди).
function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`reveal reveal--${direction} ${isVisible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default Reveal
