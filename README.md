# Refugio de mascotas
Adaptación del proyecto de clase DiseñoWeb. Se mantienen funciones, props, useState, useEffect, fetch con then/catch, BrowserRouter, Express y Supabase.

## Iniciar
1. Crear un proyecto de prueba en Supabase y ejecutar `apiRefugio/base_datos.sql` una sola vez. Si ya tienes tablas, compara sus columnas antes de ejecutar; no borres tus datos. Se usa `tamano` sin ñ y `estadoSalud` y `mascotaId` entre comillas en PostgreSQL.
2. Copiar `apiRefugio/.env.example` a `.env` y completar URL y llave secreta de Supabase. No compartirla ni colocarla en React.
3. Terminal 1: `cd apiRefugio`, `npm install`, `node indexbdd.js`.
4. Terminal 2: `cd refugio_web`, `npm install`, `npm run dev`.
5. Importar `Refugio.postman_collection.json` en Postman. Comprobar los ID reales si no empiezan en 1.

## Equivalencias con el proyecto de clase
- App.jsx: BrowserRouter, Routes y Route.
- CardMascota.jsx: CardProducto.jsx, props, Link y tarjetas Bootstrap.
- Mascotas.jsx: Catalogoweb.jsx + Buscar.jsx, useEffect, fetch, map y key.
- DetalleMascota.jsx: DetalleProducto.jsx, useParams.
- Nuevo.jsx y Solicitud.jsx: formularios controlados, onChange y onSubmit.
- indexbdd.js: conexión Supabase, select, insert, eq y códigos HTTP.

## Decisiones y límites
La solicitud no equivale a una adopción confirmada. El personal puede confirmar desde SQL Editor mediante `confirmar_adopcion.sql`. No se incluye pantalla de confirmación ni autenticación de personal: el registro de mascotas es público en esta demostración local, no publicar así en producción. La validación de disponibilidad ocurre antes de insertar una solicitud; en producción conviene proteger esta regla también con una transacción o trigger. Las imágenes son un símbolo decorativo local; reemplázalas con fotos y alt descriptivos. Bootstrap se carga por CDN. No se incluyeron credenciales ni node_modules. No se han certificado W3C/Lighthouse ni ejecutado pruebas contra Supabase real. Las versiones de dependencias se conservaron del ZIP original.

## Adaptación al informe v2
Seis vistas según los bocetos de páginas 6–9: navegación visible, inicio con tres pasos, catálogo con contadores y reintento, detalle con bloqueo de adoptadas, solicitud con resumen de mascota y teléfono/motivo, registro con estado inicial y página 404. Diseño gris de los wireframes, ilustraciones locales provisionales. La fecha de solicitud se genera en Express. Si ya ejecutaste el SQL anterior, usa `actualizar_bd.sql` en lugar de recrear tablas; compara columnas primero. Para confirmar adopciones se conserva `confirmar_adopcion.sql` (operación manual del personal). La API no ofrece autenticación ni confirmación desde una pantalla administrativa. Las ilustraciones se pueden sustituir por fotos.
