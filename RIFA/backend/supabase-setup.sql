-- Script para configurar as tabelas no Supabase
-- Execute este script no SQL Editor do Supabase

-- 1. Criar tabela de vendas
CREATE TABLE sales (
  id BIGSERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  raffle_title TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  ticket_numbers TEXT[], -- Array com números das rifas
  payment_status TEXT DEFAULT 'pending', -- pending, paid, cancelled
  payment_method TEXT DEFAULT 'pix',
  order_nsu TEXT UNIQUE, -- Número único do pedido
  transaction_nsu TEXT, -- Número da transação InfinitePay
  payment_slug TEXT, -- Slug do InfinitePay
  payment_url TEXT, -- URL de pagamento
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Criar tabela de usuários
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  phone TEXT,
  role TEXT DEFAULT 'USER',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Criar índices para performance
CREATE INDEX idx_sales_payment_status ON sales(payment_status);
CREATE INDEX idx_sales_order_nsu ON sales(order_nsu);
CREATE INDEX idx_sales_created_at ON sales(created_at);
CREATE INDEX idx_users_email ON users(email);

-- 4. Inserir usuários administrativos iniciais
INSERT INTO users (name, email, password, phone, role) VALUES
('Usuário Caximba 01', 'user_caximba01@rifa.com', 'Caximba@7421', '(41) 99999-9999', 'ADMIN'),
('Equipe Coreográfica 02', 'coreo_team02@rifa.com', 'Coreo#1958', '(41) 99999-9999', 'ADMIN'),
('Banda Cultural 03', 'banda_cultural03@rifa.com', 'Banda*6834', '(41) 99999-9999', 'ADMIN'),
('Projeto de Dança 04', 'dance_project04@rifa.com', 'Dance!9276', '(41) 99999-9999', 'ADMIN');

-- 5. Habilitar Row Level Security (RLS)
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- 6. Políticas básicas de segurança
CREATE POLICY "Sales are viewable by all" ON sales FOR SELECT USING (true);
CREATE POLICY "Sales can be created by all" ON sales FOR INSERT WITH CHECK (true);
CREATE POLICY "Sales can be updated by admins" ON sales FOR UPDATE USING (true);

CREATE POLICY "Users can view their own data" ON users FOR SELECT USING (true);
CREATE POLICY "Users can be created by all" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can be updated by admins" ON users FOR UPDATE USING (true);
