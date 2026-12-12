# Decisiones

Decisiones tomadas sin preguntar, con su motivo.

1. **Supabase en `us-east-1`.** Es la región más cercana a Colombia con menor latencia típica (Bogotá → Virginia).
2. **Precios en pesos enteros (`int`).** El COP no usa centavos en la práctica; evita errores de redondeo.
3. **Los pedidos se crean con la función `place_order()` (security definer).** El cliente nunca escribe directo en `orders`: la función toma el precio de la BD, valida la mesa y rechaza platos agotados. Así nadie puede inventar precios desde el navegador, y los clientes no pueden leer pedidos ajenos.
4. **`is_owner()` vive en un esquema `private`.** Las políticas RLS la usan, pero no queda expuesta en la API REST.
5. **Bucket `media` público, solo lectura pública.** Subir, cambiar y borrar fotos solo lo puede hacer el dueño, en la carpeta con el id de su restaurante.
6. **Fotos del demo desde Unsplash** (licencia Unsplash). Varios platos quedan sin foto a propósito para mostrar ese caso.
7. **Usuarios semilla creados por SQL** (`demo@menuqr.app` y `prueba@menuqr.app`) para que el demo y los tests de RLS funcionen sin correo de confirmación.
8. **`cacheComponents` desactivado.** El Next.js 16 del scaffold lo trae activo; el menú, la sesión y los pedidos siempre se leen al momento, así que el modelo dinámico clásico es más simple y evita errores de Suspense.
9. **Tipografía: Atkinson Hyperlegible Next.** Diseñada para baja visión; una sola familia en toda la app. Texto base de 18px (`html { font-size: 112.5% }`).
10. **El color de marca se ajusta solo.** Si el color que elige el restaurante no da 4.5:1 con texto blanco, se oscurece hasta cumplir WCAG AA.
11. **Botones con texto, nunca solo íconos.** "Agregar al pedido", "Quitar uno", "Agregar otro", "Cerrar".
12. **El pedido se guarda en el celular (localStorage)** por restaurante, para no perderlo si se recarga la página.
13. **Si el QR no trae mesa, se pregunta al enviar** ("¿En qué mesa estás?").
14. **La skill `frontend-design` no está instalada en este equipo.** Se aplicaron sus principios a mano: dirección visual "papel cálido + tinta", jerarquía fuerte, alto contraste, mucho espacio.
15. **Los QR usan el dominio desde donde se abre el panel** (`window.location.origin`). Así funcionan igual en local, en previews y en producción sin configurar nada.
16. **PDF con QR vectorial, 4 tarjetas por hoja A4 con líneas de corte.** Dibujar el QR como cuadros (no como imagen) bajó el PDF de 19 MB a 29 KB y se imprime nítido. También hay un QR "General (sin mesa)" para el mostrador.
17. **Pedidos: tablero de 3 columnas** (Nuevo → En preparación → Entregado) que en el celular se apila. Se muestran las últimas 24 horas. Un botón grande avanza cada pedido al siguiente estado.
18. **Sonido de aviso opcional** (los navegadores bloquean el sonido hasta que la persona toca la página) y el número de pedidos nuevos en el título de la pestaña.
19. **Deploy en Vercel, no en Cloudflare.** En este equipo no hay sesión de Cloudflare (`wrangler` sin login) y sí hay acceso a Vercel. Vercel corre Next.js 16 sin adaptadores (el Proxy, las imágenes optimizadas y el render dinámico funcionan tal cual); con Cloudflare habría que sumar OpenNext. Región de funciones `iad1`, la misma zona que Supabase (`us-east-1`).
20. **Dominio `menuqr-colombia.vercel.app`.** `menuqr.vercel.app` ya era de otra persona. Se quitó la protección de Vercel (login) para que el menú sea público.
21. **Producción se desplegó desde la rama `feat/menuqr`** para no tocar `main` sin revisión. Cuando se haga merge del PR, cada push a `main` desplegará solo.
22. **Los tests de integración corren contra el proyecto Supabase real**, usando los usuarios semilla. Limpian los pedidos que crean.
23. **Tras la revisión:** `place_order` limita los pedidos (una mesa no puede repetir en 20 s; máximo 60 pedidos nuevos en 10 min), devuelve el total real y solo muestra al cliente mensajes propios. El público ya no ve `owner_id` y el dueño solo puede cambiar el *estado* de un pedido. El pedido guardado en el celular toma precio y nombre actuales del menú.
24. **Límites conocidos (aceptados por ahora):** el tope global de 200 pedidos nuevos en 10 minutos por restaurante evita inundar la BD, pero alguien decidido podría llenarlo rotando mesas; la defensa de fondo es un captcha (Turnstile) o límite por IP en el borde. Usuarios con sesión pueden ver el `owner_id` (un UUID, sin datos personales). Las fotos reemplazadas no se borran del Storage. Los pedidos no llevan llave de idempotencia (lo cubre en parte el límite de 20 s por mesa). Si se agrega una columna pública a `restaurants`, hay que sumarla al `grant select (...) to anon`.
25. **Rediseño con Magic UI.** Identidad propia de MenuQR: "noche" (#16120E), "crema" (#FBF6EC) y "mango" (#FF7A1A). El mango solo lleva texto oscuro encima (contraste 7:1). La misma tipografía, más gruesa en los títulos. Las animaciones se apagan si el sistema pide "reducir movimiento" (`MotionConfig reducedMotion="user"`).
26. **Logo:** el marcador de un código QR más un plato con tenedor, en un cuadro "noche". Está en `src/app/icon.svg` (favicon) y en `src/components/brand/Logo.tsx`.
27. **El menú del cliente usa el color del restaurante, no el de MenuQR.** La marca MenuQR aparece solo en el pie del menú.
28. **Los componentes de Magic UI se copian al repo** (`src/components/ui`), como pide su instalación con shadcn. `ShimmerLink` es una copia del botón con brillo convertida en enlace, porque un `<button>` dentro de un `<a>` no es válido.
29. **Revisión del rediseño (council).** Las entradas suaves ahora son solo CSS (`.reveal`): sin JavaScript el contenido se ve, y el menú del cliente ya no carga la librería de animación. Con "reducir movimiento" se apagan el brillo del borde, los cuadros del fondo y los números que cuentan. La cinta de platos tiene botón "Pausar cinta". El foco es claro sobre fondos oscuros. Se quitaron componentes de Magic UI sin uso. Se dejaron como están: los colores duplicados `ink`/`noche` (nombres distintos para el panel y la marca) y la frase "Gratis. Sin tarjeta." (la app no cobra).
30. **Ronda 2:** "reducir movimiento" se lee con un hook que en el servidor vale false (sin errores al hidratar); el contador no cuenta con movimiento reducido; se restauró `@custom-variant dark` para que los componentes de Magic UI no cambien con el modo oscuro del sistema.
31. **Diseño final (pedido por el dueño):** estilo sobrio tipo panel (como TLC Transport): grises cálidos, letra Geist, tarjetas con borde fino y sombra suave, panel con menú lateral. Se quitó la página de presentación: `/` es el inicio de sesión con una foto al lado. Con sesión abierta, `/` lleva al panel.
32. **Tamaños:** panel y login usan letra base de 16 px y botones de 44 px (mínimo AA es 24 px). El menú del cliente conserva 18 px para leer fácil.
33. **Logo:** la esquina de un código QR en un cuadro oscuro con un punto naranja. Reemplaza al logo de las decisiones 25–26.
