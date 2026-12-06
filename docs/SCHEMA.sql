-- PostgreSQL 16 Schema: Art Showcase & Commission Platform
-- Standard: ULID CHAR(26) Primary Keys, Dynamic Master Tables, & Payment Gateway Transactions

CREATE TABLE users (
    id CHAR(26) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ARTIST' CHECK (role IN ('ARTIST', 'ADMIN')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
    id CHAR(26) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE commission_rules (
    id CHAR(26) PRIMARY KEY,
    rule_type VARCHAR(10) NOT NULL CHECK (rule_type IN ('DO', 'DONT')),
    content VARCHAR(255) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE artworks (
    id CHAR(26) PRIMARY KEY,
    category_id CHAR(26) NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(170) NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT NOT NULL,
    is_commission_work BOOLEAN NOT NULL DEFAULT FALSE,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE commission_packages (
    id CHAR(26) PRIMARY KEY,
    category_id CHAR(26) NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    base_price_idr INTEGER NOT NULL CHECK (base_price_idr >= 0),
    base_price_usd INTEGER NOT NULL DEFAULT 0 CHECK (base_price_usd >= 0),
    estimated_days INTEGER NOT NULL DEFAULT 7,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE commission_addons (
    id CHAR(26) PRIMARY KEY,
    category_id CHAR(26) REFERENCES categories(id) ON DELETE SET NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    price_idr INTEGER NOT NULL CHECK (price_idr >= 0),
    price_usd INTEGER NOT NULL DEFAULT 0 CHECK (price_usd >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
    id CHAR(26) PRIMARY KEY,
    order_code VARCHAR(32) NOT NULL UNIQUE,
    client_name VARCHAR(100) NOT NULL,
    client_contact_type VARCHAR(20) NOT NULL CHECK (client_contact_type IN ('WHATSAPP', 'DISCORD', 'EMAIL', 'INSTAGRAM')),
    client_contact_value VARCHAR(120) NOT NULL,
    package_id CHAR(26) NOT NULL REFERENCES commission_packages(id) ON DELETE RESTRICT,
    brief_notes TEXT NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'IDR' CHECK (currency IN ('IDR', 'USD')),
    payment_scheme VARCHAR(10) NOT NULL CHECK (payment_scheme IN ('FULL', 'DP_50')),
    payment_status VARCHAR(20) NOT NULL DEFAULT 'UNPAID' CHECK (payment_status IN ('UNPAID', 'DP_VERIFIED', 'PAID_FULL')),
    order_status VARCHAR(20) NOT NULL DEFAULT 'UNPAID_DP' CHECK (
        order_status IN (
            'UNPAID_DP',
            'QUEUED',
            'PROGRESS_1',
            'REVISION_1',
            'PROGRESS_2',
            'PROGRESS_3',
            'COMPLETED',
            'HANDOVER',
            'CANCELLED'
        )
    ),
    base_price_snapshot INTEGER NOT NULL,
    addons_total_snapshot INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    dp_amount INTEGER NOT NULL,
    remaining_amount INTEGER NOT NULL,
    preview_image_url TEXT,
    handover_drive_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE payment_transactions (
    id CHAR(26) PRIMARY KEY,
    order_id CHAR(26) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    installment_type VARCHAR(15) NOT NULL CHECK (installment_type IN ('FULL', 'DP_50', 'FINAL_50')),
    gateway_provider VARCHAR(30) NOT NULL DEFAULT 'XENDIT',
    external_invoice_id VARCHAR(120) NOT NULL UNIQUE,
    idempotency_key VARCHAR(120) NOT NULL UNIQUE,
    checkout_url TEXT NOT NULL,
    currency VARCHAR(3) NOT NULL CHECK (currency IN ('IDR', 'USD')),
    amount INTEGER NOT NULL CHECK (amount > 0),
    fee_bearer VARCHAR(10) NOT NULL DEFAULT 'CLIENT' CHECK (fee_bearer IN ('CLIENT', 'ARTIST')),
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PAID', 'EXPIRED', 'FAILED')),
    paid_at TIMESTAMPTZ,
    raw_webhook_payload JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_addons (
    order_id CHAR(26) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    addon_id CHAR(26) NOT NULL REFERENCES commission_addons(id) ON DELETE RESTRICT,
    price_snapshot INTEGER NOT NULL,
    PRIMARY KEY (order_id, addon_id)
);

CREATE TABLE order_references (
    id CHAR(26) PRIMARY KEY,
    order_id CHAR(26) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_status_logs (
    id CHAR(26) PRIMARY KEY,
    order_id CHAR(26) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    changed_by CHAR(26) REFERENCES users(id) ON DELETE SET NULL,
    from_status VARCHAR(20),
    to_status VARCHAR(20) NOT NULL,
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_artworks_category_id ON artworks(category_id);
CREATE INDEX idx_packages_category_id ON commission_packages(category_id);
CREATE INDEX idx_orders_order_code ON orders(order_code);
CREATE INDEX idx_orders_status ON orders(order_status);
CREATE INDEX idx_payment_transactions_order_id ON payment_transactions(order_id);
