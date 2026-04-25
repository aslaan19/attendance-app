import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useAttendance } from '../hooks/useAttendance'
import Calendar from '../components/Calendar'
import ConfirmModal from '../components/ConfirmModal'
import StatsBar from '../components/StatsBar'
import Header from '../components/Header'
import Toast from '../components/Toast'
import { addMonths, subMonths, format } from 'date-fns'

export default function DashboardPage() {
  const { employee } = useAuth()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDay, setSelectedDay]   = useState(null)
  const [toast, setToast]               = useState(null)

  const { attendedDays, loading, actionLoading, markAttendance, removeAttendance } =
    useAttendance(employee?.id, currentMonth)

  const handleConfirm = async () => {
    const dateStr    = format(selectedDay, 'yyyy-MM-dd')
    const isAttended = attendedDays.has(dateStr)
    let success
    if (isAttended) {
      success = await removeAttendance(selectedDay)
      if (success) setToast({ message: 'تم إلغاء تسجيل الحضور', type: 'remove' })
    } else {
      success = await markAttendance(selectedDay)
      if (success) setToast({ message: 'تم تسجيل الحضور بنجاح ✓', type: 'success' })
    }
    if (!success) setToast({ message: 'حدث خطأ، يرجى المحاولة مجدداً', type: 'error' })
    setSelectedDay(null)
  }

  const selectedDateStr    = selectedDay ? format(selectedDay, 'yyyy-MM-dd') : null
  const isSelectedAttended = selectedDateStr ? attendedDays.has(selectedDateStr) : false

  return (
    <div className="min-h-screen min-h-dvh" style={{background:'#f4f7f4'}}>
      {/* Subtle top glow */}
      <div className="fixed top-0 inset-x-0 h-48 pointer-events-none" style={{background:'linear-gradient(180deg,rgba(21,128,61,0.05),transparent)'}}/>

      <div className="max-w-lg mx-auto px-4 pt-5 pb-10 safe-top safe-bottom relative z-10">

        <Header
          currentMonth={currentMonth}
          onPrevMonth={() => setCurrentMonth(p => subMonths(p, 1))}
          onNextMonth={() => setCurrentMonth(p => addMonths(p, 1))}
        />

        <StatsBar attendedDays={attendedDays} currentMonth={currentMonth} />

        {/* Calendar card */}
        <div className="card-elevated rounded-3xl p-4 sm:p-6 anim-fade-up delay-2">
          {/* Card header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-primary-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <h2 className="text-sm font-black text-sage-800" style={{fontFamily:'Tajawal,sans-serif'}}>تقويم الحضور</h2>
            </div>
            <span className="text-[10px] font-black text-sage-400 bg-sage-50 border border-sage-100 px-2.5 py-1 rounded-full">
              اضغط على اليوم
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-11 h-11 rounded-2xl bg-primary-50 flex items-center justify-center">
                <svg className="animate-spin w-5 h-5 text-primary-500" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              </div>
              <p className="text-sage-400 text-xs font-bold">جاري التحميل...</p>
            </div>
          ) : (
            <Calendar currentMonth={currentMonth} attendedDays={attendedDays} onDayClick={setSelectedDay} />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sage-300 text-[11px] mt-5 font-semibold">
          جميع البيانات محفوظة ومؤمّنة · كافيه زونزي
        </p>
      </div>

      {selectedDay && (
        <ConfirmModal
          date={selectedDay}
          isAttended={isSelectedAttended}
          onConfirm={handleConfirm}
          onCancel={() => setSelectedDay(null)}
          loading={actionLoading}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}