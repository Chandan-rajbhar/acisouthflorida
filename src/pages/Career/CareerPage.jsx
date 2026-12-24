import React, { useState } from 'react'
import { Search, Bookmark, MapPin, Briefcase, Upload, CheckCircle2, Bell, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHeader from '../../components/layout/PageHeader'
import { JOBS } from '../../data/jobs'
import { useApp } from '../../context/AppContext'

const JOB_FILTERS = ['All', 'Full-time', 'Internship']
const COUNTIES = ['All', 'Miami-Dade', 'Broward', 'Palm Beach']

export default function CareerPage() {
  const { savedJobs, toggleSaveJob, appliedJobs, applyForJob, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [county, setCounty] = useState('All')
  const [selectedJob, setSelectedJob] = useState(null)
  const [resumeName, setResumeName] = useState('Alina_Alvarez_PE_Resume_2026.pdf')
  const [alertsOn, setAlertsOn] = useState(true)

  const filtered = JOBS.filter((j) => {
    if (typeFilter !== 'All' && j.type !== typeFilter) return false
    if (county !== 'All' && j.location !== county) return false
    if (
      query &&
      !j.title.toLowerCase().includes(query.toLowerCase()) &&
      !j.company.toLowerCase().includes(query.toLowerCase())
    ) {
      return false
    }
    return true
  })

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setResumeName(file.name)
      showToast(`Resume ready: ${file.name}`)
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white relative">
      <PageHeader
        title="Career Center"
        subtitle="South Florida concrete & civil jobs"
      />

      <div className="bg-white px-4 py-3 border-b border-slate-100 shrink-0 space-y-2.5">
        <div className="max-w-2xl mx-auto space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#718096] absolute left-3.5 top-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search structural, QA/QC, internships..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F7FA] text-xs focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setAlertsOn((v) => !v)
                showToast(alertsOn ? 'Job alerts paused' : 'Job alerts enabled')
              }}
              className={`px-2.5 py-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1 shrink-0 cursor-pointer ${
                alertsOn ? 'bg-[#14B8A6] text-white' : 'bg-[#F5F7FA] text-[#4A5568]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              {alertsOn ? 'Alerts On' : 'Alerts Off'}
            </button>
          </div>
          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <div className="flex gap-1.5">
              {JOB_FILTERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 cursor-pointer ${typeFilter === t ? 'bg-[#123D78] text-white' : 'bg-[#F5F7FA] text-[#4A5568]'
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {COUNTIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCounty(c)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold shrink-0 cursor-pointer ${county === c ? 'bg-[#00A8E8] text-white' : 'bg-slate-100 text-[#718096]'
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {filtered.map((job) => {
          const isSaved = savedJobs.includes(job.id)
          const isApplied = appliedJobs.includes(job.id)
          return (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5 cursor-pointer hover:border-[#00A8E8]/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-xl ${job.logoColor} text-white flex items-center justify-center font-bold text-sm shrink-0`}
                  >
                    {job.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#172B3A] truncate">{job.title}</h3>
                    <p className="text-xs text-[#00A8E8] font-medium truncate">{job.company}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSaveJob(job.id)
                  }}
                  aria-label="Save job"
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-[#123D78] cursor-pointer"
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#123D78]' : ''}`} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#718096]">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#00A8E8]" /> {job.city}
                </span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded-md bg-[#F5F7FA] text-[#4A5568] font-semibold">
                  {job.type}
                </span>
                <span className="font-bold text-[#14B8A6] ml-auto">{job.salary}</span>
              </div>

              {isApplied && (
                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#14B8A6]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Application submitted
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Job Details & One-Tap Apply Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJob(null)}
            className="absolute inset-0 z-50 bg-[#0F2942]/50 backdrop-blur-[2px] flex items-end @sm:items-center justify-center p-3"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85%] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#00A8E8]">
                    {selectedJob.category} • {selectedJob.type}
                  </span>
                  <h3 className="text-base font-bold text-[#172B3A] mt-0.5">{selectedJob.title}</h3>
                  <p className="text-xs text-[#718096]">
                    {selectedJob.company} • {selectedJob.city}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#4A5568]" />
                </button>
              </div>

              <div className="p-3 rounded-2xl bg-[#F5F7FA] flex items-center justify-between text-xs">
                <span className="text-[#718096]">Compensation</span>
                <span className="font-bold text-[#14B8A6]">{selectedJob.salary}</span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#172B3A] mb-1">Role Overview</h4>
                <p className="text-xs text-[#4A5568] leading-relaxed">{selectedJob.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#172B3A] mb-1.5">Key Requirements</h4>
                <ul className="space-y-1">
                  {selectedJob.requirements.map((req, idx) => (
                    <li key={idx} className="text-xs text-[#4A5568] flex items-start gap-1.5">
                      <span className="text-[#00A8E8] font-bold">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* One-tap Resume Upload */}
              <label className="flex items-center justify-between p-3 rounded-2xl border border-dashed border-[#00A8E8]/50 bg-[#EEF6FF]/60 cursor-pointer">
                <div className="flex items-center gap-2 min-w-0">
                  <Upload className="w-4 h-4 text-[#00A8E8] shrink-0" />
                  <span className="text-xs font-semibold text-[#172B3A] truncate">{resumeName}</span>
                </div>
                <span className="text-[11px] font-bold text-[#123D78] shrink-0 ml-2">Change</span>
                <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => {
                  applyForJob(selectedJob.id)
                  setSelectedJob(null)
                }}
                disabled={appliedJobs.includes(selectedJob.id)}
                className={`w-full py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer ${appliedJobs.includes(selectedJob.id)
                  ? 'bg-[#14B8A6] text-white'
                  : 'bg-[#123D78] hover:bg-[#0F2942] text-white'
                  }`}
              >
                <Briefcase className="w-4 h-4" />
                {appliedJobs.includes(selectedJob.id) ? 'Applied ✓' : 'One-Tap Apply Now'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
