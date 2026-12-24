import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PageHeader({ title, subtitle, rightAction, backTo }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setIsScrolled(false)
    const frame = document.getElementById('aci-device-frame')
    if (!frame) return

    const handleScroll = (e) => {
      const target = e.target
      if (target && target.classList && target.classList.contains('app-scroll')) {
        setIsScrolled(target.scrollTop > 12)
      }
    }

    frame.addEventListener('scroll', handleScroll, { capture: true, passive: true })
    return () => {
      frame.removeEventListener('scroll', handleScroll, { capture: true })
    }
  }, [location.pathname])

  return (
    <div
      className={`shrink-0 px-5 pt-3 pb-2.5 pt-safe flex items-center justify-between z-30 transition-colors duration-200 ${
        isScrolled
          ? 'bg-white text-[#172B3A] border-b border-slate-100 shadow-[0_4px_16px_rgba(15,41,66,0.06)]'
          : 'bg-[#0F2942] text-white'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
          aria-label="Go back"
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            isScrolled
              ? 'bg-[#F5F7FA] text-[#172B3A] hover:bg-slate-200/70'
              : 'bg-white/15 text-white hover:bg-white/25'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <h1 className="text-[16px] font-bold leading-tight truncate">{title}</h1>
          {subtitle && (
            <p
              className={`text-[11px] truncate transition-colors duration-200 ${
                isScrolled ? 'text-[#718096]' : 'text-white/75'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightAction && <div className="shrink-0 ml-2">{rightAction}</div>}
    </div>
  )
}
