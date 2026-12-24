import React from 'react'
import { ExternalLink, MapPin } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { SPONSORS } from '../../data/sponsors'

export default function SponsorsPage() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="Chapter Sponsors"
        subtitle="Supporting South Florida concrete excellence"
      />

      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {SPONSORS.map((sp) => (
          <div
            key={sp.id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${sp.color} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm`}
              >
                {sp.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#172B3A] truncate">{sp.name}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#123D78] text-[10px] font-bold shrink-0">
                    {sp.tier}
                  </span>
                </div>
                <p className="text-xs text-[#00A8E8] font-medium">{sp.category}</p>
              </div>
            </div>

            <p className="text-xs text-[#4A5568] leading-relaxed">{sp.summary}</p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-[#718096] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00A8E8]" /> {sp.location}
              </span>
              <a
                href={sp.website}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-[#123D78] hover:text-[#00A8E8] flex items-center gap-1"
              >
                Visit Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
