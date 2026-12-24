import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import DeviceFrame from '../components/layout/DeviceFrame'
import GlobalHeader from '../components/layout/GlobalHeader'
import BottomNav from '../components/navigation/BottomNav'

import OnboardingPage from '../pages/Onboarding/OnboardingPage'
import HomePage from '../pages/Home/HomePage'
import EventsPage from '../pages/Events/EventsPage'
import EventDetailsPage from '../pages/Events/EventDetailsPage'
import MembershipPage from '../pages/Membership/MembershipPage'
import CertificationsPage from '../pages/Certifications/CertificationsPage'
import StudentsPage from '../pages/Students/StudentsPage'
import DirectoryPage from '../pages/Directory/DirectoryPage'
import MessagingPage from '../pages/Messaging/MessagingPage'
import CareerPage from '../pages/Career/CareerPage'
import ResourcesPage from '../pages/Resources/ResourcesPage'
import SponsorsPage from '../pages/Sponsors/SponsorsPage'
import ProfilePage from '../pages/Profile/ProfilePage'
import NotificationsPage from '../pages/Notifications/NotificationsPage'

export default function AppRoutes() {
  const { isAuthenticated, toast } = useApp()
  const location = useLocation()

  const showGlobalHeader =
    isAuthenticated && (location.pathname === '/' || location.pathname === '/events')

  const hideBottomNav =
    !isAuthenticated ||
    location.pathname.startsWith('/welcome') ||
    location.pathname.startsWith('/events/') ||
    location.pathname.startsWith('/messaging/')

  return (
    <DeviceFrame>
      {showGlobalHeader && <GlobalHeader />}
      {/* In-Frame Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            className="absolute top-3 left-4 right-4 z-50 pointer-events-none flex justify-center"
          >
            <div className="bg-[#0F2942] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/15 flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0.85, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex-1 min-h-0 flex flex-col overflow-hidden"
      >
        <Routes location={location}>
          <Route path="/welcome" element={<OnboardingPage />} />
          <Route
            path="/"
            element={isAuthenticated ? <HomePage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/events"
            element={isAuthenticated ? <EventsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/events/:id"
            element={isAuthenticated ? <EventDetailsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/membership"
            element={isAuthenticated ? <MembershipPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/certifications"
            element={isAuthenticated ? <CertificationsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/students"
            element={isAuthenticated ? <StudentsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/directory"
            element={isAuthenticated ? <DirectoryPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/messaging/:memberId"
            element={isAuthenticated ? <MessagingPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/career"
            element={isAuthenticated ? <CareerPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/resources"
            element={isAuthenticated ? <ResourcesPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/sponsors"
            element={isAuthenticated ? <SponsorsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/profile"
            element={isAuthenticated ? <ProfilePage /> : <Navigate to="/welcome" replace />}
          />
          <Route
            path="/notifications"
            element={isAuthenticated ? <NotificationsPage /> : <Navigate to="/welcome" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>

      {!hideBottomNav && <BottomNav />}
    </DeviceFrame>
  )
}
