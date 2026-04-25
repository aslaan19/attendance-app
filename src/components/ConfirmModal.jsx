import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

export default function ConfirmModal({ date, isAttended, onConfirm, onCancel, loading }) {
  const dayName  = format(date, 'EEEE', { locale: ar })
  const fullDate = format(date, 'd MMMM yyyy', { locale: ar })

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center anim-fade-in safe-bottom"
      style={{background:'rgba(10,30,15,0.5)', backdropFilter:'blur(6px)'}}
      onClick={e => e.target === e.currentTarget && onCancel()}>

      {/* Bottom sheet */}
      <div className="bg-white w-full max-w-lg rounded-t-3xl overflow-hidden anim-slide-up"
        style={{boxShadow:'0 -8px 48px rgba(0,0,0,0.2)'}}>

        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-sage-200"/>
        </div>

        {/* Color strip */}
        <div className="mx-5 mt-3 rounded-2xl h-1.5" style={{
          background: isAttended
            ? 'linear-gradient(90deg,#ef4444,#f87171)'
            : 'linear-gradient(90deg,#14532d,#22c55e)'
        }}/>

        <div className="px-5 pt-5 pb-8">
          {/* Date */}
          <div className="text-center mb-5">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black mb-3 ${
              isAttended ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-700'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isAttended ? 'bg-red-400' : 'bg-primary-500'}`}/>
              {dayName}
            </span>
            <p className="text-3xl font-black text-sage-900" style={{fontFamily:'Tajawal,sans-serif'}}>{fullDate}</p>
          </div>

          {/* Question box */}
          <div className={`rounded-2xl p-4 mb-5 border ${
            isAttended ? 'bg-red-50 border-red-100' : 'bg-primary-50 border-primary-100'
          }`}>
            <p className={`text-base font-black text-center leading-relaxed ${
              isAttended ? 'text-red-700' : 'text-primary-800'
            }`}>
              {isAttended ? '⚠️ هل تريد إلغاء تسجيل الحضور في هذا اليوم؟' : '✅ هل حضرت في هذا اليوم؟'}
            </p>
            {isAttended && (
              <p className="text-xs text-red-400 text-center mt-1.5 font-semibold">سيتم حذف تسجيل الحضور نهائياً</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button onClick={onCancel} disabled={loading}
              className="flex-1 py-4 rounded-2xl font-black text-sm border-2 border-sage-200 text-sage-500 hover:bg-sage-50 transition-all active:scale-95">
              إلغاء
            </button>
            <button onClick={onConfirm} disabled={loading}
              className="flex-1 py-4 rounded-2xl text-white font-black text-sm transition-all active:scale-95 disabled:opacity-70"
              style={{
                background: isAttended
                  ? 'linear-gradient(135deg,#dc2626,#ef4444)'
                  : 'linear-gradient(135deg,#14532d,#22c55e)',
                boxShadow: isAttended
                  ? '0 6px 20px rgba(220,38,38,0.35)'
                  : '0 6px 20px rgba(21,128,61,0.4)'
              }}>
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