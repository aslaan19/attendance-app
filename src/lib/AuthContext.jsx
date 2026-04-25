import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('attendance_employee')
    if (saved) {
      try { setEmployee(JSON.parse(saved)) } catch {}
    }
    setLoading(false)
  }, [])

  const login = async (phone) => {
    const cleaned = phone.replace(/\s+/g, '').replace(/^00/, '+')
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('phone', cleaned)
      .single()

    if (error || !data) return { success: false, message: 'رقم الجوال غير مسجل في النظام' }

    const emp = { id: data.id, name: data.name, phone: data.phone, role: data.role || 'employee' }
    setEmployee(emp)
    localStorage.setItem('attendance_employee', JSON.stringify(emp))

    // Return role so LoginPage can redirect correctly
    return { success: true, role: emp.role }
  }

  const logout = () => {
    setEmployee(null)
    localStorage.removeItem('attendance_employee')
  }

  return (
    <AuthContext.Provider value={{ employee, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}