-- Esquema de la base de datos del sistema de inventario
CREATE TABLE IF NOT EXISTS productos (
  id        SERIAL PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL,
  categoria VARCHAR(50)  NOT NULL DEFAULT 'General',
  precio    NUMERIC(12,2) NOT NULL CHECK (precio >= 0),
  stock     INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  creado_en TIMESTAMP NOT NULL DEFAULT NOW()
);
