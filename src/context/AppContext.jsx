import React, { createContext, useContext, useState, useCallback } from 'react'
import { CURRENT_MEMBER } from '../data/members'

const AppContext = createContext(null)

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Event Reminder: Coastal Concrete Seminar',
    body: 'Coral Gables Country Club • April 14 at 5:30 PM (2.0 PDH)',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'Certification Renewal Alert',
    body: 'Concrete Construction Special Inspector expires May 10, 2026.',
    time: '1d ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'New Scholarship Application Window',
    body: 'Undergraduate Concrete Scholarship ($3,500) now accepting submissions.',
    time: '3d ago',
    read: true,
  },
]

const INITIAL_MESSAGES = {
  'mem-1': [
    {
      id: 'm1',
      sender: 'them',
      text: 'Hi Alina! Looking forward to seeing you at the Coral Gables ACI 318 seminar.',
      time: '10:15 AM',
    },
    {
      id: 'm2',
      sender: 'me',
      text: 'Thanks Dr. Mendoza! Will you be covering the new Exposure Class C2 updates?',
      time: '10:18 AM',
    },
  ],
  'mem-2': [
    {
      id: 'm3',
      sender: 'them',
      text: 'We just wrapped up a milestone inspection in Fort Lauderdale. Happy to share notes.',
      time: 'Yesterday',
    },
  ],
}

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [user, setUser] = useState(CURRENT_MEMBER)
  const [rsvpedEvents, setRsvpedEvents] = useState(['evt-5'])
  const [bookmarkedEvents, setBookmarkedEvents] = useState(['evt-1'])
  const [savedJobs, setSavedJobs] = useState(['job-1'])
  const [appliedJobs, setAppliedJobs] = useState([])
  const [registeredExams, setRegisteredExams] = useState([])
  const [scholarshipApps, setScholarshipApps] = useState([
    {
      id: 'app-1',
      scholarshipTitle: 'ACI South Florida Undergraduate Concrete Scholarship',
      university: 'FIU',
      submittedDate: '2026-04-02',
      status: 'Under Review',
    },
  ])
  const [exchangedCards, setExchangedCards] = useState(['mem-1'])
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2600 ? null : prev))
    }, 2800)
  }, [])

  const login = useCallback(
    (overrides = {}) => {
      setUser((prev) => ({ ...prev, ...overrides }))
      setIsAuthenticated(true)
      showToast('Welcome to ACI South Florida')
    },
    [showToast]
  )

  const logout = useCallback(() => {
    setIsAuthenticated(false)
  }, [])

  const updateUser = useCallback(
    (updates) => {
      setUser((prev) => ({ ...prev, ...updates }))
      showToast('Profile updated')
    },
    [showToast]
  )

  const toggleRsvp = useCallback(
    (eventId) => {
      setRsvpedEvents((prev) => {
        const exists = prev.includes(eventId)
        showToast(exists ? 'RSVP cancelled' : 'RSVP confirmed! Ticket added to Profile')
        return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId]
      })
    },
    [showToast]
  )

  const toggleBookmark = useCallback((eventId) => {
    setBookmarkedEvents((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    )
  }, [])

  const toggleSaveJob = useCallback(
    (jobId) => {
      setSavedJobs((prev) => {
        const exists = prev.includes(jobId)
        showToast(exists ? 'Removed from saved jobs' : 'Job saved')
        return exists ? prev.filter((id) => id !== jobId) : [...prev, jobId]
      })
    },
    [showToast]
  )

  const applyForJob = useCallback(
    (jobId) => {
      setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]))
      showToast('Application & resume submitted')
    },
    [showToast]
  )

  const registerExam = useCallback(
    (examId) => {
      setRegisteredExams((prev) => (prev.includes(examId) ? prev : [...prev, examId]))
      showToast('Exam seat reserved')
    },
    [showToast]
  )

  const submitScholarshipApp = useCallback(
    (app) => {
      setScholarshipApps((prev) => [
        {
          id: `app-${Date.now()}`,
          submittedDate: '2026-04-08',
          status: 'Submitted',
          ...app,
        },
        ...prev,
      ])
      showToast('Scholarship application submitted')
    },
    [showToast]
  )

  const exchangeCard = useCallback(
    (memberId, memberName) => {
      setExchangedCards((prev) => (prev.includes(memberId) ? prev : [...prev, memberId]))
      showToast(`Digital card shared with ${memberName}`)
    },
    [showToast]
  )

  const sendMessage = useCallback((memberId, text) => {
    if (!text.trim()) return
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages((prev) => ({
      ...prev,
      [memberId]: [
        ...(prev[memberId] || []),
        { id: `msg-${Date.now()}`, sender: 'me', text: text.trim(), time: now },
      ],
    }))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    showToast('All notifications marked read')
  }, [showToast])

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout,
        updateUser,
        rsvpedEvents,
        toggleRsvp,
        bookmarkedEvents,
        toggleBookmark,
        savedJobs,
        toggleSaveJob,
        appliedJobs,
        applyForJob,
        registeredExams,
        registerExam,
        scholarshipApps,
        submitScholarshipApp,
        exchangedCards,
        exchangeCard,
        messages,
        sendMessage,
        notifications,
        markAllNotificationsRead,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
