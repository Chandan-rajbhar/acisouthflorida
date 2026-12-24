import React, { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SelectDropdown({
  label,
  value,
  options,
  onChange,
  align = 'left',
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative flex-1 min-w-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full h-9 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
      >
        <span className="truncate text-[#172B3A]">
          <span className="text-[#718096] font-medium">{label}: </span>
          <span className="font-semibold">{value}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#718096] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className={`absolute ${
                align === 'right' ? 'right-0' : 'left-0'
              } mt-1.5 w-full min-w-[165px] bg-white rounded-xl border border-slate-200 shadow-[0_12px_32px_rgba(15,41,66,0.14)] p-1 z-40`}
            >
              {options.map((opt) => {
                const active = opt === value
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      onChange(opt)
                      setOpen(false)
                    }}
                    className={`w-full px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EEF6FF] text-[#0F2942] font-semibold'
                        : 'text-[#4A5568] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[#00A8E8] shrink-0" />}
                  </button>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
