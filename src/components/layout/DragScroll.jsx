import React, { useRef } from 'react'

/**
 * Enables phone-like click-and-drag horizontal sliding with a mouse
 * inside the desktop phone frame, while preserving normal touch swipe and clicks.
 */
export default function DragScroll({ children, className = '' }) {
  const ref = useRef(null)
  const state = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false })

  const onMouseDown = (e) => {
    const el = ref.current
    if (!el) return
    state.current = {
      down: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const onMouseMove = (e) => {
    const el = ref.current
    if (!el || !state.current.down) return
    const x = e.pageX - el.offsetLeft
    const walk = x - state.current.startX
    if (Math.abs(walk) > 5) {
      state.current.moved = true
      e.preventDefault()
      el.scrollLeft = state.current.scrollLeft - walk
    }
  }

  const stopDrag = () => {
    state.current.down = false
  }

  const onClickCapture = (e) => {
    if (state.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      state.current.moved = false
    }
  }

  return (
    <div
      ref={ref}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      onClickCapture={onClickCapture}
      className={`overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {children}
    </div>
  )
}
