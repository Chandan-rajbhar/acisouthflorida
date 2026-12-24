import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Award,
  GraduationCap,
  Briefcase,
  BookOpen,
  Building2,
  CreditCard,
  Bell,
  ChevronRight,
} from 'lucide-react'

const shortcuts = [
  {
    title: 'ACI Certifications',
    subtitle: 'Active credentials, wallet & exams',
    path: '/certifications',
    icon: Award,
    color: 'bg-[#00A8E8]/12 text-[#00A8E8]',
  },
  {
    title: 'Student & Scholarships',
    subtitle: 'FIU, UM, USF chapters & awards',
    path: '/students',
    icon: GraduationCap,
    color: 'bg-[#14B8A6]/12 text-[#14B8A6]',
  },
  {
    title: 'Career Center',
    subtitle: 'South Florida engineering jobs',
    path: '/career',
    icon: Briefcase,
    color: 'bg-[#123D78]/10 text-[#123D78]',
  },
  {
    title: 'Technical Resources',
    subtitle: 'ACI 318, 562 summaries & newsletters',
    path: '/resources',
    icon: BookOpen,
    color: 'bg-indigo-500/12 text-indigo-600',
  },
  {
    title: 'Chapter Sponsors',
    subtitle: 'Corporate partners & directories',
    path: '/sponsors',
    icon: Building2,
    color: 'bg-amber-500/12 text-amber-600',
  },
  {
    title: 'Digital Membership ID',
    subtitle: 'QR check-in card & validity',
    path: '/membership',
    icon: CreditCard,
    color: 'bg-[#0F2942]/10 text-[#0F2942]',
  },
]

export default function QuickMenuModal({ open, onClose }) {
  const navigate = useNavigate()

  const go = (path) => {
    onClose()
    navigate(path)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 bg-[#0F2942]/50 backdrop-blur-[2px] flex items-end @sm:items-center justify-center p-3"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl border border-slate-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[#172B3A]">Chapter Hub</h3>
                <p className="text-xs text-[#718096]">Quick access to all ACI South Florida modules</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[#4A5568] hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {shortcuts.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => go(item.path)}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[#F5F7FA] hover:bg-[#EEF2F7] transition-colors text-left cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#172B3A] truncate">{item.title}</p>
                      <p className="text-xs text-[#718096] truncate">{item.subtitle}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#718096] shrink-0" />
                  </button>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
