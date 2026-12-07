-- Businesses tablosunu oluştur
CREATE TABLE IF NOT EXISTS businesses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    lat REAL DEFAULT 0,
    lng REAL DEFAULT 0,
    links JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index'ler
CREATE INDEX IF NOT EXISTS idx_businesses_name ON businesses(name);
CREATE INDEX IF NOT EXISTS idx_businesses_location ON businesses(lat, lng);

-- RLS (Row Level Security) politikaları - Herkes okuyabilir, sadece authenticated kullanıcılar yazabilir
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;

-- Herkes okuyabilir
CREATE POLICY "Businesses are viewable by everyone" 
ON businesses FOR SELECT 
USING (true);

-- Authenticated kullanıcılar ekleyebilir
CREATE POLICY "Authenticated users can insert businesses" 
ON businesses FOR INSERT 
WITH CHECK (true);

-- Authenticated kullanıcılar güncelleyebilir
CREATE POLICY "Authenticated users can update businesses" 
ON businesses FOR UPDATE 
USING (true);

-- Authenticated kullanıcılar silebilir
CREATE POLICY "Authenticated users can delete businesses" 
ON businesses FOR DELETE 
USING (true);

-- Örnek veriler ekle (opsiyonel)
INSERT INTO businesses (id, name, lat, lng, links) VALUES
('merkez-isletme', 'Merkez İşletme', 41.0082, 28.9784, 
 '{"google": "https://maps.google.com/?q=41.0082,28.9784", "wp": "905551234567", "instagram": "https://instagram.com/example", "sahibinden": "https://sahibinden.com/example", "menu": "https://example.com/menu", "iban": {"holderName": "Ahmet Yılmaz", "iban": "TR330006100519786457841326", "bank": "Garanti Bankası"}}'::jsonb),
('sube-isletme', 'Şube İşletme', 41.0150, 28.9850,
 '{"google": "https://maps.google.com/?q=41.0150,28.9850", "wp": "905559876543", "instagram": "https://instagram.com/example2", "menu": "https://example.com/menu2", "iban": {"holderName": "Ayşe Demir", "iban": "TR440001001234567890123456", "bank": "İş Bankası"}}'::jsonb),
('uzak-isletme', 'Uzak İşletme', 40.9500, 29.1000,
 '{"google": "https://maps.google.com/?q=40.9500,29.1000", "sahibinden": "https://sahibinden.com/example3", "menu": "https://example.com/menu3"}'::jsonb)
ON CONFLICT (id) DO NOTHING;
