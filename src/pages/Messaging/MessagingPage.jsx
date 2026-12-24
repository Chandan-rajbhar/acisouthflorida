import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Send } from 'lucide-react'
import PageHeader from '../../components/layout/PageHeader'
import { DIRECTORY_MEMBERS } from '../../data/members'
import { useApp } from '../../context/AppContext'

export default function MessagingPage() {
  const { memberId } = useParams()
  const member = DIRECTORY_MEMBERS.find((m) => m.id === memberId) || DIRECTORY_MEMBERS[0]
  const { messages, sendMessage } = useApp()
  const [text, setText] = useState('')

  const thread = messages[member.id] || []

  const handleSend = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    sendMessage(member.id, text)
    setText('')
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <PageHeader title={member.name} subtitle={member.company} />

      <div className="flex-1 app-scroll p-4 space-y-3 max-w-2xl mx-auto w-full">
        {thread.length === 0 ? (
          <div className="text-center py-10 text-xs text-[#718096]">
            Start a direct conversation with {member.name}.
          </div>
        ) : (
          thread.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${msg.sender === 'me'
                  ? 'bg-[#123D78] text-white rounded-br-sm'
                  : 'bg-white text-[#172B3A] rounded-bl-sm border border-slate-100'
                  }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-[#718096] mt-1 px-1">{msg.time}</span>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSend}
        className="shrink-0 bg-white border-t border-slate-100 p-3 flex items-center gap-2"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message..."
          className="flex-1 px-4 py-2.5 rounded-2xl bg-[#F5F7FA] text-xs text-[#172B3A] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-10 h-10 rounded-2xl bg-[#00A8E8] text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#0096D1]"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}
