import React from 'react'

export function AvatarGroup({ avatars = [], extraCount = 0, dark = false }) {
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {avatars.slice(0, 3).map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt="Attendee"
            className={`w-6 h-6 rounded-full object-cover border-2 ${
              dark ? 'border-[#123D78]' : 'border-white'
            }`}
          />
        ))}
      </div>
      {extraCount > 0 && (
        <span
          className={`ml-2 text-xs font-semibold ${
            dark ? 'text-white/90' : 'text-[#123D78]'
          }`}
        >
          +{extraCount} Going
        </span>
      )}
    </div>
  )
}

export function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-[16px] font-bold text-[#172B3A] tracking-tight">{title}</h2>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="text-xs font-semibold text-[#718096] hover:text-[#123D78] transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export function StatusBadge({ status }) {
  const styles = {
    Active: 'bg-[#14B8A6]/12 text-[#0D9488] border-[#14B8A6]/25',
    'Expiring Soon': 'bg-amber-500/12 text-amber-700 border-amber-500/25',
    Expired: 'bg-rose-500/12 text-rose-700 border-rose-500/25',
    'Under Review': 'bg-[#00A8E8]/12 text-[#0284C7] border-[#00A8E8]/25',
    Submitted: 'bg-[#123D78]/10 text-[#123D78] border-[#123D78]/20',
    Approved: 'bg-[#14B8A6]/12 text-[#0D9488] border-[#14B8A6]/25',
  }
  const cls = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cls}`}
    >
      {status}
    </span>
  )
}
