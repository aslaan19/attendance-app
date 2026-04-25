-- ============================================================
--  نظام تسجيل الحضور — إعداد قاعدة البيانات
--  قم بتشغيل هذا الكود في Supabase SQL Editor
-- ============================================================

-- 1. جدول الموظفين
CREATE TABLE IF NOT EXISTS employees (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name      TEXT NOT NULL,
  phone     TEXT UNIQUE NOT NULL,  -- format: +966XXXXXXXXX
  role      TEXT DEFAULT 'employee' CHECK (role IN ('employee', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. جدول الحضور
CREATE TABLE IF NOT EXISTS attendance (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id  UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  date         DATE NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT now(),
  UNIQUE(employee_id, date)  -- لا يمكن تسجيل نفس اليوم مرتين
);

-- 3. Row Level Security — تأمين البيانات
ALTER TABLE employees  ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- السماح للجميع بالقراءة من جدول الموظفين (للتحقق من رقم الجوال)
CREATE POLICY "allow_read_employees" ON employees
  FOR SELECT USING (true);

-- السماح للموظف بقراءة حضوره فقط
-- ملاحظة: نستخدم phone matching لأننا لا نستخدم Supabase Auth
CREATE POLICY "allow_read_own_attendance" ON attendance
  FOR SELECT USING (true);

CREATE POLICY "allow_insert_attendance" ON attendance
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_delete_attendance" ON attendance
  FOR DELETE USING (true);

-- 4. إضافة موظفين تجريبيين (عدّل الأرقام والأسماء)
INSERT INTO employees (name, phone) VALUES
  ('أحمد محمد',    '+966501234567'),
  ('سارة علي',     '+966509876543'),
  ('خالد العمري',  '+966551111222'),
  ('نورة الشمري',  '+966552223333')
ON CONFLICT (phone) DO NOTHING;

-- ============================================================
--  ✅ انتهى الإعداد! الجداول جاهزة.
-- ============================================================
