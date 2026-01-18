# Guía de Despliegue a Hostinger

## Archivos Generados

El comando `npm run build` ha generado la carpeta `out/` con todos los archivos estáticos listos para subir:

```
out/
├── index.html          (página principal)
├── 404.html            (página de error)
├── favicon.ico
├── _next/              (assets CSS, JS)
└── ...
```

---

## Pasos para Subir a Hostinger

### 1. Accede al Panel de Hostinger
1. Ve a [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Selecciona tu dominio **dmrtech.cloud**

### 2. Abre el Administrador de Archivos
1. En el panel lateral, busca **Archivos** → **Administrador de Archivos**
2. Navega a la carpeta `public_html`

### 3. Limpia la Carpeta (si es necesario)
Si ya existe contenido en `public_html`, elimínalo o haz backup primero.

### 4. Sube los Archivos
**Opción A: Subir carpeta `out` directamente**
1. Comprime la carpeta `out/` en un archivo ZIP
2. Sube el ZIP a `public_html`
3. Extrae el contenido
4. **IMPORTANTE**: Mueve todo el contenido de `out/` al nivel raíz de `public_html` (no debe quedar dentro de una subcarpeta `out/`)

**Opción B: Usar FileZilla (FTP)**
1. Conecta FileZilla con tus credenciales FTP de Hostinger
2. Navega a `/public_html`
3. Sube todo el contenido de la carpeta `out/`

### 5. Verifica el Despliegue
Visita `https://dmrtech.cloud` para confirmar que la web carga correctamente.

---

## Estructura Final en Hostinger

```
public_html/
├── index.html
├── 404.html
├── favicon.ico
├── _next/
│   └── static/
│       ├── css/
│       └── chunks/
└── ...
```

---

## Configuración Adicional (Opcional)

### Archivo .htaccess
Si tienes problemas con las rutas, crea un archivo `.htaccess` en `public_html`:

```apache
RewriteEngine On

# Handle 404
ErrorDocument 404 /404.html

# Remove .html extension
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}\.html -f
RewriteRule ^(.*)$ $1.html [L]
```

### SSL/HTTPS
Asegúrate de que el certificado SSL esté activo en Hostinger:
1. Panel → **SSL** → Instalar certificado gratuito
2. Forzar HTTPS en la configuración

---

## Comando Rápido para Regenerar

Si haces cambios al código, regenera los archivos estáticos:

```bash
cd "c:\Users\Usuario\Documents\Desarrollo de Power Platform\COMUNICACIONES\dmr-tech-web"
npm run build
```

Luego sube nuevamente el contenido de `out/` a Hostinger.
