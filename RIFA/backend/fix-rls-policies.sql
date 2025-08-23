-- Corrigir políticas RLS para a tabela sales
-- Execute este script no SQL Editor do Supabase

-- 1. Desabilitar RLS temporariamente para inserções
ALTER TABLE sales DISABLE ROW LEVEL SECURITY;

-- 2. Ou criar uma política que permite inserções
-- Primeiro, remova políticas existentes que possam estar bloqueando
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON sales;
DROP POLICY IF EXISTS "Enable select for authenticated users only" ON sales;
DROP POLICY IF EXISTS "Enable update for authenticated users only" ON sales;
DROP POLICY IF EXISTS "Enable delete for authenticated users only" ON sales;

-- 3. Criar políticas que permitem todas as operações (para desenvolvimento)
CREATE POLICY "Enable all operations for all users" ON sales
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- 4. Ou, se preferir manter RLS mais restritivo, use estas políticas:
-- CREATE POLICY "Enable insert for all users" ON sales
--     FOR INSERT
--     WITH CHECK (true);

-- CREATE POLICY "Enable select for all users" ON sales
--     FOR SELECT
--     USING (true);

-- CREATE POLICY "Enable update for all users" ON sales
--     FOR UPDATE
--     USING (true)
--     WITH CHECK (true);

-- CREATE POLICY "Enable delete for all users" ON sales
--     FOR DELETE
--     USING (true);

-- 5. Verificar se as políticas foram criadas
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE tablename = 'sales';
