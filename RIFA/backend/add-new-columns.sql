-- Script para adicionar as novas colunas na tabela sales
-- Execute este script no SQL Editor do Supabase

-- Adicionar novas colunas para rastreamento e aprovação
ALTER TABLE sales 
ADD COLUMN IF NOT EXISTS payment_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS payment_data JSONB,
ADD COLUMN IF NOT EXISTS approval_notes TEXT,
ADD COLUMN IF NOT EXISTS approved_by VARCHAR(255),
ADD COLUMN IF NOT EXISTS approval_date TIMESTAMP;

-- Verificar se as colunas foram criadas
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'sales' 
AND column_name IN ('payment_id', 'payment_data', 'approval_notes', 'approved_by', 'approval_date')
ORDER BY column_name;
