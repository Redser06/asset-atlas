-- asset-atlas initial schema

-- 1. Asset Categories (e.g., HVAC, Roof, Electrical, Appliances)
CREATE TABLE asset_categories (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    default_lifespan_years int,
    created_at timestamp with time zone DEFAULT now()
);

-- 2. Home Assets (The core inventory)
CREATE TABLE assets (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id uuid REFERENCES asset_categories(id) ON DELETE SET NULL,
    name text NOT NULL,
    brand text,
    model_number text,
    install_date date,
    expected_life_years int,
    current_health_score int CHECK (current_health_score >= 0 AND current_health_score <= 100),
    replacement_cost_est numeric,
    notes text,
    created_at timestamp with time zone DEFAULT now()
);

-- 3. Equity Impact Rules (How specific asset states affect home value)
-- Example: "Old Boiler" -> -€5000, "New Heat Pump" -> +€15000
CREATE TABLE equity_rules (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id uuid REFERENCES asset_categories(id) ON DELETE CASCADE,
    condition_threshold int, -- e.g., if health < 30%
    value_impact numeric,
    rule_description text,
    created_at timestamp with time zone DEFAULT now()
);

-- 4. Maintenance Logs
CREATE TABLE maintenance_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id uuid REFERENCES assets(id) ON DELETE CASCADE,
    service_date date NOT NULL,
    provider text,
    cost numeric,
    description text,
    created_at timestamp with time zone DEFAULT now()
);

-- 5. Document Vault (Linked to Assets)
CREATE TABLE asset_documents (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id uuid REFERENCES assets(id) ON DELETE CASCADE,
    name text NOT NULL,
    file_path text NOT NULL,
    expiry_date date,
    created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS for all tables
ALTER TABLE asset_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE equity_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all for authenticated users" ON asset_categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON assets FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON equity_rules FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON maintenance_logs FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON asset_documents FOR ALL USING (auth.role() = 'authenticated');
