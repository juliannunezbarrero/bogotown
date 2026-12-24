-- Una fila por partida. Sin IP, sin agente de usuario, sin coordenadas y sin nada que sirva para volver a reconocer a alguien.
CREATE TABLE sesiones (
  id TEXT PRIMARY KEY,        -- al azar, sólo vive en la memoria de esa partida
  dia TEXT NOT NULL,          -- fecha de Bogotá en que empezó
  envio INTEGER NOT NULL,     -- 1 a 12: cuál aviso fue el último
  version TEXT NOT NULL,
  pais TEXT,                  -- dos letras
  idioma TEXT,
  tipo TEXT,                  -- celular, tableta o computador
  sistema TEXT,
  sistema_version INTEGER,
  navegador TEXT,
  navegador_version INTEGER,
  gpu TEXT,                   -- familia, no el modelo
  memoria REAL,               -- GB, aproximados por el navegador
  nucleos TEXT,               -- rango
  pantalla TEXT,              -- megapíxeles, en rangos
  dibujo TEXT,                -- megapíxeles que de verdad dibuja el juego, en rangos
  calidad TEXT,               -- auto, fluida, equilibrada o alta
  ahorro TEXT,                -- auto, si o no
  limitado INTEGER,           -- 1 si al enviar iba a 30 cuadros por el ahorro
  paso INTEGER,               -- paso gráfico, 0 es el mejor (nivelGrafico.js)
  bajadas INTEGER,            -- veces que el juego bajó de paso
  cargo INTEGER NOT NULL,     -- 1 si terminó de cargar
  carga_ms INTEGER,           -- lo que tardó o, con cargo en 0, lo que llevaba esperando
  jugado_s INTEGER,           -- sin pausas, cargas ni pestaña oculta
  fps REAL,                   -- mediana
  ms_p95 REAL,                -- tiempo entre cuadros que sólo supera el 5 %
  cortes INTEGER,             -- cuadros de 100 ms o más
  zona TEXT,                  -- el lugar conocido más cercano a donde peor corrió
  zona_fps REAL,
  webgl TEXT,                 -- bien, perdido o no hay
  errores INTEGER,
  error TEXT,                 -- el primero, recortado y sin direcciones
  en_linea INTEGER,           -- 1 si entró a una sala
  cierre INTEGER              -- 1 si el último aviso fue al salir o esconder la pestaña
) STRICT, WITHOUT ROWID;
