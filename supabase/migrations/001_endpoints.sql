-- MockSpire: Mock Endpoint Configuration Storage
-- Migration 001: Create mock_endpoints table

CREATE TABLE IF NOT EXISTS mock_endpoints (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  anonymous_token TEXT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT,
  schema JSONB NOT NULL,
  config JSONB DEFAULT '{"delay": 0, "pagination": true, "pageSize": 10, "errorRate": 0}',
  is_active BOOLEAN DEFAULT TRUE,
  request_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_mock_endpoints_slug ON mock_endpoints(slug);
CREATE INDEX IF NOT EXISTS idx_mock_endpoints_user_id ON mock_endpoints(user_id);
CREATE INDEX IF NOT EXISTS idx_mock_endpoints_anonymous_token ON mock_endpoints(anonymous_token);
CREATE INDEX IF NOT EXISTS idx_mock_endpoints_is_active ON mock_endpoints(is_active);

-- Row Level Security
ALTER TABLE mock_endpoints ENABLE ROW LEVEL SECURITY;

-- Authenticated users can manage their own endpoints
CREATE POLICY "Users manage own endpoints"
  ON mock_endpoints
  FOR ALL
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Anyone can read active endpoints (needed for mock API handler)
CREATE POLICY "Anyone can read active endpoints"
  ON mock_endpoints
  FOR SELECT
  USING (is_active = TRUE);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON mock_endpoints
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
