import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  MapPin,
  Bookmark,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { EVENTS, AVATARS } from '../../data/events'
import { useApp } from '../../context/AppContext'
import { AvatarGroup, SectionHeader } from '../../components/cards/SharedUI'
import DragScroll from '../../components/layout/DragScroll'

import certIcon from '../../assets/icons/certifications.png'
import studentsIcon from '../../assets/icons/students.png'
import careersIcon from '../../assets/icons/careers.png'
import resourcesIcon from '../../assets/icons/resources.png'
import sponsorsIcon from '../../assets/icons/sponsors.png'
import memberIdIcon from '../../assets/icons/member-id.png'

const QUICK_SHORTCUTS = [
  { label: 'Certifications', path: '/certifications', img: certIcon },
  { label: 'Students', path: '/students', img: studentsIcon },
  { label: 'Careers', path: '/career', img: careersIcon },
  { label: 'Resources', path: '/resources', img: resourcesIcon },
  { label: 'Sponsors', path: '/sponsors', img: sponsorsIcon },
  { label: 'Member ID', path: '/membership', img: memberIdIcon },
]

export default function HomePage() {
  const navigate = useNavigate()
  const {
    user,
    rsvpedEvents,
    toggleRsvp,
    bookmarkedEvents,
    toggleBookmark,
  } = useApp()

  const [query, setQuery] = useState('')

  const featuredEvent = EVENTS.find((e) => e.featured) || EVENTS[0]

  const filteredEvents = EVENTS.filter(
    (e) =>
      e.status === 'upcoming' &&
      (e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.county.toLowerCase().includes(query.toLowerCase()) ||
        e.category.toLowerCase().includes(query.toLowerCase()))
  )

  const trendingEvents = filteredEvents.filter((e) => e.trending)
  const isFeaturedRsvped = rsvpedEvents.includes(featuredEvent.id)

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white relative">
      <div className="flex-1 min-h-0 app-scroll bg-white">
      {/* Top Navy Hero Section matching reference proportions */}
      <div className="bg-gradient-to-b from-[#0F2942] via-[#123D78] to-[#16468A] px-4 pt-2 pb-24 rounded-b-[28px]">
        {/* Hero Headline */}
        <h1 className="text-[26px] font-extrabold text-white tracking-tight leading-tight mb-1">
          <span className="text-[#00A8E8]">Hello,</span>{' '}
          <span className="text-white">{user.firstName}</span>
        </h1>
        <p className="text-xs text-white/80 font-medium mb-3">
          Discover technical seminars &amp; chapter updates
        </p>

          {/* Search Input */}
          <div className="relative mb-5">
            <Search className="w-4 h-4 text-[#718096] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search seminars, counties, PDH..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-sm text-[#172B3A] placeholder:text-[#718096] shadow-sm focus:outline-none"
            />
          </div>

          {/* Featured Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-white">Featured</h2>
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="text-xs font-semibold text-white/75 hover:text-white cursor-pointer"
            >
              See all
            </button>
          </div>
        </div>

        {/* Main Content overlapping Featured Card */}
        <div className="px-4 -mt-20 pb-5 max-w-3xl mx-auto space-y-5">
          {/* Featured Card */}
          <motion.div
            whileTap={{ scale: 0.99 }}
            onClick={() => navigate(`/events/${featuredEvent.id}`)}
            className="relative h-44 rounded-2xl overflow-hidden shadow-[0_14px_30px_rgba(15,41,66,0.22)] cursor-pointer group"
          >
            <img
              src={featuredEvent.image}
              alt={featuredEvent.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/95 via-[#0F2942]/45 to-black/20 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[10px] font-semibold">
                  {featuredEvent.county} • {featuredEvent.dayLabel} {featuredEvent.monthLabel}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#14B8A6] text-white text-[11px] font-bold">
                  {featuredEvent.pdh} PDH
                </span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-white font-bold text-[15px] leading-snug line-clamp-2">
                    {featuredEvent.title}
                  </h3>
                  <p className="text-white/80 text-[11px] mt-0.5 truncate">{featuredEvent.venue}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleRsvp(featuredEvent.id)
                  }}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${isFeaturedRsvped
                    ? 'bg-[#14B8A6] text-white'
                    : 'bg-white/95 text-[#0F2942] hover:bg-white'
                    }`}
                >
                  {isFeaturedRsvped ? 'RSVP’d ✓' : 'Quick RSVP'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* PDH Progress Summary */}
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/12 text-[#00A8E8] flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#172B3A]">2026 PDH Progress</p>
                <p className="text-[11px] text-[#718096]">
                  {user.pdhEarned} of {user.pdhGoal} hrs earned
                </p>
              </div>
            </div>
            <div className="w-24 shrink-0">
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00A8E8] to-[#14B8A6]"
                  style={{ width: `${Math.min(100, (user.pdhEarned / user.pdhGoal) * 100)}%` }}
                />
              </div>
              <p className="text-[10px] font-semibold text-[#123D78] text-right mt-1">
                {Math.round((user.pdhEarned / user.pdhGoal) * 100)}%
              </p>
            </div>
          </div>

          {/* Quick-Access Shortcuts (2 Rows) */}
          <div className="grid grid-cols-3 gap-2.5 py-0.5">
            {QUICK_SHORTCUTS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-2xl bg-white shadow-sm border border-slate-100 hover:border-[#00A8E8]/40 transition-colors cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-11 h-11 rounded-xl object-contain"
                />
                <span className="text-[11px] font-semibold text-[#172B3A] truncate w-full text-center">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Trending Technical Seminars */}
          <div>
            <SectionHeader
              title="Trending Seminars"
              actionLabel="See all"
              onAction={() => navigate('/events')}
            />
            <DragScroll className="flex gap-3 pb-1">
              {trendingEvents.map((event) => {
                const saved = bookmarkedEvents.includes(event.id)
                return (
                  <div
                    key={event.id}
                    onClick={() => navigate(`/events/${event.id}`)}
                    className="w-[228px] shrink-0 bg-white rounded-2xl p-2.5 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-28 rounded-xl overflow-hidden mb-2.5">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-white/95 rounded-lg px-2 py-1 text-center leading-tight shadow-sm">
                        <p className="text-xs font-extrabold text-[#172B3A]">{event.dayLabel}</p>
                        <p className="text-[9px] font-bold text-[#00A8E8]">{event.monthLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleBookmark(event.id)
                        }}
                        aria-label="Bookmark event"
                        className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center text-[#123D78] cursor-pointer"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-[#123D78]' : ''}`} />
                      </button>
                    </div>
                    <h3 className="text-[13px] font-bold text-[#172B3A] line-clamp-1">
                      {event.title}
                    </h3>
                    <div className="mt-2 mb-1.5">
                      <AvatarGroup avatars={AVATARS} extraCount={event.goingCount} />
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#718096]">
                      <MapPin className="w-3 h-3 text-[#00A8E8] shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>
                )
              })}
            </DragScroll>
          </div>

          {/* Upcoming Events List */}
          <div>
            <SectionHeader
              title="Upcoming Events"
              actionLabel="Calendar"
              onAction={() => navigate('/events')}
            />
            <div className="grid grid-cols-1 gap-3">
              {filteredEvents.slice(0, 4).map((event) => (
                <div
                  key={event.id}
                  onClick={() => navigate(`/events/${event.id}`)}
                  className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex items-center gap-3 cursor-pointer hover:border-[#00A8E8]/40 transition-colors"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold text-[#00A8E8] uppercase">
                        {event.dayLabel} {event.monthLabel}
                      </span>
                      <span className="text-[10px] text-[#718096]">• {event.county}</span>
                    </div>
                    <p className="text-xs font-bold text-[#172B3A] line-clamp-1">{event.title}</p>
                    <p className="text-[11px] text-[#718096] truncate mt-0.5">{event.venue}</p>
                  </div>
                  <span className="text-xs font-bold text-[#123D78] bg-[#EEF2FF] px-2.5 py-1 rounded-lg shrink-0">
                    {event.memberPrice}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
