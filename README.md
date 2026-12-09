# SKOL GYM — landing (GitHub Pages)

Sitio estático (HTML + CSS + JS), sin build. Estética dark performance en amarillo y negro.

## 1. Qué falta completar (en orden de importancia)

1. **WhatsApp**: en `assets/js/config.js` → `whatsapp`. Formato: código de país + área + número, sin 0 ni 15 (ej. `5491112345678`). Hoy tiene un número de ejemplo, así que **los botones no van a funcionar hasta cambiarlo**.
2. **Dominio**: ya configurado como `https://skolgym.com.ar` en `index.html` (canonical, `og:url`, `og:image`) y en `config.js` → `url`.
3. **Planes y precios**: hoy hay una sola tarjeta ("Entrenamiento personalizado – Consultá"). Cuando tengan los planes, agregalos en `config.js` → `plans` (con `price: "35.000"` y `period: "/ mes"`).
4. **Horarios**: están los del flyer (lun a vie 7 a 22, sáb 9 a 14). Si abren domingos o feriados, sumalo en `config.js` → `hours`.
5. **Textos**: revisá "Por qué SKOL" en `index.html` (describen las máquinas que se ven en las fotos, pero conviene confirmarlos).
6. **Email** (opcional): `config.js` → `email`. Vacío = no se muestra.

Probar en tu compu: `python3 -m http.server 8000` dentro de la carpeta y abrir http://localhost:8000

## 2. Publicar en GitHub Pages

El sitio se publica desde la rama `main`, carpeta `/ (root)` (Settings → Pages → *Deploy from a branch*). El archivo `CNAME` del repo ya tiene `skolgym.com.ar`, así que GitHub Pages usa ese dominio.

1. Repo → **Settings → Pages** → en **Custom domain** tiene que figurar `skolgym.com.ar` (si no aparece, escribilo y dale *Save*).
2. Cuando el DNS esté funcionando (paso 3), aparece *DNS check successful*: tildá **Enforce HTTPS**. El certificado puede tardar hasta una hora.

## 3. Dominio skolgym.com.ar (NIC.ar + Cloudflare)

NIC.ar **no permite crear registros DNS**, solo delegar a otros nameservers. Usamos Cloudflare (plan Free) como DNS.

1. En Cloudflare: **Add a domain** → `skolgym.com.ar` → plan **Free**. Cloudflare te asigna dos nameservers (tipo `xxx.ns.cloudflare.com`).
2. En Cloudflare → **DNS → Records**, borrá lo que haya importado solo y creá estos registros, **todos con la nube gris (DNS only)** para que GitHub pueda emitir el certificado HTTPS:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| AAAA | `@` | 2606:50c0:8000::153 |
| AAAA | `@` | 2606:50c0:8001::153 |
| AAAA | `@` | 2606:50c0:8002::153 |
| AAAA | `@` | 2606:50c0:8003::153 |
| CNAME | `www` | `marianorapa.github.io` |

3. En NIC.ar (con clave fiscal, desde Trámites a Distancia / Mi Cuenta): tu dominio → **Delegar** → *Agregar una nueva delegación* → cargá los dos nameservers de Cloudflare → guardar cada uno → **Ejecutar cambios**. Si hay delegaciones viejas, borralas.
4. Esperá a que Cloudflare marque el dominio como **Active** (suele tardar entre minutos y unas horas, hasta 24 h).
5. Volvé a GitHub → Settings → Pages y tildá **Enforce HTTPS**.

Recomendado: verificar el dominio en GitHub (tu perfil → **Settings → Pages → Add a domain**), que te da un registro TXT para cargar en Cloudflare. Evita que otro pueda usar tu dominio en GitHub Pages.

Opcional: **Cloudflare Email Routing** (gratis) para que `info@skolgym.com.ar` reenvíe a tu Gmail.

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
