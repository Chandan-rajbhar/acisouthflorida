import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { ShieldCheck, Building2, GraduationCap, ArrowRight, CheckCircle2, Mail, Lock, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import aciLogo from '../../assets/aci-logo.png'

const TIERS = [
  {
    id: 'Professional Member',
    title: 'Professional',
    price: '$145/yr',
    desc: 'Licensed PEs, engineers & concrete specialists',
    icon: ShieldCheck,
  },
  {
    id: 'Corporate Member',
    title: 'Corporate',
    price: '$450/yr',
    desc: 'Firms, ready-mix suppliers & contractors (5 seats)',
    icon: Building2,
  },
  {
    id: 'Student Member',
    title: 'Student',
    price: '$10/yr',
    desc: 'FIU, UM, USF & local engineering students',
    icon: GraduationCap,
  },
]

export default function OnboardingPage() {
  const [mode, setMode] = useState('welcome') // welcome | login | register | forgot | setup
  const [selectedTier, setSelectedTier] = useState('Professional Member')
  const { login, showToast } = useApp()
  const navigate = useNavigate()
  const { register, handleSubmit, reset } = useForm()

  const onLogin = (data) => {
    login({ email: data.email || 'alina.alvarez@coastalstruct.com' })
    navigate('/')
  }

  const onRegister = (data) => {
    login({
      name: data.fullName || 'Alina Alvarez, PE',
      firstName: (data.fullName || 'Alina').split(' ')[0],
      email: data.email || 'member@acisouthflorida.org',
      category: selectedTier,
      company: data.company || 'South Florida Engineering',
    })
    setMode('setup')
  }

  const onSetupComplete = (data) => {
    login({
      role: data.role || 'Structural Engineer',
      location: data.county || 'Miami-Dade, FL',
    })
    navigate('/')
  }

  const onForgot = (data) => {
    showToast(`Reset link sent to ${data.email || 'your email'}`)
    setMode('login')
    reset()
  }

  return (
    <div className="flex-1 app-scroll bg-gradient-to-b from-[#0F2942] via-[#123D78] to-[#1a346e] text-white flex flex-col">
      {mode === 'welcome' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col justify-between p-6"
        >
          <div className="pt-4">
            <img
              src={aciLogo}
              alt="ACI South Florida Chapter"
              className="h-14 w-auto object-contain mb-4 drop-shadow-[0_0_2px_rgba(255,255,255,0.65)]"
            />
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight">
              <span className="text-[#00A8E8]">ACI</span> South Florida
            </h1>
            <p className="text-sm text-white/80 mt-3 leading-relaxed">
              Your unified chapter companion for technical seminars, PDH certificates, ACI certifications, student scholarships, and industry networking.
            </p>
          </div>

          <div className="my-6 rounded-3xl overflow-hidden shadow-2xl border border-white/15 relative h-52">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80"
              alt="Concrete Engineering"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/20 to-transparent flex items-end p-4">
              <div>
                <p className="text-xs font-semibold text-[#14B8A6]">Miami-Dade • Broward • Palm Beach</p>
                <p className="text-sm font-bold text-white">Advancing Concrete Knowledge Since 1966</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pb-4">
            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full py-3.5 rounded-2xl bg-[#00A8E8] hover:bg-[#0096D1] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Sign In to Member Portal
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className="w-full py-3.5 rounded-2xl bg-white/12 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors cursor-pointer"
            >
              Join ACI South Florida
            </button>
          </div>
        </motion.div>
      )}

      {mode !== 'welcome' && (
        <div className="flex-1 flex flex-col">
          <div className="px-6 pt-8 pb-5">
            <button
              type="button"
              onClick={() => setMode('welcome')}
              className="text-xs font-semibold text-white/75 hover:text-white mb-3 cursor-pointer"
            >
              ← Back to Welcome
            </button>
            <h2 className="text-2xl font-bold">
              {mode === 'login' && 'Welcome Back'}
              {mode === 'register' && 'Create Membership'}
              {mode === 'forgot' && 'Reset Password'}
              {mode === 'setup' && 'Complete Profile'}
            </h2>
            <p className="text-xs text-white/75 mt-1">
              {mode === 'login' && 'Sign in with your ACI South Florida credentials'}
              {mode === 'register' && 'Select your membership tier and register'}
              {mode === 'forgot' && 'We will send a password recovery link'}
              {mode === 'setup' && 'Personalize your South Florida chapter experience'}
            </p>
          </div>

          <div className="flex-1 bg-[#F5F7FA] text-[#172B3A] rounded-t-[32px] p-6 overflow-y-auto">
            {mode === 'login' && (
              <form onSubmit={handleSubmit(onLogin)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#718096] absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      defaultValue="alina.alvarez@coastalstruct.com"
                      {...register('email', { required: true })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#718096] absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      defaultValue="••••••••••"
                      {...register('password', { required: true })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs font-semibold text-[#123D78] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#123D78] hover:bg-[#0F2942] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <p className="text-center text-xs text-[#718096] pt-2">
                  New to ACI South Florida?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-bold text-[#123D78] cursor-pointer"
                  >
                    Register now
                  </button>
                </p>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleSubmit(onRegister)} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#4A5568]">Membership Category</label>
                  {TIERS.map((tier) => {
                    const Icon = tier.icon
                    const active = selectedTier === tier.id
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTier(tier.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${active
                          ? 'bg-white border-[#00A8E8] shadow-sm ring-1 ring-[#00A8E8]'
                          : 'bg-white/70 border-slate-200'
                          }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-[#00A8E8] text-white' : 'bg-slate-100 text-[#4A5568]'
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#172B3A]">{tier.title}</span>
                            <span className="text-xs font-bold text-[#14B8A6]">{tier.price}</span>
                          </div>
                          <p className="text-[11px] text-[#718096] truncate">{tier.desc}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#718096] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Alina Alvarez, PE"
                      {...register('fullName', { required: true })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    {...register('email', { required: true })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1">Organization / University</label>
                  <input
                    type="text"
                    placeholder="e.g. Coastal Structural Partners or FIU"
                    {...register('company')}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#123D78] hover:bg-[#0F2942] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Continue to Profile Setup
                </button>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleSubmit(onForgot)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1.5">Registered Email</label>
                  <input
                    type="email"
                    placeholder="alina.alvarez@coastalstruct.com"
                    {...register('email', { required: true })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#123D78] text-white font-bold text-sm shadow-md cursor-pointer"
                >
                  Send Recovery Link
                </button>
              </form>
            )}

            {mode === 'setup' && (
              <form onSubmit={handleSubmit(onSetupComplete)} className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-[#14B8A6]/10 border border-[#14B8A6]/25 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0" />
                  <p className="text-xs font-medium text-[#172B3A]">
                    Your digital ACI South Florida membership ID is ready!
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1">Primary Role</label>
                  <input
                    type="text"
                    defaultValue="Senior Structural Engineer"
                    {...register('role')}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] mb-1">Primary County</label>
                  <select
                    {...register('county')}
                    defaultValue="Miami-Dade, FL"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#00A8E8]"
                  >
                    <option value="Miami-Dade, FL">Miami-Dade</option>
                    <option value="Broward, FL">Broward</option>
                    <option value="Palm Beach, FL">Palm Beach</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#00A8E8] text-white font-bold text-sm shadow-md cursor-pointer"
                >
                  Enter Member Dashboard
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
