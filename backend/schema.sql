-- Base de datos: tickets_ia
-- Guarda cada ticket clasificado, para historial/auditoría

CREATE TABLE IF NOT EXISTS tickets_clasificados (
    id SERIAL PRIMARY KEY,
    texto_ticket TEXT NOT NULL,
    resultado_ia JSONB NOT NULL,
    fecha TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tickets_fecha ON tickets_clasificados (fecha);
