
-- TABLA DE DOCENTES (TEACHERS)
CREATE TABLE teachers (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    password TEXT NOT NULL,
    recovery_code TEXT,
    cellphone TEXT,
    phone TEXT,
    institutional_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- TABLA DE PLANES ACADÉMICOS (ACADEMIC PLANS)
CREATE TABLE academic_plans (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES teachers(code) ON DELETE CASCADE,
    subject TEXT,
    content JSONB NOT NULL,
    last_modified BIGINT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_plans ENABLE ROW LEVEL SECURITY;

-- Políticas para Teachers
CREATE POLICY "Permitir lectura pública de docentes" ON teachers FOR SELECT USING (true);
CREATE POLICY "Permitir inserción propia" ON teachers FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización propia" ON teachers FOR UPDATE USING (true);

-- Políticas para Academic Plans
CREATE POLICY "Permitir lectura pública de planes" ON academic_plans FOR SELECT USING (true);
CREATE POLICY "Permitir gestión de planes propios" ON academic_plans FOR ALL USING (true);

-- Nota: Para producción real, se recomienda endurecer las políticas de RLS
-- vinculándolas con auth.uid() si usas Supabase Auth, pero para este caso 
-- simplificado usaremos estas reglas abiertas.
