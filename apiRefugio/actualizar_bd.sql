-- Solo para quien ya ejecutó base_datos.sql de la versión anterior.
ALTER TABLE mascotas ALTER COLUMN edad TYPE numeric;
ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS telefono text;
ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS motivo text;
ALTER TABLE solicitudes ALTER COLUMN fecha SET DEFAULT CURRENT_DATE;
-- Los registros históricos pueden conservar NULL en los nuevos campos.
-- La API exige ambos campos para las nuevas solicitudes.
