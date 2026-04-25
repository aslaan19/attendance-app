import { countWorkingDays } from './Calendar'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

export default function StatsBar({ attendedDays, currentMonth }) {
  const workingDays = countWorkingDays(currentMonth)
  const attended = attendedDays.size
  const percentage = workingDays > 0 ? Math.round((attended / workingDays) * 100) : 0
  const absent = workingDays - attended

  const pctColor = percentage >= 80 ? '#16a34a' : percentage >= 60 ? '#d97706' : '#ef4444'
  const pctBg   = percentage >= 80 ? '#f0fdf4' : percentage >= 60 ? '#fffbeb' : '#fef2f2'
  const pctBorder = percentage >= 80 ? '#bbf7d0' : percentage >= 60 ? '#fde68a' : '#fecaca'

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 animate-slide-up">
      <StatCard
        value={attended}
        label="أيام الحضور"
        sub={format(currentMonth, 'MMMM', { locale: ar })}
        iconPath="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        color="#16a34a" bg="#f0fdf4" border="#bbf7d0"
      />
      <StatCard
        value={`${attended}/${workingDays}`}
        label="من أيام العمل"
        sub="أحد — خميس"
        iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        color="#0369a1" bg="#f0f9ff" border="#bae6fd"
      />
      <StatCard
        value={absent > 0 ? absent : '—'}
        label="أيام الغياب"
        sub="أيام العمل فقط"
        iconPath="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
        color={absent > 0 ? '#dc2626' : '#6b7280'} bg={absent > 0 ? '#fef2f2' : '#f9fafb'} border={absent > 0 ? '#fecaca' : '#e5e7eb'}
      />
      <StatCard
        value={`${percentage}%`}
        label="نسبة الحضور"
        sub={percentage >= 80 ? 'ممتاز 🎉' : percentage >= 60 ? 'جيد' : 'يحتاج تحسين'}
        iconPath="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        color={pctColor} bg={pctBg} border={pctBorder}
      />
    </div>
  )
}

function StatCard({ value, label, sub, iconPath, color, bg, border }) {
  return (
    <div className="bg-white rounded-2xl border px-4 py-4 flex flex-col gap-1 transition-all duration-200 hover:shadow-md"
      style={{borderColor: border, boxShadow: '0 1px 8px rgba(0,0,0,0.04)'}}>
      <div className="flex items-center justify-between mb-1">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{background: bg}}>
          <svg style={{width: '16px', height: '16px', color}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath}/>
          </svg>
        </div>
      </div>
      <p className="text-2xl font-black leading-none" style={{color, fontFamily: 'Tajawal, sans-serif'}}>{value}</p>
      <p className="text-xs font-bold text-sage-700 leading-none">{label}</p>
      <p className="text-xs text-sage-400 font-medium">{sub}</p>
    </div>
  )
}