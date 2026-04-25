import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

export default function ConfirmModal({ date, isAttended, onConfirm, onCancel, loading }) {
  const dayName  = format(date, 'EEEE', { locale: ar })
  const fullDate = format(date, 'd MMMM yyyy', { locale: ar })

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in"
      style={{background: 'rgba(15,40,20,0.4)', backdropFilter: 'blur(6px'}}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-scale-in"
        style={{boxShadow: '0 24px 80px rgba(0,0,0,0.25)'}}>

        {/* Top accent bar */}
        <div className="h-1.5 w-full" style={{
          background: isAttended
            ? 'linear-gradient(90deg, #ef4444, #f87171)'
            : 'linear-gradient(90deg, #15803d, #22c55e)'
        }}/>

        <div className="p-7">
          {/* Date display */}
          <div className="text-center mb-6">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 ${
              isAttended ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-700'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isAttended ? 'bg-red-400' : 'bg-primary-500'}`}/>
              {dayName}
            </div>
            <p className="text-3xl font-black text-sage-900" style={{fontFamily: 'Tajawal, sans-serif'}}>
              {fullDate}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-sage-100 mb-6"/>

          {/* Question */}
          <div className={`rounded-2xl p-4 mb-6 text-center ${
            isAttended ? 'bg-red-50 border border-red-100' : 'bg-primary-50 border border-primary-100'
          }`}>
            <p className={`text-base font-bold leading-relaxed ${isAttended ? 'text-red-700' : 'text-primary-800'}`}>
              {isAttended
                ? '⚠️ هل تريد إلغاء تسجيل حضورك في هذا اليوم؟'
                : '✅ هل حضرت في هذا اليوم؟'}
            </p>
            {isAttended && (
              <p className="text-xs text-red-500 mt-1.5 font-medium">سيتم حذف تسجيل الحضور لهذا اليوم</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 py-3.5 rounded-2xl font-bold text-sm border-2 border-sage-200 text-sage-600 hover:bg-sage-50 transition-all duration-200 disabled:opacity-50"
            >
              إلغاء
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-3.5 rounded-2xl text-white font-bold text-sm transition-all duration-200 disabled:opacity-70"
              style={{
                background: isAttended
                  ? 'linear-gradient(135deg, #dc2626, #f87171)'
                  : 'linear-gradient(135deg, #15803d, #22c55e)',
                boxShadow: isAttended
                  ? '0 4px 16px rgba(220,38,38,0.35)'
                  : '0 4px 16px rgba(22,163,74,0.4)'
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  جاري...
                </span>
              ) : isAttended ? 'نعم، إلغاء الحضور' : 'نعم، حضرت'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}