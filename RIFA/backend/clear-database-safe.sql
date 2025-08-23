-- Script SEGURO para limpar completamente o banco de dados
-- Execute este script no SQL Editor do Supabase para começar do zero
-- TRUNCATE é mais rápido e eficiente que DELETE

-- Limpar a tabela de vendas (sales) - mais rápido que DELETE
TRUNCATE TABLE sales RESTART IDENTITY CASCADE;

-- Limpar a tabela de usuários (users) - mais rápido que DELETE
TRUNCATE TABLE users RESTART IDENTITY CASCADE;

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
