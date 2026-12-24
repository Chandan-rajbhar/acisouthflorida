import React, { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { ShieldCheck, CheckCircle2, Sparkles, Share2, CalendarCheck } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { useApp } from '../../context/AppContext'
import aciLogo from '../../assets/aci-logo.png'

export default function MembershipPage() {
  const { user, showToast } = useApp()
  const [checkedIn, setCheckedIn] = useState(false)

  const qrPayload = JSON.stringify({
    org: 'ACI South Florida',
    memberId: user.id,
    name: user.name,
    category: user.category,
    validUntil: user.validUntil,
  })

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader
        title="Digital Membership ID"
        subtitle="ACI South Florida Chapter"
      />

      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-4">
        {/* Digital Membership Card */}
        <div className="rounded-[28px] overflow-hidden shadow-[0_18px_40px_rgba(15,41,66,0.22)] bg-gradient-to-br from-[#0F2942] via-[#123D78] to-[#1a4d94] text-white p-5 relative">
          <div className="flex items-start justify-between mb-5">
            <img
              src={aciLogo}
              alt="ACI South Florida Chapter"
              className="h-11 w-auto object-contain drop-shadow-[0_0_1.5px_rgba(255,255,255,0.65)]"
            />
            <span className="px-2.5 py-1 rounded-full bg-[#14B8A6]/20 border border-[#14B8A6]/40 text-[#5EEAD4] text-[11px] font-semibold">
              Active
            </span>
          </div>

          <div className="flex items-center gap-3.5 mb-5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-md"
            />
            <div className="min-w-0">
              <p className="text-base font-bold truncate">{user.name}</p>
              <p className="text-xs text-[#00A8E8] font-semibold">{user.category}</p>
              <p className="text-xs text-white/75 truncate mt-0.5">{user.company}</p>
            </div>
          </div>

          {/* Scannable QR Code Container */}
          <div className="bg-white rounded-2xl p-4 flex flex-col items-center text-center text-[#172B3A]">
            <QRCodeSVG
              value={qrPayload}
              size={156}
              bgColor="#FFFFFF"
              fgColor="#0F2942"
              level="M"
            />
            <p className="text-xs font-bold text-[#0F2942] mt-3 tracking-wider">{user.id}</p>
            <p className="text-[11px] text-[#718096]">Scan at seminar check-in desk for instant PDH tracking</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/15 text-xs">
            <div>
              <p className="text-white/60 text-[10px] uppercase">Valid Through</p>
              <p className="font-semibold">{user.validUntil}</p>
            </div>
            <div className="text-right">
              <p className="text-white/60 text-[10px] uppercase">Member Since</p>
              <p className="font-semibold">{user.memberSince}</p>
            </div>
          </div>
        </div>

        {/* Event Check-in Simulation & Share */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setCheckedIn(true)
              showToast('Checked in! 2.0 PDH queued for tonight’s seminar')
            }}
            className={`py-3 px-3 rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer ${
              checkedIn
                ? 'bg-[#14B8A6] text-white'
                : 'bg-white text-[#123D78] border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            {checkedIn ? 'Checked In ✓' : 'Test Event Check-In'}
          </button>

          <button
            type="button"
            onClick={() => showToast('Membership card link copied')}
            className="py-3 px-3 rounded-2xl bg-white text-[#172B3A] border border-slate-200 font-semibold text-xs flex items-center justify-center gap-2 shadow-sm hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-[#00A8E8]" />
            Share Card
          </button>
        </div>

        {/* Membership Benefits Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
            <h3 className="text-sm font-bold text-[#172B3A]">Chapter Member Privileges</h3>
          </div>
          {[
            'Discounted dinner meetings & technical workshops',
            'Automatic Florida PE PDH certificate generation',
            'Priority ACI certification exam seat reservations',
            'Full access to South Florida Industry Directory',
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-[#4A5568]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
