import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import aciLogo from '../../assets/aci-logo.png'

export default function GlobalHeader() {
  const { notifications } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const unreadCount = notifications.filter((n) => !n.read).length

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

  const handleBellClick = () => {
    if (location.pathname === '/notifications') {
      navigate(-1)
    } else {
      navigate('/notifications')
    }
  }

  return (
    <header
      className={`shrink-0 px-6 pt-3 pb-2.5 flex items-center justify-between z-30 pt-safe transition-colors duration-200 ${isScrolled
        ? 'bg-white border-b border-slate-100 shadow-[0_4px_16px_rgba(15,41,66,0.06)]'
        : 'bg-[#0F2942]'
        }`}
    >
      <div className="flex items-center min-w-0">
        <img
          src={aciLogo}
          alt="ACI South Florida Chapter"
          className={`h-8 w-auto object-contain shrink-0 transition-all duration-200 ${isScrolled ? '' : 'drop-shadow-[0_0_1.5px_rgba(255,255,255,0.6)]'
            }`}
        />
      </div>

      <button
        type="button"
        onClick={handleBellClick}
        aria-label="Notifications"
        className={`w-9 h-9 rounded-xl flex items-center justify-center relative transition-colors duration-200 cursor-pointer shrink-0 ${isScrolled
          ? 'bg-[#F5F7FA] hover:bg-slate-200/70 text-[#123D78]'
          : 'bg-white/12 hover:bg-white/20 text-white'
          }`}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span
            className={`absolute top-2 right-2 w-2 h-2 rounded-full bg-[#14B8A6] ring-2 transition-colors duration-200 ${isScrolled ? 'ring-white' : 'ring-[#0F2942]'
              }`}
          />
        )}
      </button>
    </header>
  )
}
