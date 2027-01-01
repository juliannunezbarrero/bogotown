-- Quién es cada quien: la huella de un código al azar que sólo tiene su navegador. Sin correo, IP ni nada más.
CREATE TABLE jugadores (
  numero INTEGER PRIMARY KEY,    -- el #27 que distingue dos apodos iguales
  huella TEXT NOT NULL UNIQUE,   -- SHA-256 del código
  apodo TEXT NOT NULL
) STRICT;
-- La mejor serie de cada jugador en cada semana.
CREATE TABLE marcas (
  semana TEXT NOT NULL,          -- el lunes en que empezó, en Bogotá
  jugador INTEGER NOT NULL REFERENCES jugadores (numero) ON DELETE CASCADE,
  cancha TEXT NOT NULL,
  puntos INTEGER NOT NULL,
  tiros TEXT NOT NULL,           -- JSON con los diez lanzamientos, para poder revisarlos
  fecha INTEGER NOT NULL,        -- milisegundos; en empate va primero quien llegó antes
  PRIMARY KEY (semana, jugador)
) STRICT, WITHOUT ROWID;
CREATE INDEX marcas_puesto ON marcas (semana, puntos DESC, fecha);
CREATE INDEX marcas_cancha ON marcas (semana, cancha, puntos DESC, fecha);
CREATE INDEX marcas_jugador ON marcas (jugador);
-- Series empezadas. El servidor pone la semilla del pulso, para que nadie escoja una que le sirva. Cada una se usa una vez.
CREATE TABLE series (
  id TEXT PRIMARY KEY,
  semilla INTEGER NOT NULL,
  creada INTEGER NOT NULL
) STRICT, WITHOUT ROWID;
CREATE INDEX series_creada ON series (creada);
