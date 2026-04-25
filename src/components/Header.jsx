import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import { useAuth } from '../lib/AuthContext'
import { addMonths, subMonths } from 'date-fns'

export default function Header({ currentMonth, onPrevMonth, onNextMonth }) {
  const { employee, logout } = useAuth()
  const today = new Date()
  const todayFormatted = format(today, 'EEEE، d MMMM yyyy', { locale: ar })

  return (
    <header className="mb-5 animate-slide-up">
      {/* Top bar */}
      <div className="bg-white rounded-3xl border border-sage-100 shadow-card px-6 py-4 flex items-center justify-between"
        style={{boxShadow: '0 2px 16px rgba(21,128,61,0.06)'}}>
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{background: 'linear-gradient(135deg, #14532d, #16a34a)'}}>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
              <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M3 9h18" stroke="white" strokeWidth="1.4" opacity="0.7"/>
              <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-black text-primary-900 leading-none" style={{fontFamily: 'Tajawal, sans-serif'}}>
              نظام تسجيل الحضور
            </h1>
            <p className="text-xs text-sage-400 font-medium mt-0.5">كافيه زونزي · الرياض</p>
          </div>
        </div>

        {/* User + Logout */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 bg-sage-50 rounded-2xl px-3 py-2 border border-sage-100">
            <div className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-sage-800 leading-none">{employee?.name || 'موظف'}</p>
              <p className="text-xs text-sage-400 mt-0.5 font-medium" dir="ltr">{employee?.phone}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sage-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 text-xs font-bold border border-transparent hover:border-red-100"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            <span className="hidden sm:inline">خروج</span>
          </button>
        </div>
      </div>

      {/* Info + Month nav bar */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Today */}
        <div className="bg-white rounded-2xl border border-sage-100 px-4 py-3 flex items-center gap-3"
          style={{boxShadow: '0 1px 8px rgba(0,0,0,0.04)'}}>
          <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
            <svg className="w-4.5 h-4.5 text-primary-600" style={{width:'18px',height:'18px'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-sage-400 font-medium">تاريخ اليوم</p>
            <p className="text-sm font-bold text-sage-800 truncate">{todayFormatted}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl border border-sage-100 px-4 py-3 flex items-center gap-3"
          style={{boxShadow: '0 1px 8px rgba(0,0,0,0.04)'}}>
          <div className="w-9 h-9 rounded-xl bg-sage-50 flex items-center justify-center flex-shrink-0">
            <svg className="text-sage-500" style={{width:'18px',height:'18px'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-sage-400 font-medium">مكان الحضور</p>
            <p className="text-sm font-bold text-sage-800 truncate">كافيه زونزي · شارع الحمراء</p>
          </div>
        </div>

        {/* Month navigation */}
        <div className="bg-white rounded-2xl border border-sage-100 px-4 py-3 flex items-center justify-between gap-2"
          style={{boxShadow: '0 1px 8px rgba(0,0,0,0.04)'}}>
          <button onClick={onNextMonth}
            className="w-8 h-8 rounded-xl bg-sage-50 hover:bg-primary-50 text-sage-500 hover:text-primary-600 transition-all flex items-center justify-center border border-sage-100">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <span className="text-sm font-black text-primary-700 text-center" style={{fontFamily: 'Tajawal, sans-serif', minWidth: '6rem'}}>
            {format(currentMonth, 'MMMM yyyy', { locale: ar })}
          </span>
          <button onClick={onPrevMonth}
            className="w-8 h-8 rounded-xl bg-sage-50 hover:bg-primary-50 text-sage-500 hover:text-primary-600 transition-all flex items-center justify-center border border-sage-100">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}