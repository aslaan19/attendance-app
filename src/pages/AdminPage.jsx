import { useState, useMemo } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useAdminData, countWorkingDaysInMonth } from '../hooks/useAdminData'
import { format, subMonths, addMonths } from 'date-fns'
import { ar } from 'date-fns/locale'

// ── helpers ──────────────────────────────────────────────────
function getPerfLabel(p) {
  if (p >= 90) return { text: '#15803d', bg: '#f0fdf4', border: '#86efac', label: 'ممتاز',   dot: '#22c55e' }
  if (p >= 75) return { text: '#0369a1', bg: '#eff6ff', border: '#bfdbfe', label: 'جيد',     dot: '#3b82f6' }
  if (p >= 50) return { text: '#b45309', bg: '#fffbeb', border: '#fde68a', label: 'متوسط',  dot: '#f59e0b' }
  return         { text: '#dc2626', bg: '#fef2f2', border: '#fecaca', label: 'ضعيف',   dot: '#ef4444' }
}

function ProgressBar({ value, max }) {
  const w = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  const c = getPerfLabel(w)
  return (
    <div className="w-full h-2 rounded-full bg-sage-100 overflow-hidden">
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${w}%`, background: c.dot }} />
    </div>
  )
}

function Trend({ curr, prev }) {
  if (curr === prev) return <span className="text-sage-400 text-xs font-bold">—</span>
  if (curr > prev)   return <span className="text-emerald-600 text-xs font-bold">▲ {curr - prev}</span>
  return               <span className="text-red-500 text-xs font-bold">▼ {prev - curr}</span>
}

// ── Employee Detail Modal ─────────────────────────────────────
function EmployeeModal({ emp, data, selectedMonth, workingDays, onClose }) {
  const attended = data?.thisMonth?.size || 0
  const absent   = Math.max(0, workingDays - attended)
  const pct      = workingDays > 0 ? Math.round((attended / workingDays) * 100) : 0
  const c        = getPerfLabel(pct)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(21,128,61,0.08)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-scale-in"
        style={{ boxShadow: '0 24px 80px rgba(21,128,61,0.18)', maxHeight: '90vh', overflowY: 'auto' }}>

        {/* Top accent */}
        <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${c.dot}, ${c.dot}88)` }}/>

        {/* Header */}
        <div className="p-6 border-b border-sage-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-white flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${c.dot}, ${c.dot}99)` }}>
                {emp.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-black text-sage-900" style={{ fontFamily: 'Tajawal, sans-serif' }}>{emp.name}</h2>
                <p className="text-sage-400 text-sm font-medium" dir="ltr">{emp.phone}</p>
                <span className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 rounded-full text-xs font-black"
                  style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }}/>
                  {c.label} · {pct}%
                </span>
              </div>
            </div>
            <button onClick={onClose}
              className="w-9 h-9 rounded-xl bg-sage-100 hover:bg-sage-200 flex items-center justify-center text-sage-500 hover:text-sage-700 transition-all">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-sage-100">
          {[
            { v: attended,            l: 'أيام حضر',      sub: format(selectedMonth, 'MMMM', { locale: ar }), color: c.text },
            { v: absent,              l: 'أيام غياب',      sub: 'أيام عمل فقط',  color: absent > 0 ? '#dc2626' : '#94a3b8' },
            { v: `${pct}%`,           l: 'نسبة الحضور',   sub: c.label,          color: c.text },
          ].map((s, i) => (
            <div key={i} className="bg-white px-4 py-4 text-center">
              <p className="text-2xl font-black leading-none" style={{ color: s.color, fontFamily: 'Tajawal, sans-serif' }}>{s.v}</p>
              <p className="text-xs font-bold text-sage-700 mt-1">{s.l}</p>
              <p className="text-xs text-sage-400">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="px-6 py-4 border-b border-sage-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-sage-600">تقدم الحضور</span>
            <span className="text-xs font-black" style={{ color: c.text }}>{attended} / {workingDays} يوم</span>
          </div>
          <ProgressBar value={attended} max={workingDays} />
        </div>

        {/* Attended dates */}
        <div className="p-6">
          <h3 className="text-sm font-black text-sage-800 mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-primary-100 inline-flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
              </svg>
            </span>
            أيام الحضور — {format(selectedMonth, 'MMMM yyyy', { locale: ar })}
          </h3>
          {attended === 0 ? (
            <div className="text-center py-8 bg-sage-50 rounded-2xl border border-sage-100">
              <p className="text-sage-400 text-sm font-semibold">لا يوجد حضور مسجّل هذا الشهر</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {[...data.thisMonth].sort().map(dateStr => (
                <span key={dateStr} className="px-3 py-1.5 rounded-xl text-xs font-bold"
                  style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' }}>
                  {format(new Date(dateStr + 'T12:00:00'), 'EEEE d MMM', { locale: ar })}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Main Admin Page ───────────────────────────────────────────
export default function AdminPage() {
  const { employee, logout } = useAuth()
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const [search, setSearch]               = useState('')
  const [sortBy, setSortBy]               = useState('pct')
  const [filterStatus, setFilterStatus]   = useState('all')
  const [selectedEmp, setSelectedEmp]     = useState(null)

  const { employees, attendanceMap, loading } = useAdminData(selectedMonth)
  const workingDays = countWorkingDaysInMonth(selectedMonth)
  const monthName   = format(selectedMonth, 'MMMM yyyy', { locale: ar })

  const enriched = useMemo(() => employees.map(emp => {
    const d         = attendanceMap[emp.id] || { thisMonth: new Set(), prev1: new Set() }
    const attended  = d.thisMonth.size
    const pct       = workingDays > 0 ? Math.round((attended / workingDays) * 100) : 0
    return { ...emp, attended, pct, prevAttended: d.prev1.size, data: d }
  }), [employees, attendanceMap, workingDays])

  // KPIs
  const totalAttendance = enriched.reduce((s, e) => s + e.attended, 0)
  const avgPct   = enriched.length > 0 ? Math.round(totalAttendance / (enriched.length * (workingDays || 1)) * 100) : 0
  const perfect  = enriched.filter(e => e.pct === 100).length
  const critical = enriched.filter(e => e.pct < 50).length

  const filtered = useMemo(() => {
    let list = enriched.filter(e =>
      e.name.toLowerCase().includes(search.toLowerCase()) || e.phone.includes(search)
    )
    if (filterStatus !== 'all') {
      list = list.filter(e => {
        if (filterStatus === 'excellent') return e.pct >= 90
        if (filterStatus === 'good')      return e.pct >= 75 && e.pct < 90
        if (filterStatus === 'average')   return e.pct >= 50 && e.pct < 75
        if (filterStatus === 'poor')      return e.pct < 50
        return true
      })
    }
    return [...list].sort((a, b) => {
      if (sortBy === 'pct')      return b.pct - a.pct
      if (sortBy === 'attended') return b.attended - a.attended
      return a.name.localeCompare(b.name, 'ar')
    })
  }, [enriched, search, filterStatus, sortBy])

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg,#f0fdf4 0%,#f8faf8 60%,#e9f5e9 100%)', fontFamily: 'Cairo, sans-serif' }}>

      {/* Decorative blobs */}
      <div className="fixed top-0 right-0 w-96 h-96 pointer-events-none opacity-[0.07]"
        style={{ background: 'radial-gradient(circle,#22c55e,transparent)', transform: 'translate(30%,-30%)' }}/>
      <div className="fixed bottom-0 left-0 w-80 h-80 pointer-events-none opacity-[0.05]"
        style={{ background: 'radial-gradient(circle,#15803d,transparent)', transform: 'translate(-30%,30%)' }}/>

      {/* ── NAV ── */}
      <nav className="bg-white border-b border-sage-100 sticky top-0 z-40" style={{ boxShadow: '0 2px 16px rgba(21,128,61,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#14532d,#16a34a)' }}>
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="white" strokeWidth="1.8"/>
                  <path d="M8 4V2M16 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M3 9h18" stroke="white" strokeWidth="1.4" opacity="0.7"/>
                  <path d="M8 14l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h1 className="text-sm font-black text-primary-900 leading-none" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  لوحة إدارة الحضور
                </h1>
                <p className="text-xs text-sage-400 font-medium mt-0.5">كافيه زونزي · شارع الحمراء · الرياض</p>
              </div>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black"
              style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #86efac' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>
              مدير النظام
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm font-bold text-sage-700 ml-1">{employee?.name}</span>
            <button onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sage-400 hover:text-red-500 hover:bg-red-50 transition-all text-xs font-bold border border-transparent hover:border-red-100">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              خروج
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">

        {/* ── TITLE + MONTH ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-primary-900" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تقرير الحضور الشهري
            </h2>
            <p className="text-sage-500 text-sm font-medium mt-0.5">
              {employees.length} موظف مسجّل · {workingDays} يوم عمل · {monthName}
            </p>
          </div>
          {/* Month nav */}
          <div className="flex items-center gap-2 bg-white border border-sage-200 rounded-2xl px-4 py-2.5 self-start sm:self-auto"
            style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
            <button onClick={() => setSelectedMonth(m => subMonths(m, 1))}
              className="w-8 h-8 rounded-xl bg-sage-50 hover:bg-primary-50 text-sage-500 hover:text-primary-600 flex items-center justify-center transition-all border border-sage-100">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <span className="text-sm font-black text-primary-800 min-w-[8rem] text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {monthName}
            </span>
            <button onClick={() => setSelectedMonth(m => addMonths(m, 1))}
              className="w-8 h-8 rounded-xl bg-sage-50 hover:bg-primary-50 text-sage-500 hover:text-primary-600 flex items-center justify-center transition-all border border-sage-100">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── KPI CARDS ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              title: 'متوسط الحضور',
              value: `${avgPct}%`,
              sub: `${workingDays} يوم عمل هذا الشهر`,
              icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
              ...getPerfLabel(avgPct),
            },
            {
              title: 'إجمالي الموظفين',
              value: employees.length,
              sub: 'موظف مسجّل في النظام',
              icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
              text: '#0369a1', bg: '#eff6ff', border: '#bfdbfe', dot: '#3b82f6',
            },
            {
              title: 'حضور كامل',
              value: perfect,
              sub: 'موظف بنسبة 100%',
              icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
              text: '#15803d', bg: '#f0fdf4', border: '#86efac', dot: '#22c55e',
            },
            {
              title: 'يحتاج متابعة',
              value: critical,
              sub: 'موظف بنسبة أقل من 50%',
              icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
              text: critical > 0 ? '#dc2626' : '#94a3b8',
              bg:   critical > 0 ? '#fef2f2' : '#f8fafc',
              border: critical > 0 ? '#fecaca' : '#e2e8f0',
              dot:  critical > 0 ? '#ef4444' : '#94a3b8',
            },
          ].map((kpi, i) => (
            <div key={i} className="bg-white rounded-2xl border p-5 transition-all hover:shadow-md"
              style={{ borderColor: kpi.border, boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: kpi.bg }}>
                <svg style={{ width: 18, height: 18, color: kpi.dot }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={kpi.icon}/>
                </svg>
              </div>
              <p className="text-3xl font-black leading-none mb-1.5" style={{ color: kpi.text, fontFamily: 'Tajawal, sans-serif' }}>
                {loading ? '—' : kpi.value}
              </p>
              <p className="text-sm font-bold text-sage-700">{kpi.title}</p>
              <p className="text-xs text-sage-400 mt-0.5 font-medium">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* ── FILTERS ── */}
        <div className="bg-white rounded-2xl border border-sage-100 p-4 flex flex-col sm:flex-row gap-3"
          style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute top-1/2 -translate-y-1/2 right-4 w-4 h-4 text-sage-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="ابحث باسم الموظف أو رقم الجوال..."
              className="w-full pr-11 pl-4 py-3 rounded-xl text-sm font-medium outline-none border border-sage-100 bg-sage-50 focus:bg-white transition-all"
              style={{ color: '#1c3a1e' }}
            />
          </div>

          {/* Status filter pills */}
          <div className="flex gap-2 flex-wrap">
            {[
              { v: 'all',       l: 'الكل' },
              { v: 'excellent', l: '≥90%' },
              { v: 'good',      l: '≥75%' },
              { v: 'average',   l: '≥50%' },
              { v: 'poor',      l: '<50%' },
            ].map(f => (
              <button key={f.v} onClick={() => setFilterStatus(f.v)}
                className="px-4 py-2.5 rounded-xl text-xs font-black transition-all border"
                style={filterStatus === f.v
                  ? { background: '#15803d', color: 'white', borderColor: '#15803d', boxShadow: '0 4px 12px rgba(22,163,74,0.3)' }
                  : { background: '#f8faf8', color: '#6b7280', borderColor: '#e5e7eb' }}>
                {f.l}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-xs font-bold outline-none border border-sage-100 bg-sage-50 cursor-pointer"
            style={{ color: '#374151' }}>
            <option value="pct">ترتيب: النسبة</option>
            <option value="attended">ترتيب: الأيام</option>
            <option value="name">ترتيب: الاسم</option>
          </select>
        </div>

        {/* ── TABLE ── */}
        <div className="bg-white rounded-3xl border border-sage-100 overflow-hidden"
          style={{ boxShadow: '0 4px 32px rgba(21,128,61,0.07)' }}>

          {/* Table header */}
          <div className="grid gap-4 px-6 py-4 border-b border-sage-100 bg-sage-50/50"
            style={{ gridTemplateColumns: '2.5fr 1fr 1fr 2fr 0.8fr 1fr' }}>
            {['الموظف', 'حضر', 'من', 'نسبة الحضور', 'مقارنة', 'الحالة'].map((h, i) => (
              <span key={i} className={`text-xs font-black text-sage-500 uppercase tracking-wider ${i > 0 ? 'text-center' : ''}`}>{h}</span>
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
                <svg className="animate-spin w-6 h-6 text-primary-500" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              </div>
              <p className="text-sage-400 font-semibold text-sm">جاري تحميل بيانات الموظفين...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-sage-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <p className="text-sage-500 font-bold">لا توجد نتائج مطابقة</p>
            </div>
          ) : (
            <div>
              {filtered.map((emp, idx) => {
                const c = getPerfLabel(emp.pct)
                return (
                  <div key={emp.id}
                    className={`grid gap-4 px-6 py-4 items-center cursor-pointer transition-all duration-150 hover:bg-primary-50/40 group ${idx !== 0 ? 'border-t border-sage-50' : ''}`}
                    style={{ gridTemplateColumns: '2.5fr 1fr 1fr 2fr 0.8fr 1fr' }}
                    onClick={() => setSelectedEmp(emp)}>

                    {/* Employee */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black text-white flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, ${c.dot}cc, ${c.dot}77)` }}>
                        {emp.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-sage-800 truncate group-hover:text-primary-700 transition-colors">{emp.name}</p>
                        <p className="text-xs text-sage-400 font-medium" dir="ltr">{emp.phone}</p>
                      </div>
                    </div>

                    {/* Attended */}
                    <div className="text-center">
                      <span className="text-lg font-black" style={{ color: c.dot, fontFamily: 'Tajawal, sans-serif' }}>{emp.attended}</span>
                    </div>

                    {/* Out of */}
                    <div className="text-center text-sm text-sage-400 font-bold">{workingDays}</div>

                    {/* Progress */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black" style={{ color: c.text }}>{emp.pct}%</span>
                        <span className="text-xs text-sage-300 font-medium">{emp.attended}/{workingDays}</span>
                      </div>
                      <ProgressBar value={emp.attended} max={workingDays} />
                    </div>

                    {/* Trend */}
                    <div className="text-center flex justify-center">
                      <Trend curr={emp.attended} prev={emp.prevAttended} />
                    </div>

                    {/* Badge */}
                    <div className="flex justify-center">
                      <span className="px-3 py-1.5 rounded-xl text-xs font-black"
                        style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
                        {c.label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Footer */}
          {!loading && filtered.length > 0 && (
            <div className="px-6 py-3.5 border-t border-sage-100 bg-sage-50/50 flex items-center justify-between">
              <p className="text-xs text-sage-400 font-medium">عرض {filtered.length} من {employees.length} موظف</p>
              <p className="text-xs text-sage-400 font-medium">اضغط على الموظف لعرض التفاصيل الكاملة</p>
            </div>
          )}
        </div>

      </div>

      {/* Modal */}
      {selectedEmp && (
        <EmployeeModal
          emp={selectedEmp}
          data={attendanceMap[selectedEmp.id]}
          selectedMonth={selectedMonth}
          workingDays={workingDays}
          onClose={() => setSelectedEmp(null)}
        />
      )}
    </div>
  )
}