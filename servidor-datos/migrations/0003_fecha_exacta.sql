-- Segundos desde 1970, en UTC. Dejan ordenar las partidas y ver qué pasó en un momento preciso, como una publicación.
-- dia y hora siguen: por ellos se agrupa y se borra. Lo de antes queda en NULL. Para leerlas en hora de Bogotá:
-- datetime(creada,'unixepoch','-5 hours')
ALTER TABLE sesiones ADD COLUMN creada INTEGER;        -- cuando llegó el primer aviso de la partida
ALTER TABLE sesiones ADD COLUMN ultimo_aviso INTEGER;  -- cuando llegó el último
