import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, MessageSquare, CreditCard, Phone, Mail, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHeader from '../../components/layout/PageHeader'
import SelectDropdown from '../../components/forms/SelectDropdown'
import { DIRECTORY_MEMBERS } from '../../data/members'
import { useApp } from '../../context/AppContext'

const PROFESSIONS = ['All', 'Civil Engineer', 'Contractor', 'Concrete Specialist']
const LOCATIONS = ['All', 'Miami-Dade', 'Broward', 'Palm Beach']

export default function DirectoryPage() {
  const navigate = useNavigate()
  const { exchangedCards, exchangeCard } = useApp()
  const [query, setQuery] = useState('')
  const [profession, setProfession] = useState('All')
  const [location, setLocation] = useState('All')
  const [selectedMember, setSelectedMember] = useState(null)

  const filtered = DIRECTORY_MEMBERS.filter((m) => {
    if (profession !== 'All' && m.profession !== profession) return false
    if (location !== 'All' && m.location !== location) return false
    if (
      query &&
      !m.name.toLowerCase().includes(query.toLowerCase()) &&
      !m.company.toLowerCase().includes(query.toLowerCase()) &&
      !m.specialty.toLowerCase().includes(query.toLowerCase())
    ) {
      return false
    }
    return true
  })

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white relative">
      <PageHeader
        title="Industry Directory"
        subtitle="South Florida concrete & engineering network"
      />

      {/* Search & Filters */}
      <div className="bg-white px-4 py-3 border-b border-slate-100 shrink-0 space-y-2.5">
        <div className="max-w-2xl mx-auto space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#718096] absolute left-3.5 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search engineers, contractors, firms..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F7FA] text-xs text-[#172B3A] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <SelectDropdown
              label="Role"
              value={profession}
              options={PROFESSIONS}
              onChange={setProfession}
            />
            <SelectDropdown
              label="Area"
              value={location}
              options={LOCATIONS}
              onChange={setLocation}
              align="right"
            />
          </div>
        </div>
      </div>

      {/* Member Cards */}
      <div className="flex-1 min-h-0 app-scroll p-4 pb-5 max-w-2xl mx-auto w-full space-y-3">
        {filtered.map((member) => {
          const shared = exchangedCards.includes(member.id)
          return (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex items-center gap-3 cursor-pointer hover:border-[#00A8E8]/40 transition-colors"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-13 h-13 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#172B3A] truncate">{member.name}</p>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#123D78] shrink-0">
                    {member.category}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#00A8E8] truncate">{member.company}</p>
                <div className="flex items-center gap-2 text-[11px] text-[#718096] mt-1">
                  <span className="flex items-center gap-0.5">
                    <MapPin className="w-3 h-3" /> {member.location}
                  </span>
                  <span>•</span>
                  <span className="truncate">{member.specialty}</span>
                </div>
              </div>
              {shared && (
                <span className="w-2 h-2 rounded-full bg-[#14B8A6] shrink-0" title="Card exchanged" />
              )}
            </div>
          )
        })}
      </div>

      {/* Member Detail & Business Card Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="absolute inset-0 z-50 bg-[#0F2942]/50 backdrop-blur-[2px] flex items-end @sm:items-center justify-center p-3"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedMember.avatar}
                    alt={selectedMember.name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />
                  <div>
                    <h3 className="text-base font-bold text-[#172B3A]">{selectedMember.name}</h3>
                    <p className="text-xs font-semibold text-[#00A8E8]">{selectedMember.profession}</p>
                    <p className="text-xs text-[#718096]">{selectedMember.company}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#4A5568]" />
                </button>
              </div>

              <div className="bg-[#F5F7FA] rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#4A5568]">
                  <MapPin className="w-4 h-4 text-[#123D78]" />
                  <span>{selectedMember.location}, South Florida</span>
                </div>
                <div className="flex items-center gap-2 text-[#4A5568]">
                  <Phone className="w-4 h-4 text-[#123D78]" />
                  <span>{selectedMember.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4A5568]">
                  <Mail className="w-4 h-4 text-[#123D78]" />
                  <span>{selectedMember.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => exchangeCard(selectedMember.id, selectedMember.name)}
                  className="py-3 rounded-2xl bg-[#EEF2FF] text-[#123D78] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  {exchangedCards.includes(selectedMember.id) ? 'Card Shared ✓' : 'Exchange Card'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedMember.id
                    setSelectedMember(null)
                    navigate(`/messaging/${id}`)
                  }}
                  className="py-3 rounded-2xl bg-[#123D78] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Message
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
