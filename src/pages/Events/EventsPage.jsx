import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { EVENTS, AVATARS } from '../../data/events'
import { AvatarGroup } from '../../components/cards/SharedUI'
import DatePickerPopover from '../../components/calendar/DatePickerPopover'
import DragScroll from '../../components/layout/DragScroll'

const COUNTIES = ['All', 'Miami-Dade', 'Broward', 'Palm Beach']

export default function EventsPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('upcoming') // upcoming | past
  const [county, setCounty] = useState('All')
  const [selectedDate, setSelectedDate] = useState(null)

  const filtered = EVENTS.filter((e) => {
    if (e.status !== tab) return false
    if (county !== 'All' && e.county !== county) return false
    if (
      selectedDate &&
      (Number(e.dayLabel) !== selectedDate.day || e.monthLabel !== selectedDate.monthShort)
    ) {
      return false
    }
    return true
  })

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Compact Header with Tabs, County Filters & Small Date Picker Icon */}
      <div className="bg-white px-4 pt-3 pb-3 border-b border-slate-100 shrink-0">
        <div className="max-w-2xl mx-auto space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex bg-[#F5F7FA] p-1 rounded-xl">
              {['upcoming', 'past'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTab(t)
                    setSelectedDate(null)
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    tab === t ? 'bg-[#123D78] text-white shadow-sm' : 'text-[#718096]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <DatePickerPopover
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          </div>

          <DragScroll className="flex gap-1.5">
            {COUNTIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCounty(c)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 transition-colors cursor-pointer ${
                  county === c
                    ? 'bg-[#00A8E8] text-white'
                    : 'bg-[#F5F7FA] text-[#4A5568] hover:bg-slate-200/70'
                }`}
              >
                {c}
              </button>
            ))}
          </DragScroll>
        </div>
      </div>

      {/* Stacked Dark Navy Event Cards */}
      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-[#F5F7FA] rounded-2xl p-6 text-center border border-slate-100">
            <p className="text-sm font-semibold text-[#172B3A]">No events match this filter</p>
            <button
              type="button"
              onClick={() => {
                setCounty('All')
                setSelectedDate(null)
              }}
              className="mt-2 text-xs font-bold text-[#00A8E8] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          filtered.map((event) => (
            <div
              key={event.id}
              onClick={() => navigate(`/events/${event.id}`)}
              className="bg-gradient-to-r from-[#0F2942] to-[#123D78] text-white rounded-2xl p-3 flex items-center gap-3.5 shadow-md cursor-pointer hover:opacity-95 transition-opacity"
            >
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-[#14B8A6] text-white text-[10px] font-bold shadow-sm">
                  {event.dayLabel} {event.monthLabel}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold leading-snug line-clamp-1">{event.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-md bg-white/15 text-[10px] font-semibold text-[#5EEAD4]">
                    {event.category}
                  </span>
                  {event.pdh > 0 && (
                    <span className="text-[10px] font-bold text-[#00A8E8]">
                      {event.pdh} PDH
                    </span>
                  )}
                </div>
                <div className="mt-2">
                  <AvatarGroup avatars={AVATARS} extraCount={event.goingCount} dark />
                </div>
                <div className="flex items-center gap-1 text-[11px] text-white/75 mt-1.5">
                  <MapPin className="w-3 h-3 text-[#00A8E8] shrink-0" />
                  <span className="truncate">
                    {event.venue}, {event.county}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
