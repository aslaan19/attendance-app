import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import { useAuth } from '../lib/AuthContext'

export default function Header({ currentMonth, onPrevMonth, onNextMonth }) {
  const { employee, logout } = useAuth()
  const today = new Date()
  const todayDay    = format(today, 'EEEE', { locale: ar })
  const todayDate   = format(today, 'd MMMM yyyy', { locale: ar })
  const monthLabel  = format(currentMonth, 'MMMM yyyy', { locale: ar })

  return (
    <header className="anim-fade-up">
      {/* ── HERO STRIP ── */}
      <div className="hero-gradient relative overflow-hidden rounded-3xl mb-4" style={{boxShadow:'0 8px 32px rgba(21,128,61,0.22)'}}>
        <div className="absolute inset-0 opacity-[0.06]" style={{backgroundImage:'radial-gradient(circle at 1.5px 1.5px,white 1.5px,transparent 0)',backgroundSize:'24px 24px'}}/>
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10" style={{background:'radial-gradient(circle,#86efac,transparent)'}}/>

        <div className="relative z-10 px-5 py-5">
          {/* Top row */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
                  <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M3 9h18" stroke="white" strokeWidth="1.3" opacity="0.6"/>
                  <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-white/55 text-[10px] font-bold tracking-widest uppercase leading-none">Attendance</p>
                <p className="text-white font-black text-sm leading-tight" style={{fontFamily:'Tajawal,sans-serif'}}>نظام الحضور</p>
              </div>
            </div>

            {/* User + logout */}
            <div className="flex items-center gap-2">
              <div className="bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 hidden sm:flex items-center gap-2">
                <div className="w-5 h-5 rounded-lg bg-white/20 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </div>
                <span className="text-white font-bold text-xs">{employee?.name}</span>
              </div>
              <button onClick={logout}
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all active:scale-95">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Today date */}
          <div className="mb-4">
            <p className="text-white/55 text-xs font-bold uppercase tracking-widest mb-0.5">تاريخ اليوم</p>
            <p className="text-white font-black text-xl leading-tight" style={{fontFamily:'Tajawal,sans-serif'}}>
              {todayDay}، {todayDate}
            </p>
          </div>

          {/* Location pill */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-xl px-3 py-1.5">
              <svg className="w-3.5 h-3.5 text-emerald-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span className="text-white/75 text-xs font-semibold">كافيه زونزي · شارع الحمراء · الرياض</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── MONTH NAV ── */}
      <div className="card rounded-2xl px-4 py-3 flex items-center justify-between mb-4">
        <button onClick={onNextMonth}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
          style={{background:'#f0fdf4',color:'#15803d',border:'1px solid #bbf7d0'}}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <span className="font-black text-primary-800 text-base" style={{fontFamily:'Tajawal,sans-serif'}}>{monthLabel}</span>
        <button onClick={onPrevMonth}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
          style={{background:'#f0fdf4',color:'#15803d',border:'1px solid #bbf7d0'}}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </header>
  )
}