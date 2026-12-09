# SKOL GYM — landing (GitHub Pages)

Sitio estático (HTML + CSS + JS), sin build. Estética dark performance en amarillo y negro.

## 1. Qué falta completar (en orden de importancia)

1. **WhatsApp**: en `assets/js/config.js` → `whatsapp`. Formato: código de país + área + número, sin 0 ni 15 (ej. `5491112345678`). Hoy tiene un número de ejemplo, así que **los botones no van a funcionar hasta cambiarlo**.
2. **Dominio**: en `index.html` reemplazá `https://tudominio.com.ar` (canonical, `og:url`, `og:image`) y en `config.js` → `url`. WhatsApp e Instagram usan eso para mostrar la vista previa del link.
3. **Planes y precios**: hoy hay una sola tarjeta ("Entrenamiento personalizado – Consultá"). Cuando tengan los planes, agregalos en `config.js` → `plans` (con `price: "35.000"` y `period: "/ mes"`).
4. **Horarios**: están los del flyer (lun a vie 7 a 22, sáb 9 a 14). Si abren domingos o feriados, sumalo en `config.js` → `hours`.
5. **Textos**: revisá "Por qué SKOL" en `index.html` (describen las máquinas que se ven en las fotos, pero conviene confirmarlos).
6. **Email** (opcional): `config.js` → `email`. Vacío = no se muestra.

Probar en tu compu: `python3 -m http.server 8000` dentro de la carpeta y abrir http://localhost:8000

## 2. Publicar en GitHub Pages

1. Crear un repositorio **público** en GitHub y subir todo el contenido de esta carpeta (incluido `.nojekyll`).
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)` → Save.
3. En el mismo panel, en **Custom domain** poné tu dominio (por ejemplo `tudominio.com.ar`) y guardá. Esto crea el archivo `CNAME` en el repo.
4. Cuando el DNS esté funcionando (paso 3), tildá **Enforce HTTPS**.

## 3. Apuntar el dominio .com.ar

NIC.ar **no permite crear registros DNS**, solo delegar a otros nameservers. Hay que usar un DNS externo gratuito (Cloudflare):

1. Crear cuenta en Cloudflare → *Add a site* → tu dominio → plan Free. Te da dos nameservers (tipo `xxx.ns.cloudflare.com`).
2. En NIC.ar: tu dominio → **Delegar** → *Agregar una nueva delegación* → cargar esos dos nameservers. Puede tardar hasta 24 h.
3. En Cloudflare → DNS, crear estos registros, todos con la nube **gris (DNS only)** para que GitHub pueda emitir el certificado HTTPS:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| CNAME | `www` | `TU-USUARIO.github.io` |

4. Volver a GitHub → Settings → Pages: debería decir *DNS check successful*. Tildar **Enforce HTTPS** (el certificado puede tardar hasta una hora).

Recomendado: verificar el dominio en GitHub (Settings → Pages → Add a domain, registro TXT) para evitar que otro lo reclame.

Opcional: **Cloudflare Email Routing** (gratis) para que `info@tudominio.com.ar` reenvíe a tu Gmail.

## 4. Imágenes y video incluidos

Ya están optimizados en `assets/img/` y `assets/video/` (ver `assets/img/LEEME.txt`). El video del recorrido pesa ~7,7 MB y solo se descarga cuando alguien le da play.

## 5. Antes de publicar, chequear

- [ ] Número de WhatsApp probado (el botón abre el chat correcto)
- [ ] Dominio reemplazado en `index.html` y `config.js`
- [ ] Planes, precios y horarios reales
- [ ] Probar en el celular

## Nota sobre los términos de GitHub Pages

GitHub no permite usar Pages como hosting gratuito para operar un negocio o sitio orientado a transacciones comerciales. Esta página es informativa (no cobra ni reserva). Si más adelante se suman pagos o reservas propias, conviene migrar a Cloudflare Pages: el sitio es el mismo, solo cambia el hosting.

## Qué NO puede hacer (sitio estático)

Login de socios, reservas propias o pagos dentro del sitio: eso requiere un servicio externo.
