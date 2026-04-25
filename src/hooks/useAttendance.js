import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { format, startOfMonth, endOfMonth } from 'date-fns'

export function useAttendance(employeeId, currentMonth) {
  const [attendedDays, setAttendedDays] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const fetchAttendance = useCallback(async () => {
    if (!employeeId) return
    setLoading(true)

    const start = format(startOfMonth(currentMonth), 'yyyy-MM-dd')
    const end = format(endOfMonth(currentMonth), 'yyyy-MM-dd')

    const { data, error } = await supabase
      .from('attendance')
      .select('date')
      .eq('employee_id', employeeId)
      .gte('date', start)
      .lte('date', end)

    if (!error && data) {
      setAttendedDays(new Set(data.map(r => r.date)))
    }
    setLoading(false)
  }, [employeeId, currentMonth])

  useEffect(() => {
    fetchAttendance()
  }, [fetchAttendance])

  const markAttendance = async (date) => {
    setActionLoading(true)
    const dateStr = format(date, 'yyyy-MM-dd')

    const { error } = await supabase
      .from('attendance')
      .insert({ employee_id: employeeId, date: dateStr })

    if (!error) {
      setAttendedDays(prev => new Set([...prev, dateStr]))
    }
    setActionLoading(false)
    return !error
  }

  const removeAttendance = async (date) => {
    setActionLoading(true)
    const dateStr = format(date, 'yyyy-MM-dd')

    const { error } = await supabase
      .from('attendance')
      .delete()
      .eq('employee_id', employeeId)
      .eq('date', dateStr)

    if (!error) {
      setAttendedDays(prev => {
        const next = new Set(prev)
        next.delete(dateStr)
        return next
      })
    }
    setActionLoading(false)
    return !error
  }

  return { attendedDays, loading, actionLoading, markAttendance, removeAttendance }
}
