import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isToday, isFuture } from 'date-fns'
import { ar } from 'date-fns/locale'

const ARABIC_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

const isWeekend = (date) => {
  const d = getDay(date)
  return d === 5 || d === 6
}

export function countWorkingDays(month) {
  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) })
  return days.filter(d => !isWeekend(d)).length
}

export default function Calendar({ currentMonth, attendedDays, onDayClick }) {
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startOffset = getDay(monthStart)

  return (
    <div className="w-full select-none">
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1.5 mb-2">
        {ARABIC_DAYS.map((day, i) => (
          <div key={day} className={`text-center text-xs font-bold py-2.5 rounded-xl ${
            i === 5 || i === 6
              ? 'text-amber-500 bg-amber-50'
              : 'text-sage-500 bg-sage-50'
          }`}>
            {day.slice(0, 3)}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`e-${i}`} />
        ))}

        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const attended = attendedDays.has(dateStr)
          const today = isToday(day)
          const future = isFuture(day) && !today
          const weekend = isWeekend(day)

          let bg, textColor, shadow, ring
          if (attended) {
            bg = 'linear-gradient(135deg, #15803d, #22c55e)'
            textColor = 'white'
            shadow = '0 4px 14px rgba(22,163,74,0.4)'
            ring = ''
          } else if (today) {
            bg = 'white'
            textColor = '#15803d'
            shadow = '0 2px 8px rgba(22,163,74,0.12)'
            ring = '2px solid #22c55e'
          } else if (weekend) {
            bg = '#fffbeb'
            textColor = '#b45309'
            shadow = 'none'
            ring = ''
          } else if (future) {
            bg = '#f9fafb'
            textColor = '#d1d5db'
            shadow = 'none'
            ring = ''
          } else {
            bg = 'white'
            textColor = '#374151'
            shadow = '0 1px 4px rgba(0,0,0,0.05)'
            ring = ''
          }

          return (
            <button
              key={dateStr}
              onClick={() => !future && onDayClick(day)}
              disabled={future}
              className={`calendar-day relative aspect-square rounded-2xl flex flex-col items-center justify-center text-sm font-bold outline-none border transition-all duration-200 ${
                future ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'
              } ${!attended && !future && !weekend ? 'hover:border-primary-300 hover:bg-primary-50' : ''}`}
              style={{
                background: bg,
                color: textColor,
                boxShadow: shadow,
                outline: ring || 'none',
                borderColor: attended ? 'transparent' : today ? '#22c55e' : weekend ? '#fde68a' : '#f0f0f0',
              }}
              title={format(day, 'EEEE d MMMM', { locale: ar })}
            >
              <span className="leading-none text-sm font-bold">{format(day, 'd')}</span>

              {/* Attended checkmark */}
              {attended && (
                <svg className="w-3 h-3 mt-0.5" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}

              {/* Today dot */}
              {today && !attended && (
                <div className="absolute bottom-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse-soft" />
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 pt-5 border-t border-sage-100 flex-wrap">
        <LegendItem bg="linear-gradient(135deg,#15803d,#22c55e)" label="حاضر" textColor="text-sage-600" />
        <LegendItem bg="white" border="2px solid #22c55e" label="اليوم" textColor="text-sage-600" />
        <LegendItem bg="#fffbeb" border="1px solid #fde68a" label="عطلة" textColor="text-amber-600" />
        <LegendItem bg="white" border="1px solid #e5e7eb" label="لم يُسجَّل" textColor="text-sage-500" />
      </div>
    </div>
  )
}

function LegendItem({ bg, border, label, textColor }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-5 h-5 rounded-lg flex-shrink-0" style={{background: bg, border: border || 'none', boxShadow: '0 1px 3px rgba(0,0,0,0.08)'}}/>
      <span className={`text-xs font-semibold ${textColor}`}>{label}</span>
    </div>
  )
}