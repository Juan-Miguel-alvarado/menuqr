# Decisiones

Decisiones tomadas sin preguntar, con su motivo.

1. **Supabase en `us-east-1`.** Es la región más cercana a Colombia con menor latencia típica (Bogotá → Virginia).
2. **Precios en pesos enteros (`int`).** El COP no usa centavos en la práctica; evita errores de redondeo.
3. **Los pedidos se crean con la función `place_order()` (security definer).** El cliente nunca escribe directo en `orders`: la función toma el precio de la BD, valida la mesa y rechaza platos agotados. Así nadie puede inventar precios desde el navegador, y los clientes no pueden leer pedidos ajenos.
4. **`is_owner()` vive en un esquema `private`.** Las políticas RLS la usan, pero no queda expuesta en la API REST.
5. **Bucket `media` público, solo lectura pública.** Subir, cambiar y borrar fotos solo lo puede hacer el dueño, en la carpeta con el id de su restaurante.
6. **Fotos del demo desde Unsplash** (licencia Unsplash). Varios platos quedan sin foto a propósito para mostrar ese caso.
7. **Usuarios semilla creados por SQL** (`demo@menuqr.app` y `prueba@menuqr.app`) para que el demo y los tests de RLS funcionen sin correo de confirmación.
