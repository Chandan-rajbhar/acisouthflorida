import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { GraduationCap, Trophy, Calendar, Send } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import {
  UNIVERSITY_CHAPTERS,
  SCHOLARSHIPS,
  STUDENT_COMPETITIONS,
} from '../../data/studentsAndResources'
import { StatusBadge } from '../../components/cards/SharedUI'
import { useApp } from '../../context/AppContext'

export default function StudentsPage() {
  const [tab, setTab] = useState('chapters') // chapters | scholarships | competitions
  const [applyingFor, setApplyingFor] = useState(null)
  const { scholarshipApps, submitScholarshipApp } = useApp()
  const { register, handleSubmit, reset } = useForm()

  const onApply = (data) => {
    submitScholarshipApp({
      scholarshipTitle: applyingFor.title,
      university: data.university,
      gpa: data.gpa,
    })
    setApplyingFor(null)
    reset()
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="Student & Scholarship Portal"
        subtitle="FIU • UM • USF Chapters ($10/yr)"
      />

      <div className="bg-white px-4 py-2.5 border-b border-slate-100 shrink-0">
        <div className="max-w-2xl mx-auto grid grid-cols-3 gap-1.5 bg-[#F5F7FA] p-1 rounded-xl">
          {[
            { id: 'chapters', label: 'Chapters' },
            { id: 'scholarships', label: 'Scholarships' },
            { id: 'competitions', label: 'Competitions' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${tab === t.id ? 'bg-[#123D78] text-white shadow-sm' : 'text-[#718096]'
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {tab === 'chapters' &&
          UNIVERSITY_CHAPTERS.map((ch) => (
            <div
              key={ch.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
            >
              <div className="h-28 relative">
                <img src={ch.image} alt={ch.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/85 to-transparent p-3 flex items-end justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded-md bg-[#00A8E8] text-white text-[10px] font-bold">
                      {ch.abbr} Chapter
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1">{ch.name}</h3>
                  </div>
                  <span className="text-xs font-semibold text-white/90">{ch.membersCount} members</span>
                </div>
              </div>
              <div className="p-3.5 space-y-2">
                <p className="text-xs text-[#4A5568] leading-relaxed">{ch.announcement}</p>
                <div className="flex items-center justify-between text-[11px] text-[#718096] pt-1 border-t border-slate-100">
                  <span>Advisor: {ch.advisor}</span>
                  <span className="font-semibold text-[#123D78]">{ch.nextMeeting}</span>
                </div>
              </div>
            </div>
          ))}

        {tab === 'scholarships' && (
          <>
            {applyingFor ? (
              <form
                onSubmit={handleSubmit(onApply)}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#172B3A]">Apply: {applyingFor.title}</h3>
                  <button
                    type="button"
                    onClick={() => setApplyingFor(null)}
                    className="text-xs text-[#718096] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
                <select
                  {...register('university', { required: true })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs"
                >
                  <option value="FIU">Florida International University (FIU)</option>
                  <option value="UM">University of Miami (UM)</option>
                  <option value="USF">University of South Florida (USF)</option>
                </select>
                <input
                  type="text"
                  placeholder="Current GPA (e.g. 3.65)"
                  {...register('gpa', { required: true })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs"
                />
                <textarea
                  rows={3}
                  placeholder="Brief statement on your concrete engineering goals..."
                  {...register('statement', { required: true })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#123D78] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Application
                </button>
              </form>
            ) : (
              SCHOLARSHIPS.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#172B3A]">{s.title}</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl bg-[#14B8A6]/12 text-[#0D9488] text-xs font-extrabold shrink-0">
                      {s.amount}
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5568]">{s.eligibility}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[#718096]">Deadline: {s.deadline}</span>
                    <button
                      type="button"
                      onClick={() => setApplyingFor(s)}
                      className="px-3.5 py-2 rounded-xl bg-[#123D78] text-white text-xs font-bold cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Application Status Tracking */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#718096]">
                My Applications
              </h3>
              {scholarshipApps.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between gap-2 py-2 border-t border-slate-100 first:border-t-0"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B3A] truncate">{app.scholarshipTitle}</p>
                    <p className="text-[11px] text-[#718096]">
                      {app.university} • Submitted {app.submittedDate}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'competitions' &&
          STUDENT_COMPETITIONS.map((comp) => (
            <div
              key={comp.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#172B3A]">{comp.title}</p>
                  <p className="text-xs text-[#718096] flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3 text-[#00A8E8]" /> {comp.date} • {comp.host}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#123D78] bg-[#EEF2FF] px-2.5 py-1 rounded-lg shrink-0">
                {comp.teamSize}
              </span>
            </div>
          ))}
      </div>
    </div>
  )
}
