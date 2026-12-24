import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Home, CalendarDays, QrCode, Users, User } from 'lucide-react'

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/events', label: 'Events', icon: CalendarDays },
  { path: '/membership', label: 'Membership', icon: QrCode, isCenter: true },
  { path: '/directory', label: 'Directory', icon: Users },
  { path: '/profile', label: 'Profile', icon: User },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(15,41,66,0.06)] relative z-30 pb-safe"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-5 items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)

          if (item.isCenter) {
            return (
              <div key={item.path} className="flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => navigate(item.path)}
                  aria-label={item.label}
                  className={`-mt-7 w-14 h-14 rounded-full flex items-center justify-center border-4 border-white transition-transform active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-[#00A8E8] text-white shadow-[0_8px_22px_rgba(0,168,232,0.42)]'
                      : 'bg-[#123D78] text-white shadow-[0_8px_20px_rgba(18,61,120,0.38)] hover:bg-[#0F2942]'
                  }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={2.1} />
                </button>
                <span
                  className={`text-[10px] font-semibold mt-0.5 leading-none ${
                    active ? 'text-[#00A8E8]' : 'text-[#718096]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            )
          }

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 py-1.5 cursor-pointer transition-colors"
            >
              <Icon
                className={`w-5 h-5 transition-colors ${
                  active ? 'text-[#123D78]' : 'text-[#94A3B8]'
                }`}
                strokeWidth={active ? 2.4 : 1.8}
              />
              <span
                className={`text-[10px] leading-none transition-colors ${
                  active ? 'text-[#123D78] font-semibold' : 'text-[#718096] font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
