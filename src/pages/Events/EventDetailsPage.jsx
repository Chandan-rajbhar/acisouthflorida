import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  MapPin,
  Download,
  CheckCircle2,
  Award,
  Share2,
} from 'lucide-react'
import { EVENTS, AVATARS } from '../../data/events'
import { useApp } from '../../context/AppContext'
import { AvatarGroup } from '../../components/cards/SharedUI'
import { downloadPdhCertificate } from '../../utils/downloadHelper'

export default function EventDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    user,
    rsvpedEvents,
    toggleRsvp,
    bookmarkedEvents,
    toggleBookmark,
    showToast,
  } = useApp()

  const event = EVENTS.find((e) => e.id === id) || EVENTS[0]
  const isRsvped = rsvpedEvents.includes(event.id)
  const isBookmarked = bookmarkedEvents.includes(event.id)

  const handleDownloadCert = () => {
    downloadPdhCertificate(user, event)
    showToast('PDH Certificate downloaded')
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white">
      <div className="flex-1 min-h-0 app-scroll pb-5">
        {/* Full-bleed Top Cover Image (Reference Screen 2) */}
        <div className="relative h-56 w-full">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/30" />

          {/* Overlaid Navigation */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Back"
              className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-white drop-shadow-sm">Event Details</span>
            <button
              type="button"
              onClick={() => toggleBookmark(event.id)}
              aria-label="Bookmark"
              className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 cursor-pointer"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Floating White Title Card */}
        <div className="px-4 max-w-2xl mx-auto">
          <div className="-mt-9 relative z-10 bg-white rounded-2xl p-4 shadow-[0_10px_28px_rgba(15,41,66,0.12)] border border-slate-100 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00A8E8]">
                {event.category}
              </span>
              <h1 className="text-[16px] font-extrabold text-[#172B3A] leading-snug mt-0.5">
                {event.title}
              </h1>
            </div>
            <div className="shrink-0 px-3 py-2 rounded-xl bg-[#EEF2FF] text-[#123D78] font-extrabold text-sm">
              {event.memberPrice}
            </div>
          </div>

          {/* Attendees & Invite Row */}
          <div className="flex items-center justify-between py-4 border-b border-slate-100">
            <AvatarGroup avatars={AVATARS} extraCount={event.goingCount} />
            <button
              type="button"
              onClick={() => showToast('Event invite link copied')}
              className="px-4 py-1.5 rounded-xl bg-[#123D78] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-[#0F2942]"
            >
              <Share2 className="w-3.5 h-3.5" />
              Invite
            </button>
          </div>

          {/* Date & Venue 2-Column Info */}
          <div className="grid grid-cols-2 gap-3 py-4">
            <div className="flex items-start gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#123D78] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#172B3A]">
                  {event.dayLabel} {event.monthLabel} 2026
                </p>
                <p className="text-[11px] text-[#718096] mt-0.5">{event.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#123D78] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#172B3A] truncate">{event.venue}</p>
                <p className="text-[11px] text-[#718096] mt-0.5 truncate">{event.county}, FL</p>
              </div>
            </div>
          </div>

          {/* Map Preview Card */}
          <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200/80 p-3.5 mb-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#172B3A]">{event.venue}</p>
                <p className="text-[11px] text-[#718096] truncate">{event.address}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#123D78] text-white flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* About Event */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <h2 className="text-sm font-bold text-[#172B3A]">About Event</h2>
              {event.pdh > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#14B8A6]/12 text-[#0D9488] text-[11px] font-bold">
                  <Award className="w-3 h-3" /> {event.pdh.toFixed(1)} PDH Credits
                </span>
              )}
            </div>
            <p className="text-xs text-[#4A5568] leading-relaxed">{event.description}</p>
          </div>

          {/* Speaker Profile */}
          <div className="bg-[#F5F7FA] rounded-2xl p-3.5 border border-slate-100 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#718096]">
              Featured Speaker
            </p>
            <div className="flex items-center gap-3">
              <img
                src={event.speaker.avatar}
                alt={event.speaker.name}
                className="w-11 h-11 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#172B3A] truncate">{event.speaker.name}</p>
                <p className="text-[11px] text-[#00A8E8] font-medium truncate">
                  {event.speaker.role}
                </p>
              </div>
            </div>
            <p className="text-[11px] text-[#4A5568] leading-relaxed">{event.speaker.bio}</p>
          </div>

          {/* PDH Certificate Download if Registered or Past */}
          {(isRsvped || event.status === 'past') && event.pdh > 0 && (
            <button
              type="button"
              onClick={handleDownloadCert}
              className="mt-4 w-full py-3 rounded-2xl bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-[#0D9488] font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#14B8A6]/20 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PDH Certificate ({event.pdh.toFixed(1)} hrs)
            </button>
          )}
        </div>
      </div>

      {/* Sticky Bottom RSVP Bar */}
      <div className="shrink-0 bg-white border-t border-slate-100 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] text-[#718096]">Member Ticket</p>
          <p className="text-base font-extrabold text-[#172B3A]">
            {event.memberPrice}{' '}
            <span className="text-xs font-normal text-[#718096] line-through">{event.price}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => toggleRsvp(event.id)}
          className={`flex-1 max-w-[220px] py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer ${
            isRsvped
              ? 'bg-[#14B8A6] text-white'
              : 'bg-[#123D78] hover:bg-[#0F2942] text-white'
          }`}
        >
          {isRsvped ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Booking Confirmed
            </>
          ) : (
            'RSVP / Register Now'
          )}
        </button>
      </div>
    </div>
  )
}
