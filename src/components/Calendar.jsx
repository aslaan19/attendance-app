import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isToday, isFuture } from 'date-fns'
import { ar } from 'date-fns/locale'

const DAYS = ['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت']
const isWeekend = d => { const n = getDay(d); return n === 5 || n === 6 }

export function countWorkingDays(month) {
  return eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) }).filter(d => !isWeekend(d)).length
}

export default function Calendar({ currentMonth, attendedDays, onDayClick }) {
  const days        = eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) })
  const startOffset = getDay(startOfMonth(currentMonth))

  return (
    <div className="w-full select-none">
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d, i) => (
          <div key={d} className={`text-center py-2 rounded-xl text-[11px] font-black ${
            i >= 5 ? 'text-amber-500 bg-amber-50' : 'text-sage-400 bg-sage-50'
          }`}>{d.slice(0,3)}</div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({length: startOffset}).map((_,i) => <div key={`e${i}`}/>)}

        {days.map(day => {
          const ds       = format(day, 'yyyy-MM-dd')
          const attended = attendedDays.has(ds)
          const today    = isToday(day)
          const future   = isFuture(day) && !today
          const weekend  = isWeekend(day)

          /* styles */
          let bg, fg, shadow, border
          if (attended) {
            bg = 'linear-gradient(145deg,#14532d,#16a34a)'; fg = 'white'
            shadow = '0 4px 12px rgba(21,128,61,0.4)'; border = 'transparent'
          } else if (today) {
            bg = 'white'; fg = '#15803d'
            shadow = '0 2px 8px rgba(21,128,61,0.15)'; border = '#22c55e'
          } else if (weekend) {
            bg = '#fffbeb'; fg = '#b45309'; shadow = 'none'; border = '#fde68a'
          } else if (future) {
            bg = '#f9fafb'; fg = '#d1d5db'; shadow = 'none'; border = '#f0f0f0'
          } else {
            bg = 'white'; fg = '#374151'; shadow = '0 1px 3px rgba(0,0,0,0.05)'; border = '#f0f0f0'
          }

          return (
            <button key={ds}
              onClick={() => !future && onDayClick(day)}
              disabled={future}
              className={`cal-day relative flex flex-col items-center justify-center rounded-2xl border font-black outline-none ${
                future ? 'cursor-not-allowed' : 'cursor-pointer'
              } ${!attended && !future && !weekend ? 'hover:border-primary-300' : ''}`}
              style={{
                aspectRatio:'1',
                background: bg, color: fg, boxShadow: shadow, borderColor: border,
                fontSize: 'clamp(12px,3.5vw,15px)'
              }}
              title={format(day,'EEEE d MMMM',{locale:ar})}
            >
              <span className="leading-none">{format(day,'d')}</span>

              {attended && (
                <svg style={{width:'10px',height:'10px',marginTop:'2px'}} viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {today && !attended && (
                <div className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-primary-500 anim-pulse"/>
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-5 pt-4 border-t border-sage-100 flex-wrap">
        {[
          {bg:'linear-gradient(145deg,#14532d,#16a34a)', label:'حاضر',     tc:'text-sage-600'},
          {bg:'white', border:'2px solid #22c55e',        label:'اليوم',    tc:'text-sage-600'},
          {bg:'#fffbeb', border:'1px solid #fde68a',      label:'عطلة',     tc:'text-amber-600'},
          {bg:'white', border:'1px solid #e5e7eb',        label:'لم يُسجَّل', tc:'text-sage-400'},
        ].map(({bg,border,label,tc}) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-lg flex-shrink-0" style={{background:bg,border:border||'none',boxShadow:'0 1px 3px rgba(0,0,0,0.08)'}}/>
            <span className={`text-xs font-semibold ${tc}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}