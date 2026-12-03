# El Diciembre de Yeneida

Calendario de Adviento digital (31 días) con una presentación de preguntas al inicio. Es una web app (PWA): se puede anclar a la pantalla de inicio del teléfono y funciona sin conexión después de la primera visita.

## Cómo funciona
- La primera vez muestra la presentación; después abre directo el calendario.
- Cada cuadrito se desbloquea en su día, según la hora de Venezuela (America/Caracas).
- Lo que ella abre y responde se guarda en su propio teléfono (localStorage).

## Trucos
- `?todo` en la URL desbloquea todos los días (para revisar). Ej: `https://yeneida.qiuagency.com/?todo`
- `?intro` vuelve a mostrar la presentación.
- En `index.html`, la constante `WA` acepta tu número de WhatsApp (solo dígitos, con código de país) para que las respuestas y vales lleguen directo a tu chat.
- Para editar los mensajes, busca `const DIAS` en `index.html`.

## Publicación
GitHub Pages desde la rama `main` con dominio propio (`CNAME`). En GoDaddy: registro **CNAME** `yeneida` → `jesusrojasquero94-ctrl.github.io`.
