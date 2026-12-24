import React, { useState } from 'react'
import { BookOpen, Download, FileText } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import DragScroll from '../../components/layout/DragScroll'
import { TECHNICAL_RESOURCES } from '../../data/studentsAndResources'
import { downloadTextFile } from '../../utils/downloadHelper'
import { useApp } from '../../context/AppContext'

const CATEGORIES = ['All', 'Standards Guide', 'Chapter Newsletter', 'Technical Reference']

export default function ResourcesPage() {
  const [cat, setCat] = useState('All')
  const { showToast } = useApp()

  const filtered = TECHNICAL_RESOURCES.filter((r) => cat === 'All' || r.category === cat)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="Technical Resources"
        subtitle="ACI 318, ACI 562 summaries & newsletters"
      />

      <div className="bg-white px-4 py-2.5 border-b border-slate-100 shrink-0">
        <DragScroll className="max-w-2xl mx-auto flex gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 cursor-pointer ${cat === c ? 'bg-[#123D78] text-white' : 'bg-[#F5F7FA] text-[#4A5568]'
                }`}
            >
              {c}
            </button>
          ))}
        </DragScroll>
      </div>

      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {filtered.map((res) => (
          <div
            key={res.id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/12 text-[#00A8E8] flex items-center justify-center shrink-0">
                  {res.category === 'Chapter Newsletter' ? (
                    <FileText className="w-5 h-5" />
                  ) : (
                    <BookOpen className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#14B8A6]">{res.code}</span>
                  <h3 className="text-sm font-bold text-[#172B3A] leading-snug">{res.title}</h3>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#4A5568] leading-relaxed">{res.summary}</p>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-[#718096]">
                {res.updated} • {res.size}
              </span>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile(
                    `${res.id}-summary.txt`,
                    `${res.title}\n${res.code} (${res.updated})\n\n${res.summary}\n\nNote: High-level chapter reference summary.`
                  )
                  showToast('Document downloaded')
                }}
                className="px-3 py-1.5 rounded-xl bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#123D78] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
