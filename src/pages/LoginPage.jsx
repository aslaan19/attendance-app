import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [phone, setPhone]   = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!phone.trim()) { setError('يرجى إدخال رقم الجوال'); return }
    setLoading(true); setError('')
    const result = await login(phone.trim())
    setLoading(false)
    if (result.success) navigate(result.role === 'admin' ? '/admin' : '/dashboard')
    else setError(result.message)
  }

  return (
    <div className="min-h-screen min-h-dvh flex flex-col" style={{background:'#f4f7f4'}}>

      {/* ── HERO HEADER ── */}
      <div className="hero-gradient relative overflow-hidden flex-shrink-0" style={{minHeight:'52vh'}}>
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage:'radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)',
          backgroundSize:'28px 28px'
        }}/>
        {/* Circles */}
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10" style={{background:'radial-gradient(circle,#86efac,transparent)'}}/>
        <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{background:'radial-gradient(circle,#4ade80,transparent)'}}/>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full opacity-5" style={{background:'radial-gradient(circle,white,transparent)',transform:'translate(-50%,-50%)'}}/>

        <div className="relative z-10 flex flex-col justify-between h-full px-6 pt-16 pb-10 safe-top" style={{minHeight:'52vh'}}>
          {/* Logo */}
          <div className="anim-fade-up">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center backdrop-blur-sm">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
                  <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M3 9h18" stroke="white" strokeWidth="1.3" opacity="0.6"/>
                  <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-white/55 text-[10px] font-bold tracking-[0.2em] uppercase">Attendance System</p>
                <p className="text-white font-black text-sm leading-tight" style={{fontFamily:'Tajawal,sans-serif'}}>نظام تسجيل الحضور</p>
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="anim-fade-up delay-1">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-300 anim-pulse"/>
              <span className="text-white/75 text-xs font-bold">النظام يعمل بشكل طبيعي</span>
            </div>
            <h1 className="text-white font-black leading-tight mb-3" style={{fontFamily:'Tajawal,sans-serif',fontSize:'clamp(28px,7vw,40px)'}}>
              سجّل حضورك<br/>
              <span className="text-emerald-300">بكل سهولة ويسر</span>
            </h1>
            <div className="flex items-center gap-2 text-white/50 text-xs font-medium">
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              كافيه زونزي · شارع الحمراء · الرياض
            </div>
          </div>
        </div>
      </div>

      {/* ── FORM CARD ── pulls up over hero ── */}
      <div className="flex-1 relative -mt-6 anim-slide-up" style={{zIndex:10}}>
        <div className="bg-white rounded-t-3xl min-h-full px-6 pt-8 pb-10 safe-bottom" style={{boxShadow:'0 -4px 32px rgba(21,128,61,0.1)'}}>

          <div className="max-w-sm mx-auto">
            {/* Section label */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-5 rounded-full" style={{background:'linear-gradient(180deg,#15803d,#22c55e)'}}/>
              <p className="text-xs font-black text-sage-500 tracking-widest uppercase">تسجيل الدخول</p>
            </div>

            <h2 className="text-2xl font-black text-sage-900 mb-1" style={{fontFamily:'Tajawal,sans-serif'}}>أهلاً بك 👋</h2>
            <p className="text-sage-400 text-sm mb-8 leading-relaxed">أدخل رقم جوالك المسجّل في النظام</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Phone field */}
              <div>
                <label className="block text-xs font-black text-sage-600 mb-2.5 tracking-wider uppercase">رقم الجوال</label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setError('') }}
                    placeholder="05XXXXXXXX"
                    className="w-full px-5 py-4 rounded-2xl text-center font-black text-xl outline-none border-2 transition-all duration-200 bg-sage-50"
                    style={{
                      fontSize:'22px',
                      letterSpacing:'0.2em',
                      borderColor: error ? '#ef4444' : phone ? '#15803d' : '#e2ebe2',
                      color:'#1a2e1c',
                      boxShadow: phone && !error ? '0 0 0 4px rgba(21,128,61,0.08)' : 'none'
                    }}
                    maxLength={15} dir="ltr" autoComplete="tel" inputMode="tel"
                  />
                  {phone && !error && (
                    <div className="absolute top-1/2 left-4 -translate-y-1/2 w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="white"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                    </div>
                  )}
                </div>
                {error && (
                  <div className="flex items-center gap-2 mt-2.5 px-4 py-3 bg-red-50 border border-red-100 rounded-2xl anim-fade-in">
                    <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <p className="text-red-600 text-xs font-bold">{error}</p>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full py-4 rounded-2xl text-white font-black text-base flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: loading ? '#86efac' : 'linear-gradient(135deg,#15803d 0%,#16a34a 50%,#22c55e 100%)',
                  boxShadow: loading ? 'none' : '0 8px 28px rgba(21,128,61,0.38), 0 2px 8px rgba(21,128,61,0.2)',
                  fontSize:'16px'
                }}>
                {loading ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-30" cx="12" cy="12" r="10" stroke="white" strokeWidth="3"/>
                      <path className="opacity-80" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    جاري التحقق...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
                    </svg>
                    دخول إلى النظام
                  </>
                )}
              </button>
            </form>

            {/* Info */}
            <div className="mt-6 flex items-start gap-3 p-4 rounded-2xl border" style={{background:'#f0fdf4',borderColor:'#bbf7d0'}}>
              <div className="w-7 h-7 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <p className="text-primary-700 text-xs leading-relaxed font-semibold">
                للدخول يجب أن يكون رقم جوالك مسجلاً مسبقاً في النظام من قِبل المدير المسؤول
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}