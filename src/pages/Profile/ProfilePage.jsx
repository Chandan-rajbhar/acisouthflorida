import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CreditCard,
  Award,
  CalendarCheck,
  Briefcase,
  Settings,
  LogOut,
  Edit3,
  ChevronRight,
  Check,
  LayoutGrid,
} from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts'
import { useApp } from '../../context/AppContext'
import { EVENTS } from '../../data/events'
import { CERTIFICATIONS } from '../../data/certifications'
import PageHeader from '../../components/layout/PageHeader'
import QuickMenuModal from '../../components/modals/QuickMenuModal'

const PDH_CHART_DATA = [
  { month: 'Jan', hours: 2.0 },
  { month: 'Feb', hours: 4.0 },
  { month: 'Mar', hours: 3.5 },
  { month: 'Apr', hours: 5.0 },
  { month: 'May', hours: 2.0 },
  { month: 'Jun', hours: 2.0 },
]

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, updateUser, rsvpedEvents, savedJobs, logout } = useApp()
  const [editing, setEditing] = useState(false)
  const [hubOpen, setHubOpen] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    role: user.role,
    company: user.company,
    location: user.location,
  })

  const saveProfile = () => {
    updateUser({
      ...form,
      firstName: form.name.split(' ')[0] || user.firstName,
    })
    setEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/welcome')
  }

  const registeredList = EVENTS.filter((e) => rsvpedEvents.includes(e.id))

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white relative">
      <PageHeader title="Profile" subtitle={user.category} />

      <div className="flex-1 min-h-0 app-scroll bg-white pb-5">
        {/* Navy Profile Header */}
        <div className="bg-gradient-to-b from-[#0F2942] to-[#123D78] text-white px-4 pt-3 pb-8 rounded-b-[28px]">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-md shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-lg font-extrabold truncate">{user.name}</h1>
                <p className="text-xs text-[#00A8E8] font-semibold truncate">{user.role}</p>
                <p className="text-xs text-white/75 truncate">{user.company}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setHubOpen(true)}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                aria-label="Open Chapter Hub"
                title="Chapter Hub"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setEditing((v) => !v)}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                aria-label="Edit profile"
                title="Edit profile"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4 max-w-2xl mx-auto space-y-4">
          {/* Inline Profile Editor */}
          {editing && (
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#172B3A]">Edit Profile</h2>
                <button
                  type="button"
                  onClick={saveProfile}
                  className="px-3 py-1.5 rounded-xl bg-[#14B8A6] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> Save
                </button>
              </div>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full Name"
                className="w-full px-3 py-2 rounded-xl bg-[#F5F7FA] text-xs border border-slate-200"
              />
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="Role"
                className="w-full px-3 py-2 rounded-xl bg-[#F5F7FA] text-xs border border-slate-200"
              />
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Company"
                className="w-full px-3 py-2 rounded-xl bg-[#F5F7FA] text-xs border border-slate-200"
              />
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-slate-100">
              <p className="text-lg font-extrabold text-[#123D78]">{user.pdhEarned}</p>
              <p className="text-[10px] font-semibold text-[#718096]">PDH Earned</p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-slate-100">
              <p className="text-lg font-extrabold text-[#00A8E8]">{registeredList.length}</p>
              <p className="text-[10px] font-semibold text-[#718096]">Events</p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-slate-100">
              <p className="text-lg font-extrabold text-[#14B8A6]">{CERTIFICATIONS.length}</p>
              <p className="text-[10px] font-semibold text-[#718096]">Certifications</p>
            </div>
          </div>

          {/* PDH History Chart (Recharts) */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-[#172B3A]">PDH History (2026)</h2>
              <span className="text-xs font-semibold text-[#14B8A6]">Goal: {user.pdhGoal} hrs</span>
            </div>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PDH_CHART_DATA}>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#718096' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: 'none',
                      boxShadow: '0 8px 20px rgba(15,41,66,0.12)',
                      fontSize: '11px',
                    }}
                  />
                  <Bar dataKey="hours" fill="#00A8E8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Menu Links */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 divide-y divide-slate-100">
            {[
              {
                label: 'Digital Membership Card',
                sub: user.id,
                icon: CreditCard,
                onClick: () => navigate('/membership'),
              },
              {
                label: 'Event Registration History',
                sub: `${registeredList.length} registered seminars`,
                icon: CalendarCheck,
                onClick: () => navigate('/events'),
              },
              {
                label: 'Certification Records',
                sub: '1 expiring soon • View wallet',
                icon: Award,
                onClick: () => navigate('/certifications'),
              },
              {
                label: 'Saved Engineering Jobs',
                sub: `${savedJobs.length} saved positions`,
                icon: Briefcase,
                onClick: () => navigate('/career'),
              },
              {
                label: 'Resources & Sponsors',
                sub: 'ACI 318/562 guides & partners',
                icon: Settings,
                onClick: () => navigate('/resources'),
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between p-3.5 hover:bg-[#F5F7FA] transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#123D78] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#172B3A]">{item.label}</p>
                      <p className="text-[11px] text-[#718096] truncate">{item.sub}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718096] shrink-0" />
                </button>
              )
            })}
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-3.5 rounded-2xl bg-white border border-rose-200 text-rose-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out of Chapter Portal
          </button>
        </div>
      </div>

      <QuickMenuModal open={hubOpen} onClose={() => setHubOpen(false)} />
    </div>
  )
}
