import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

const MONTHS = [
  { name: 'February 2026', short: 'FEB', days: 28, offset: 6, eventDays: [19] },
  { name: 'March 2026', short: 'MAR', days: 31, offset: 6, eventDays: [] },
  { name: 'April 2026', short: 'APR', days: 30, offset: 2, eventDays: [14, 22] },
  { name: 'May 2026', short: 'MAY', days: 31, offset: 4, eventDays: [6, 18] },
]

export default function DatePickerPopover({ selectedDate, onSelectDate }) {
  const [open, setOpen] = useState(false)
  const [monthIdx, setMonthIdx] = useState(2) // April 2026

  const month = MONTHS[monthIdx]
  const daysArray = Array.from({ length: month.days }, (_, i) => i + 1)
  const blanks = Array.from({ length: month.offset }, (_, i) => i)

  const handlePickDay = (day) => {
    const isSame =
      selectedDate &&
      selectedDate.day === day &&
      selectedDate.monthShort === month.short
    onSelectDate(isSame ? null : { day, monthShort: month.short })
    setOpen(false)
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Pick event date"
          className={`h-8 px-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            selectedDate || open
              ? 'bg-[#0F2942] text-white border-[#0F2942]'
              : 'bg-white text-[#172B3A] border-slate-200 hover:bg-slate-50'
          }`}
        >
          <CalendarIcon className="w-3.5 h-3.5" />
          {selectedDate && (
            <span>
              {selectedDate.day} {selectedDate.monthShort}
            </span>
          )}
        </button>

        {selectedDate && (
          <button
            type="button"
            onClick={() => onSelectDate(null)}
            aria-label="Clear selected date"
            className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 text-[#4A5568] flex items-center justify-center cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-[272px] bg-white rounded-xl border border-slate-200 shadow-[0_12px_32px_rgba(15,41,66,0.14)] p-3 z-40"
            >
              {/* shadcn-style Month Header */}
              <div className="flex items-center justify-between mb-2.5">
                <button
                  type="button"
                  disabled={monthIdx === 0}
                  onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
                  className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center text-[#172B3A] hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-semibold text-[#172B3A]">{month.name}</span>
                <button
                  type="button"
                  disabled={monthIdx === MONTHS.length - 1}
                  onClick={() => setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1))}
                  className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center text-[#172B3A] hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 text-center mb-1">
                {WEEKDAYS.map((d) => (
                  <span key={d} className="text-[11px] font-medium text-[#718096] py-1">
                    {d}
                  </span>
                ))}
              </div>

              {/* Day Cells */}
              <div className="grid grid-cols-7 gap-0.5 text-center">
                {blanks.map((b) => (
                  <span key={`b-${b}`} className="h-8" />
                ))}
                {daysArray.map((day) => {
                  const isSelected =
                    selectedDate &&
                    selectedDate.day === day &&
                    selectedDate.monthShort === month.short
                  const hasEvent = month.eventDays.includes(day)
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handlePickDay(day)}
                      className={`h-8 w-8 mx-auto rounded-md text-xs font-medium flex flex-col items-center justify-center relative transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F2942] text-white font-semibold'
                          : 'text-[#172B3A] hover:bg-slate-100'
                      }`}
                    >
                      <span>{day}</span>
                      {hasEvent && (
                        <span
                          className={`w-1 h-1 rounded-full absolute bottom-1 ${
                            isSelected ? 'bg-[#00A8E8]' : 'bg-[#00A8E8]'
                          }`}
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDate(null)
                    setOpen(false)
                  }}
                  className="text-[11px] font-semibold text-[#718096] hover:text-[#172B3A] cursor-pointer"
                >
                  All dates
                </button>
                <span className="text-[10px] text-[#00A8E8] font-medium">
                  • Event scheduled
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
