-- Para entender qué pasa y no sólo cómo corre: hora, quién vuelve, de dónde llega, equipo exacto, paso de la carga y eventos.
-- Lo de antes queda en NULL. jugador es un número al azar guardado en el navegador: une las partidas de un mismo navegador
-- y no dice de quién es. Sigue sin haber IP, nombre, coordenadas ni nombre de sala.
ALTER TABLE sesiones ADD COLUMN hora INTEGER;    -- 0 a 23, de Bogotá, en que empezó
ALTER TABLE sesiones ADD COLUMN jugador TEXT;
ALTER TABLE sesiones ADD COLUMN origen TEXT;     -- X, Instagram, Google, directo… nunca el enlace
ALTER TABLE sesiones ADD COLUMN modelo TEXT;     -- «SM-S911B», «iPhone14,5» o, si no lo dice, «iPhone 393x852»
ALTER TABLE sesiones ADD COLUMN tarjeta TEXT;    -- la tarjeta gráfica con su nombre
ALTER TABLE sesiones ADD COLUMN etapa TEXT;      -- en qué paso de la carga iba; listo si abrió
ALTER TABLE sesiones ADD COLUMN eventos TEXT;    -- JSON: [[segundo de juego, qué, cuál], …], 70 como mucho
ALTER TABLE sesiones ADD COLUMN zona_mas TEXT;   -- donde más tiempo jugó
CREATE INDEX sesiones_dia ON sesiones (dia);     -- las consultas y el borrado leen por fecha
