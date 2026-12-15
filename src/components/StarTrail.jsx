import { useEffect, useRef } from 'react'

export default function StarTrail() {
  const trail = useRef(null)

  useEffect(() => {
    const root = trail.current
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let last = null

    function reset() {
      last = null
      root.replaceChildren()
    }

    function sparkle(x, y) {
      const star = document.createElement('span')
      const size = 5 + Math.random() * 10
      star.style.width = size + 'px'
      star.style.left = x - size / 2 + (Math.random() - 0.5) * 16 + 'px'
      star.style.top = y - size / 2 + (Math.random() - 0.5) * 16 + 'px'
      if (root.childElementCount >= 40) root.firstChild.remove()
      root.append(star)
      const drift = (Math.random() - 0.5) * 34
      const animation = star.animate(
        [
          { opacity: 0, transform: 'scale(.2)' },
          { opacity: 1, transform: 'scale(1) rotate(20deg)', offset: 0.2 },
          { opacity: 0, transform: `translate(${drift}px, 26px) scale(0) rotate(115deg)` },
        ],
        { duration: 420 + Math.random() * 340, easing: 'ease-out' },
      )
      animation.onfinish = () => star.remove()
    }

    function move({ pointerType, clientX: x, clientY: y, timeStamp }) {
      if (pointerType !== 'mouse' || !motion.matches) return
      // Space stars by distance so slow and fast movements leave a similar trail.
      if (!last || timeStamp - last.timeStamp > 120) last = { x, y, timeStamp }
      const dx = x - last.x
      const dy = y - last.y
      const count = Math.min(5, Math.floor(Math.hypot(dx, dy) / 13))
      if (!count) return
      for (let i = 0; i < count; i++) {
        sparkle(last.x + (dx * i) / count, last.y + (dy * i) / count)
      }
      last = { x, y, timeStamp }
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', reset)
    motion.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', reset)
      reset()
    }
  }, [])

  return <div className="star-trail" ref={trail} aria-hidden="true" />
}
