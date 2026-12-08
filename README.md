# Portafolio de ciberseguridad — German Monroy

Sitio estático (HTML + CSS + JavaScript, sin librerías ni servicios de terceros).

## Archivos y carpetas

| Ruta | Para qué sirve |
|---|---|
| `data.js` | **Todo el contenido** (textos EN/ES, proyectos, hallazgos, certificaciones, experiencia, contacto). |
| `img/certs/` | Imágenes de tus certificados. |
| `img/projects/<id-del-proyecto>/` | Capturas y diagramas de cada proyecto. |
| `index.html`, `styles.css`, `script.js` | Estructura, diseño y lógica (no hace falta tocarlos). |
| `api/contact.js` | Función serverless que envía el formulario de contacto a tu correo. |
| `vercel.json` | Cabeceras de seguridad (CSP, anti-clickjacking, etc.). |

## Agregar las imágenes

El sitio busca cada imagen por nombre y prueba `.webp`, `.png`, `.jpg` y `.jpeg`. **No tienes que editar nada en `data.js`**: copia el archivo con el nombre exacto y listo. Si una imagen no existe, el sitio la oculta (no se ve nada roto).

**Certificados** (`img/certs/`):

- `security-plus.png`
- `ibm-ethical-hacking.png`
- `google-cybersecurity.png`

Antes de subirlos: exporta cada certificado como imagen (si es PDF, una captura o "Guardar como PNG"), y **tapa o recorta números de credencial, IDs y datos personales que no quieras públicos**. Es mejor enlazar el verificador oficial en el campo `verify` de `data.js` (Credly, CompTIA, Coursera).

**Proyecto Kali + Wazuh** (`img/projects/soc-lab-wazuh/`). Ya incluye `topology.svg` y `correlation.svg`. Agrega tus capturas del dashboard con estos nombres:

- `alert-correlation.png` (regla 31151)
- `alert-ssh.png` (fuerza bruta SSH)
- `alert-fim.png` (integridad de archivos)

Tips: máximo ~300 KB por imagen (usa WebP o PNG reducido), con la hora visible, y sin IPs ni datos reales de tu red doméstica.

## Completar tu información

1. En `profile.contact` de `data.js` ya están tu correo y LinkedIn. Agrega GitHub y (opcional) la ruta de tu CV. Los campos vacíos no se muestran.
2. En `projects[0].links` agrega el enlace a tu repositorio (`repo`) y a tu informe (`report`).
3. En cada certificado puedes poner el enlace `verify`.

## Formulario de contacto (envío real por correo)

El formulario envía el mensaje a `api/contact.js`, una función serverless de Vercel que lo reenvía a tu correo con [Resend](https://resend.com). Si el envío falla (o estás probando en local, donde esa función no existe), el sitio **no** dice "enviado": muestra un aviso y un enlace para mandar el mensaje desde la app de correo.

Configuración (una sola vez, ~5 minutos):

1. Crea una cuenta en https://resend.com **con el mismo correo donde quieres recibir los mensajes** (`germanx90@gmail.com`). Con el remitente de prueba (`onboarding@resend.dev`) Resend solo permite enviar al correo de tu propia cuenta, y para este caso es justo lo que necesitas.
2. En Resend: **API Keys → Create API Key** y copia la clave.
3. En Vercel: tu proyecto → **Settings → Environment Variables** → agrega `RESEND_API_KEY` con esa clave (Production) → **Redeploy**.
4. Prueba el formulario en tu sitio publicado. Revisa también la carpeta de spam la primera vez.

Opcionales: `CONTACT_TO` (otro destinatario) y `CONTACT_FROM` (remitente de un dominio propio verificado en Resend, cuando tengas dominio).

El plan gratuito de Resend permite 100 correos al día y 3.000 al mes. La función solo acepta peticiones del mismo sitio, descarta bots con un campo trampa y un tiempo mínimo, limita a 5 mensajes por hora por IP y envía solo texto plano. La clave nunca llega al navegador.

## Agregar un proyecto cuando lo termines

En `data.js`, dentro de `projects`, hay una **plantilla comentada**. Cópiala, cámbiale el `id`, deja `status: "done"` y completa `summary`, `highlight`, `gaps`, `tech`, `images` y `findings`. Crea la carpeta `img/projects/<id>/` con tus capturas. El proyecto aparece solo en la sección Projects, en la terminal (`ls projects/`, `cat projects/<id>.txt`) y en el contador del dashboard.

Estados: `"done"` (tarjeta grande con galería y tabla), `"wip"` y `"planned"` (fila compacta en "Próximamente").

## Ver el sitio en tu computador

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000

## Publicar gratis en Vercel

1. Crea un repositorio en GitHub y sube todo el contenido de esta carpeta a la raíz (incluida `img/`).
2. En https://vercel.com inicia sesión con GitHub → **Add New… → Project** → importa el repositorio.
3. **Framework Preset: Other**. Deja vacíos *Build Command* y *Output Directory*. Pulsa **Deploy**.
4. Cada vez que hagas `git push`, Vercel publica la nueva versión automáticamente.
5. Dominio propio: **Settings → Domains** y sigue las instrucciones de DNS de tu registrador.

El plan Hobby de Vercel es para uso personal no comercial, que es el caso de un portafolio. El mismo sitio funciona sin cambios en Cloudflare Pages o GitHub Pages (allí `vercel.json` se ignora).

## Seguridad

- Sin scripts, fuentes ni imágenes de terceros: todo se sirve desde el mismo dominio.
- `vercel.json` aplica una Content-Security-Policy estricta y otras cabeceras de seguridad.
- El contenido se inserta con `textContent`, nunca con `innerHTML`.
- No usa cookies; solo guarda tu preferencia de idioma en el navegador.
- Antes de publicar un proyecto, quita datos reales (IPs, nombres, credenciales) de capturas y reportes.

## Comandos de la terminal

`help`, `whoami`, `ls`, `ls projects/`, `cat about.txt`, `cat experience.txt`, `cat certs.txt`, `cat languages.txt`, `cat projects.txt` (también `project.txt`), `cat projects/soc-lab-wazuh.txt`, `cat contact.txt`, `lang es` / `lang en`, `uptime`, `clear`. Tab autocompleta y ↑ ↓ recorren el historial. Hay un par de comandos escondidos.
