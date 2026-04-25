import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function AdminRoute({ children }) {
  const { employee, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background:'#0f172a'}}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#14532d,#16a34a)'}}>
            <svg className="animate-spin w-6 h-6 text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
          <p className="text-slate-400 font-medium text-sm">جاري التحقق من الصلاحيات...</p>
        </div>
      </div>
    )
  }

  if (!employee) return <Navigate to="/login" replace />
  if (employee.role !== 'admin') return <Navigate to="/dashboard" replace />

  return children
}