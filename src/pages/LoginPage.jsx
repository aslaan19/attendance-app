import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!phone.trim()) { setError('يرجى إدخال رقم الجوال'); return }
    setLoading(true); setError('')
    const result = await login(phone.trim())
    setLoading(false)
    if (result.success) {
      // Admin → admin page, Employee → dashboard
      navigate(result.role === 'admin' ? '/admin' : '/dashboard')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen flex" style={{background: '#f4f8f4'}}>
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
        style={{background: 'linear-gradient(160deg, #14532d 0%, #15803d 45%, #16a34a 100%)'}}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}/>
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-10" style={{background: 'white'}}/>
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10" style={{background: '#86efac'}}/>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center border border-white/30">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
                <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M3 9h18" stroke="white" strokeWidth="1.4" opacity="0.7"/>
                <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p className="text-white/60 text-xs font-medium tracking-widest uppercase">Attendance</p>
              <p className="text-white font-bold text-sm">Management System</p>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="text-white text-4xl font-black leading-tight mb-4" style={{fontFamily: 'Tajawal, sans-serif'}}>
            نظام تسجيل<br/>
            <span className="text-green-300">الحضور والانصراف</span>
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            منصة إدارة حضور الموظفين بشكل احترافي وفعّال
          </p>
          <div className="mt-8">
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 w-fit">
              <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse"/>
              <span className="text-white/80 text-xs font-medium">النظام يعمل بشكل طبيعي</span>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/40 text-xs flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            كافيه زونزي · شارع الحمراء · الرياض
          </p>
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16">
        <div className="w-full max-w-sm animate-slide-up">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{background: 'linear-gradient(135deg, #14532d, #16a34a)'}}>
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
                <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M3 9h18" stroke="white" strokeWidth="1.4"/>
                <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-black text-primary-800" style={{fontFamily: 'Tajawal, sans-serif'}}>نظام تسجيل الحضور</h1>
              <p className="text-xs text-sage-500">كافيه زونزي · الرياض</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-sage-900 mb-2" style={{fontFamily: 'Tajawal, sans-serif'}}>
              أهلاً بك 👋
            </h2>
            <p className="text-sage-500 text-sm leading-relaxed">
              أدخل رقم جوالك المسجّل في النظام للوصول
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-sage-600 mb-2 tracking-wide uppercase">
                رقم الجوال
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => { setPhone(e.target.value); setError('') }}
                placeholder="05XXXXXXXX"
                className="w-full px-5 py-4 rounded-2xl text-center text-xl font-bold tracking-widest outline-none transition-all duration-200 bg-white border-2"
                style={{
                  borderColor: error ? '#ef4444' : phone ? '#16a34a' : '#e2e8e2',
                  boxShadow: phone && !error ? '0 0 0 4px rgba(22,163,74,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
                  color: '#1c3a1e', letterSpacing: '0.18em'
                }}
                maxLength={15} dir="ltr" autoComplete="tel"
              />
              {error && (
                <div className="flex items-center gap-2 mt-2.5 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl animate-fade-in">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <p className="text-red-600 text-xs font-semibold">{error}</p>
                </div>
              )}
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all duration-200 flex items-center justify-center gap-2"
              style={{
                background: loading ? '#86efac' : 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
                boxShadow: loading ? 'none' : '0 6px 24px rgba(22,163,74,0.38)',
              }}>
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  جاري التحقق...
                </>
              ) : <>دخول <svg className="w-5 h-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></>}
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 p-4 bg-primary-50 border border-primary-100 rounded-2xl">
            <svg className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <p className="text-primary-700 text-xs leading-relaxed font-medium">
              للدخول يجب أن يكون رقم جوالك مسجلاً مسبقاً في النظام
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}