import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Check, Calendar, Award, GraduationCap, ChevronRight } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { useApp } from '../../context/AppContext'

export default function NotificationsPage() {
  const navigate = useNavigate()
  const { notifications, markAllNotificationsRead } = useApp()
  const [filter, setFilter] = useState('all') // all | unread

  const unreadCount = notifications.filter((n) => !n.read).length
  const list =
    filter === 'unread' ? notifications.filter((n) => !n.read) : notifications

  const getIconAndPath = (id) => {
    if (id === 'n1') return { Icon: Calendar, path: '/events/evt-1', bg: 'bg-[#00A8E8]/12 text-[#00A8E8]' }
    if (id === 'n2') return { Icon: Award, path: '/certifications', bg: 'bg-amber-500/12 text-amber-600' }
    return { Icon: GraduationCap, path: '/students', bg: 'bg-[#14B8A6]/12 text-[#14B8A6]' }
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="Notifications"
        subtitle={`${unreadCount} unread updates`}
      />

      {/* Filter Tabs + Mark all read */}
      <div className="bg-white px-4 py-2.5 border-b border-slate-100 shrink-0">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          <div className="inline-flex bg-[#F5F7FA] p-1 rounded-xl">
            {[
              { id: 'all', label: `All (${notifications.length})` },
              { id: 'unread', label: `Unread (${unreadCount})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filter === t.id ? 'bg-[#123D78] text-white shadow-sm' : 'text-[#718096]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="px-2.5 py-1.5 rounded-xl bg-[#EEF6FF] text-[#00A8E8] text-xs font-semibold flex items-center gap-1 cursor-pointer hover:bg-[#E0F0FF] shrink-0"
            >
              <Check className="w-3.5 h-3.5" /> Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notification List */}
      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {list.length === 0 ? (
          <div className="bg-[#F5F7FA] rounded-2xl p-8 text-center border border-slate-100">
            <Bell className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#172B3A]">You’re all caught up</p>
            <p className="text-xs text-[#718096] mt-1">No unread notifications right now.</p>
          </div>
        ) : (
          list.map((n) => {
            const { Icon, path, bg } = getIconAndPath(n.id)
            return (
              <div
                key={n.id}
                onClick={() => navigate(path)}
                className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-colors ${
                  n.read
                    ? 'bg-white border-slate-100 hover:bg-[#F5F7FA]'
                    : 'bg-[#EEF6FF] border-[#00A8E8]/25 hover:bg-[#E4F1FF]'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#172B3A] line-clamp-1">{n.title}</p>
                    <span className="text-[10px] text-[#718096] shrink-0">{n.time}</span>
                  </div>
                  <p className="text-xs text-[#4A5568] mt-1 leading-relaxed">{n.body}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0 mt-1" />
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
