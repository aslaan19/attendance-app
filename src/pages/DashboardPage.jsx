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
  const [selectedDay, setSelectedDay] = useState(null)
  const [toast, setToast] = useState(null)

  const { attendedDays, loading, actionLoading, markAttendance, removeAttendance } = useAttendance(
    employee?.id,
    currentMonth
  )

  const handleConfirm = async () => {
    // Use format() — never toISOString() — to avoid UTC timezone shift bug
    const dateStr = format(selectedDay, 'yyyy-MM-dd')
    const isAttended = attendedDays.has(dateStr)

    let success
    if (isAttended) {
      success = await removeAttendance(selectedDay)
      if (success) setToast({ message: 'تم إلغاء تسجيل الحضور', type: 'remove' })
    } else {
      success = await markAttendance(selectedDay)
      if (success) setToast({ message: 'تم تسجيل الحضور بنجاح', type: 'success' })
    }
    if (!success) setToast({ message: 'حدث خطأ، يرجى المحاولة مجدداً', type: 'error' })
    setSelectedDay(null)
  }

  const selectedDateStr = selectedDay ? format(selectedDay, 'yyyy-MM-dd') : null
  const isSelectedAttended = selectedDateStr ? attendedDays.has(selectedDateStr) : false

  return (
    <div className="min-h-screen p-3 sm:p-5 lg:p-8"
      style={{background: 'linear-gradient(160deg, #f0fdf4 0%, #f8faf8 60%, #e9f5e9 100%)'}}>

      {/* Subtle background blobs */}
      <div className="fixed top-0 right-0 w-96 h-96 pointer-events-none opacity-[0.06]"
        style={{background: 'radial-gradient(circle, #22c55e, transparent)', transform: 'translate(30%,-30%)'}}/>
      <div className="fixed bottom-0 left-0 w-80 h-80 pointer-events-none opacity-[0.06]"
        style={{background: 'radial-gradient(circle, #15803d, transparent)', transform: 'translate(-30%,30%)'}}/>

      <div className="max-w-3xl mx-auto relative z-10">
        <Header
          currentMonth={currentMonth}
          onPrevMonth={() => setCurrentMonth(prev => subMonths(prev, 1))}
          onNextMonth={() => setCurrentMonth(prev => addMonths(prev, 1))}
        />

        <StatsBar attendedDays={attendedDays} currentMonth={currentMonth} />

        {/* Calendar Card */}
        <div className="bg-white rounded-3xl border border-sage-100 p-5 sm:p-7 animate-slide-up"
          style={{boxShadow: '0 4px 32px rgba(21,128,61,0.07)'}}>

          {/* Card header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <h2 className="text-base font-black text-sage-800" style={{fontFamily: 'Tajawal, sans-serif'}}>
                تقويم الحضور
              </h2>
            </div>
            <span className="text-xs font-semibold text-sage-400 bg-sage-50 px-3 py-1 rounded-full border border-sage-100">
              اضغط على اليوم لتسجيل الحضور
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
                <svg className="animate-spin w-6 h-6 text-primary-500" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              </div>
              <p className="text-sage-400 font-semibold text-sm">جاري تحميل بيانات الحضور...</p>
            </div>
          ) : (
            <Calendar
              currentMonth={currentMonth}
              attendedDays={attendedDays}
              onDayClick={setSelectedDay}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sage-400 text-xs mt-5 font-medium">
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

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  )
}