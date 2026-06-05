-- ============================================================
-- CATGRAMA - Abrigo Balaio de Gato
-- Schema PostgreSQL / Supabase
-- ============================================================

-- Extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum tipos
CREATE TYPE cat_sex AS ENUM ('male', 'female');
CREATE TYPE cat_status AS ENUM ('available', 'reserved', 'adopted', 'in_treatment', 'shelter');
CREATE TYPE cat_category AS ENUM ('filhotes', 'adultos', 'casos_especiais', 'fiv_felv', 'em_tratamento', 'adotados');
CREATE TYPE fiv_felv_status AS ENUM ('negative', 'positive', 'not_tested');

-- Tabela principal de gatos
CREATE TABLE cats (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(100) NOT NULL,
  slug          VARCHAR(100) NOT NULL UNIQUE,
  is_mascot     BOOLEAN DEFAULT FALSE,
  photos        TEXT[] DEFAULT '{}',
  sex           cat_sex NOT NULL,
  age_text      VARCHAR(50) NOT NULL,
  birth_date_approx DATE,
  color         VARCHAR(100) NOT NULL,
  temperament   TEXT NOT NULL,
  castrated     BOOLEAN DEFAULT FALSE,
  vaccinated    BOOLEAN DEFAULT FALSE,
  fiv_felv      fiv_felv_status DEFAULT 'not_tested',
  status        cat_status DEFAULT 'available',
  category      cat_category NOT NULL,
  story         TEXT,
  observations  TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_cats_status ON cats(status);
CREATE INDEX idx_cats_category ON cats(category);
CREATE INDEX idx_cats_sex ON cats(sex);
CREATE INDEX idx_cats_slug ON cats(slug);

-- Trigger para updated_at automático
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER cats_updated_at
  BEFORE UPDATE ON cats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Tabela de adoções (histórico)
CREATE TABLE adoptions (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cat_id      UUID REFERENCES cats(id) ON DELETE SET NULL,
  cat_name    VARCHAR(100) NOT NULL,
  adopter     VARCHAR(200),
  city        VARCHAR(100),
  notes       TEXT,
  adopted_at  DATE DEFAULT CURRENT_DATE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de depoimentos
CREATE TABLE testimonials (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       VARCHAR(100) NOT NULL,
  city       VARCHAR(100),
  cat_name   VARCHAR(100),
  text       TEXT NOT NULL,
  avatar     VARCHAR(10) DEFAULT '😊',
  active     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (Supabase)
-- ============================================================

-- Habilitar RLS
ALTER TABLE cats ENABLE ROW LEVEL SECURITY;
ALTER TABLE adoptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Leitura pública de gatos
CREATE POLICY "cats_public_read" ON cats
  FOR SELECT USING (true);

-- Escrita apenas para autenticados (admin via service role)
CREATE POLICY "cats_admin_write" ON cats
  FOR ALL USING (auth.role() = 'service_role');

-- Leitura pública de depoimentos ativos
CREATE POLICY "testimonials_public_read" ON testimonials
  FOR SELECT USING (active = true);

-- ============================================================
-- Dados iniciais (seed)
-- ============================================================

INSERT INTO cats (name, slug, is_mascot, sex, age_text, color, temperament, castrated, vaccinated, fiv_felv, status, category, story, observations) VALUES
  ('Bey', 'bey', true, 'female', '3 anos', 'Tricolor', 'Carinhosa, curiosa e dona do pedaço', true, true, 'negative', 'shelter', 'adultos', 'A Bey chegou ao abrigo pequena e nunca mais saiu. Hoje é a mascote oficial!', 'Mascote oficial. Não disponível para adoção.'),
  ('Mimi', 'mimi', false, 'female', '3 meses', 'Branca com manchas cinzas', 'Brincalhona e afetiva', false, true, 'not_tested', 'available', 'filhotes', 'Encontrada em uma caixinha de papelão na chuva.', 'Ótima para lares com crianças.'),
  ('Teo', 'teo', false, 'male', '2 meses', 'Tigrado marrom', 'Corajoso e curioso', false, true, 'not_tested', 'available', 'filhotes', 'Chegou com irmãos que já foram adotados.', 'Pode ser adotado junto com a Mimi.');

INSERT INTO testimonials (name, city, cat_name, text, avatar) VALUES
  ('Família Oliveira', 'São Paulo, SP', 'Mel', 'Adotar a Mel foi a melhor decisão da nossa vida!', '👩‍👨‍👧'),
  ('Maria Clara', 'Campinas, SP', 'Simba', 'O Simba transformou minha vida! Obrigada, Balaio de Gato!', '👩'),
  ('Família Santos', 'Santo André, SP', 'Caju', 'O Caju encheu nossa casa de alegria!', '👨‍👩‍👦');
