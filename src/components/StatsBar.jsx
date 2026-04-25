import { countWorkingDays } from './Calendar'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

export default function StatsBar({ attendedDays, currentMonth }) {
  const workingDays = countWorkingDays(currentMonth)
  const attended    = attendedDays.size
  const absent      = Math.max(0, workingDays - attended)
  const pct         = workingDays > 0 ? Math.round((attended / workingDays) * 100) : 0

  const pctColor  = pct >= 80 ? '#15803d' : pct >= 60 ? '#b45309' : '#dc2626'
  const pctBg     = pct >= 80 ? '#f0fdf4' : pct >= 60 ? '#fffbeb' : '#fef2f2'
  const pctBorder = pct >= 80 ? '#86efac'  : pct >= 60 ? '#fde68a' : '#fecaca'
  const pctLabel  = pct >= 80 ? 'ممتاز'    : pct >= 60 ? 'جيد'     : 'يحتاج تحسين'

  return (
    <div className="grid grid-cols-3 gap-2.5 mb-4 anim-fade-up delay-1">
      {/* Attended */}
      <div className="card rounded-2xl p-3.5 flex flex-col gap-1">
        <div className="w-7 h-7 rounded-xl bg-primary-50 flex items-center justify-center mb-1">
          <svg className="w-3.5 h-3.5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <p className="text-2xl font-black text-primary-700 leading-none" style={{fontFamily:'Tajawal,sans-serif'}}>{attended}</p>
        <p className="text-[11px] font-bold text-sage-500 leading-tight">أيام الحضور</p>
      </div>

      {/* Absent */}
      <div className="card rounded-2xl p-3.5 flex flex-col gap-1">
        <div className="w-7 h-7 rounded-xl flex items-center justify-center mb-1"
          style={{background: absent > 0 ? '#fef2f2' : '#f8faf8'}}>
          <svg className="w-3.5 h-3.5" style={{color: absent > 0 ? '#dc2626' : '#94a3b8'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </div>
        <p className="text-2xl font-black leading-none" style={{fontFamily:'Tajawal,sans-serif',color: absent > 0 ? '#dc2626' : '#94a3b8'}}>{absent}</p>
        <p className="text-[11px] font-bold text-sage-500 leading-tight">أيام الغياب</p>
      </div>

      {/* Percentage */}
      <div className="rounded-2xl p-3.5 flex flex-col gap-1 border" style={{background:pctBg,borderColor:pctBorder}}>
        <div className="w-7 h-7 rounded-xl flex items-center justify-center mb-1" style={{background:'white'}}>
          <svg className="w-3.5 h-3.5" style={{color:pctColor}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>
        <p className="text-2xl font-black leading-none" style={{fontFamily:'Tajawal,sans-serif',color:pctColor}}>{pct}%</p>
        <p className="text-[11px] font-bold leading-tight" style={{color:pctColor}}>{pctLabel}</p>
      </div>

      {/* Wide progress bar spanning full width */}
      <div className="col-span-3 card rounded-2xl px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black text-sage-600">التقدم الشهري</span>
          <span className="text-xs font-black" style={{color:pctColor}}>{attended} من {workingDays} يوم عمل</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-sage-100 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-700"
            style={{width:`${workingDays > 0 ? Math.min(100,(attended/workingDays)*100) : 0}%`, background:`linear-gradient(90deg,#15803d,#22c55e)`}}/>
        </div>
      </div>
    </div>
  )
}