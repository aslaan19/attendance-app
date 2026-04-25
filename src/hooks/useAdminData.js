import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  subMonths,
} from "date-fns";

const isWeekend = (d) => {
  const day = getDay(d);
  return day === 5 || day === 6;
};

export function countWorkingDaysInMonth(month) {
  return eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  }).filter((d) => !isWeekend(d)).length;
}

export function useAdminData(selectedMonth) {
  const [employees, setEmployees] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({}); // { empId: Set<dateStr> }
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    setLoading(true);

    // Fetch all employees
    const { data: emps } = await supabase
      .from("employees")
      .select("*")
      .order("name");

    if (!emps) {
      setLoading(false);
      return;
    }
    setEmployees(emps);

    // Fetch attendance for selected month + prev 2 months for trends
    const start = format(
      startOfMonth(subMonths(selectedMonth, 2)),
      "yyyy-MM-dd",
    );
    const end = format(endOfMonth(selectedMonth), "yyyy-MM-dd");

    const { data: att } = await supabase
      .from("attendance")
      .select("employee_id, date")
      .gte("date", start)
      .lte("date", end);

    // Build map per employee per month
    const map = {};
    for (const emp of emps) map[emp.id] = [];
    if (att) {
      for (const row of att) {
        if (!map[row.employee_id]) map[row.employee_id] = [];
        map[row.employee_id].push(row.date);
      }
    }

    // Convert to sets per employee per month
    const result = {};
    for (const emp of emps) {
      result[emp.id] = {
        all: new Set(map[emp.id]),
        thisMonth: new Set(
          map[emp.id].filter((d) =>
            d.startsWith(format(selectedMonth, "yyyy-MM")),
          ),
        ),
        prev1: new Set(
          map[emp.id].filter((d) =>
            d.startsWith(format(subMonths(selectedMonth, 1), "yyyy-MM")),
          ),
        ),
        prev2: new Set(
          map[emp.id].filter((d) =>
            d.startsWith(format(subMonths(selectedMonth, 2), "yyyy-MM")),
          ),
        ),
      };
    }
    setAttendanceMap(result);
    setLoading(false);
  }, [selectedMonth]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { employees, attendanceMap, loading, refetch: fetchAll };
}
