import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function ProtectedRoute({ children }) {
  const { employee, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #f0fdf4, #f8faf8)'}}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{background: 'linear-gradient(135deg, #15803d, #22c55e)'}}>
            <svg className="animate-spin w-7 h-7 text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
          <p className="text-sage-500 font-medium text-sm">جاري التحقق...</p>
        </div>
      </div>
    )
  }

  if (!employee) {
    return <Navigate to="/login" replace />
    if (employee.role === 'admin') return <Navigate to="/admin" replace />  // ← أضف هذا

  }

  return children
}
