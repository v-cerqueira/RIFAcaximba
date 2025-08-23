-- Script para criar as tabelas no Supabase
-- Execute este script no SQL Editor do Supabase

-- Tabela sales
CREATE TABLE IF NOT EXISTS sales (
    id BIGSERIAL PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    raffle_title VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    ticket_numbers TEXT[] DEFAULT '{}',
    payment_status VARCHAR(50) DEFAULT 'pending',
    payment_method VARCHAR(50) DEFAULT 'pix',
    order_nsu VARCHAR(255) UNIQUE,
    transaction_nsu VARCHAR(255),
    payment_slug VARCHAR(500),
    payment_url VARCHAR(500),
    receipt_url VARCHAR(500),
    capture_method VARCHAR(50),
    installments INTEGER DEFAULT 1,
    sold_tickets INTEGER DEFAULT 0,
    user_id VARCHAR(255),
    raffle_id VARCHAR(255),
    admin_updated_at TIMESTAMP,
    payment_id VARCHAR(255),
    payment_data JSONB,
    approval_notes TEXT,
    approved_by VARCHAR(255),
    approval_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela users
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(50) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_sales_customer_email ON sales(customer_email);
CREATE INDEX IF NOT EXISTS idx_sales_payment_status ON sales(payment_status);
CREATE INDEX IF NOT EXISTS idx_sales_order_nsu ON sales(order_nsu);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_sales_updated_at 
    BEFORE UPDATE ON sales 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Inserir usuários administrativos padrão
INSERT INTO users (name, email, password, role) VALUES
    ('Caximba Admin', 'user_caximba01@rifa.com', '$2b$10$hash_placeholder', 'ADMIN'),
    ('Coreo Team', 'coreo_team02@rifa.com', '$2b$10$hash_placeholder', 'ADMIN'),
    ('Banda Cultural', 'banda_cultural03@rifa.com', '$2b$10$hash_placeholder', 'ADMIN'),
    ('Dance Project', 'dance_project04@rifa.com', '$2b$10$hash_placeholder', 'ADMIN')
ON CONFLICT (email) DO NOTHING;
