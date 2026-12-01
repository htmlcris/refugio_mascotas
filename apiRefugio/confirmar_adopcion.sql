-- El personal ejecuta este ejemplo desde el SQL Editor de Supabase.
-- Sustituir 1 por el ID de la solicitud que se desea aprobar.
-- La actualización de ambos registros se realiza en una sola sentencia.
WITH elegida AS (
 SELECT id, "mascotaId" FROM solicitudes WHERE id = 1 AND confirmado = false
), mascota_actualizada AS (
 UPDATE mascotas SET adoptado = true
 WHERE id = (SELECT "mascotaId" FROM elegida) AND adoptado = false
 RETURNING id
)
UPDATE solicitudes SET confirmado = true
WHERE id = (SELECT id FROM elegida)
AND "mascotaId" IN (SELECT id FROM mascota_actualizada);
