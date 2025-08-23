-- Script para limpar completamente o banco de dados
-- Execute este script no SQL Editor do Supabase para começar do zero

-- Limpar a tabela de vendas (sales)
DELETE FROM sales;

-- Limpar a tabela de usuários (users)
DELETE FROM users;

-- Resetar as sequências de ID (opcional, mas recomendado)
-- Isso garante que os próximos registros comecem do ID 1
ALTER SEQUENCE IF EXISTS sales_id_seq RESTART WITH 1;
ALTER SEQUENCE IF EXISTS users_id_seq RESTART WITH 1;

-- Verificar se as tabelas estão vazias
SELECT 
    'sales' as tabela,
    COUNT(*) as total_registros
FROM sales
UNION ALL
SELECT 
    'users' as tabela,
    COUNT(*) as total_registros
FROM users;

-- Mensagem de confirmação
SELECT 'Banco de dados limpo com sucesso! Todas as tabelas estão vazias.' as status;
