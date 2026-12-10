CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ==========================================
-- EMPRESAS
-- ==========================================

CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    legal_name VARCHAR(180) NOT NULL,
    trade_name VARCHAR(180),
    tax_id VARCHAR(20),
    email VARCHAR(180),
    phone VARCHAR(40),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- USUÁRIOS
-- ==========================================

CREATE TABLE app_users (
    id UUID PRIMARY KEY,
    company_id UUID REFERENCES companies(id),

    full_name VARCHAR(180) NOT NULL,
    email VARCHAR(180) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,

    role VARCHAR(30) DEFAULT 'operator',

    active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- CATEGORIAS
-- ==========================================

CREATE TABLE financial_categories (
    id UUID PRIMARY KEY,

    company_id UUID REFERENCES companies(id),

    name VARCHAR(150) NOT NULL,

    direction VARCHAR(20),

    dre_group VARCHAR(100),

    active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- LANÇAMENTOS FINANCEIROS
-- ==========================================

CREATE TABLE financial_entries (
    id UUID PRIMARY KEY,

    company_id UUID REFERENCES companies(id),

    category_id UUID REFERENCES financial_categories(id),

    entry_type VARCHAR(20),

    description VARCHAR(255),

    amount NUMERIC(15,2),

    competence_date DATE,

    settled_at DATE,

    status VARCHAR(20),

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- CONTAS A RECEBER
-- ==========================================

CREATE TABLE accounts_receivable (
    id UUID PRIMARY KEY,

    company_id UUID REFERENCES companies(id),

    customer_name VARCHAR(255),

    document_number VARCHAR(100),

    due_date DATE,

    amount NUMERIC(15,2),

    status VARCHAR(30),

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- CONTAS A PAGAR
-- ==========================================

CREATE TABLE accounts_payable (
    id UUID PRIMARY KEY,

    company_id UUID REFERENCES companies(id),

    supplier_name VARCHAR(255),

    document_number VARCHAR(100),

    due_date DATE,

    amount NUMERIC(15,2),

    status VARCHAR(30),

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- ÍNDICES
-- ==========================================

CREATE INDEX idx_company_email
ON app_users(email);

CREATE INDEX idx_category_company
ON financial_categories(company_id);

CREATE INDEX idx_entry_company
ON financial_entries(company_id);

CREATE INDEX idx_receivable_company
ON accounts_receivable(company_id);

CREATE INDEX idx_payable_company
ON accounts_payable(company_id);