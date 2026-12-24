import React, { useState } from 'react'
import { Award, AlertTriangle, Calendar, BookOpen, CheckCircle2, MapPin } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { CERTIFICATIONS, UPCOMING_EXAMS } from '../../data/certifications'
import { StatusBadge } from '../../components/cards/SharedUI'
import { useApp } from '../../context/AppContext'
import { downloadTextFile } from '../../utils/downloadHelper'

export default function CertificationsPage() {
  const [tab, setTab] = useState('wallet') // wallet | exams | guides
  const { registeredExams, registerExam, showToast } = useApp()

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="ACI Certifications"
        subtitle="Credentials, exams & study guides"
      />

      {/* Tabs */}
      <div className="bg-white px-4 py-2.5 border-b border-slate-100 shrink-0">
        <div className="max-w-2xl mx-auto grid grid-cols-3 gap-1.5 bg-[#F5F7FA] p-1 rounded-xl">
          {[
            { id: 'wallet', label: 'My Wallet' },
            { id: 'exams', label: 'Exams' },
            { id: 'guides', label: 'Study Guides' },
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
        {tab === 'wallet' && (
          <>
            {/* Expiry Alert Banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-900">Renewal Reminder</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Concrete Construction Special Inspector expires May 10, 2026. Reserve a renewal session in Exams.
                </p>
              </div>
            </div>

            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/12 text-[#00A8E8] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#172B3A] leading-snug">{cert.title}</p>
                      <p className="text-[11px] text-[#718096]">{cert.id} • {cert.category}</p>
                    </div>
                  </div>
                  <StatusBadge status={cert.status} />
                </div>

                <p className="text-xs text-[#4A5568] leading-relaxed">{cert.description}</p>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                  <div>
                    <span className="text-[#718096]">Issued: </span>
                    <span className="font-semibold text-[#172B3A]">{cert.issueDate}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#718096]">Expires: </span>
                    <span className="font-semibold text-[#172B3A]">{cert.expiryDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === 'exams' &&
          UPCOMING_EXAMS.map((exam) => {
            const registered = registeredExams.includes(exam.id)
            return (
              <div
                key={exam.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#172B3A]">{exam.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-[#718096] mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#00A8E8]" /> {exam.date}
                      </span>
                      <span className="text-[#14B8A6] font-semibold">{exam.seatsLeft} seats left</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-[#EEF2FF] text-[#123D78] text-xs font-bold">
                    {exam.fee}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#4A5568]">
                  <MapPin className="w-3.5 h-3.5 text-[#00A8E8] shrink-0" />
                  <span>{exam.location}</span>
                </div>
                <button
                  type="button"
                  onClick={() => registerExam(exam.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${registered
                    ? 'bg-[#14B8A6] text-white'
                    : 'bg-[#123D78] hover:bg-[#0F2942] text-white'
                    }`}
                >
                  {registered ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Exam Registered
                    </>
                  ) : (
                    'Register for Exam'
                  )}
                </button>
              </div>
            )
          })}

        {tab === 'guides' &&
          UPCOMING_EXAMS.map((exam) => (
            <div
              key={exam.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/12 text-[#14B8A6] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#172B3A] truncate">{exam.guideTitle}</p>
                  <p className="text-[11px] text-[#718096] truncate">Prep for {exam.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile(
                    `${exam.id}-study-summary.txt`,
                    `ACI South Florida Study Guide Summary\nExam: ${exam.title}\nWorkbook: ${exam.guideTitle}\nDate: ${exam.date}`
                  )
                  showToast('Study summary downloaded')
                }}
                className="px-3 py-2 rounded-xl bg-[#F5F7FA] hover:bg-[#EEF2FF] text-[#123D78] text-xs font-bold shrink-0 cursor-pointer"
              >
                Download
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}
