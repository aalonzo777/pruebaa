# Love site para Vercel

## Estructura
- `index.html`
- `api/track.js`

## Supabase
La función guarda cada evento en la tabla `eventos`, con las columnas:
- `sid` (text)
- `type` (text)
- `data` (jsonb)
- `ua` (text)

Si ya tienes esa tabla, no necesitas crearla de nuevo.

## Vercel
1. Sube el contenido de esta carpeta al repositorio conectado a Vercel.
2. En Vercel > Project > Settings > Environment Variables agrega:
   - `SUPABASE_URL` = URL de tu proyecto Supabase
   - `SUPABASE_SERVICE_KEY` = service_role key de Supabase
3. No pongas la service role key en `index.html`.
4. Haz Redeploy.

## Comportamiento
- “Necesito más tiempo” muestra un SweetAlert2 de error y no avanza.
- La única respuesta afirmativa lleva a “Sí, mañana”.
- Se eliminaron las opciones negativas, los campos de texto y el envío de mensajes.
- Los clics de botones se registran como `click`; también se registran `open`, `answer`, `response_blocked`, `completed` y `close`.
