# VulnApp — versión simple (2 vulnerabilidades)

React (frontend) + Express (backend) + MySQL (contenedor).

## Estructura

```
vulnapp/
├── docker-compose.yml
├── backend/
│   ├── server.js
│   ├── init.sql
│   ├── package.json
│   └── Dockerfile
└── frontend/
    ├── src/ (App.jsx, main.jsx, index.css)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── Dockerfile
```

## Cómo correrlo

1. Descomprime el zip completo en una carpeta (ej. `C:\Users\juanp\...\Vulne`), asegurándote de que quede tal cual: la carpeta `vulnapp` con `docker-compose.yml` directamente adentro (no dentro de otra subcarpeta extra).
2. Abre PowerShell **dentro de la carpeta `vulnapp`** (donde está `docker-compose.yml`):
   ```powershell
   cd C:\Users\juanp\OneDrive\Documentos\Universidad\Ciber\Vulne\vulnapp
   docker compose up --build
   ```
3. Abre:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:4000

Para resetear todo:
```powershell
docker compose down -v
docker compose up --build
```

## Sobre el error que te salió (`cannot construct !!str FROM node...`)

Ese error significa que Docker intentó leer un `docker-compose.yml` que en realidad tenía el contenido de un `Dockerfile` (empieza con `FROM node...`). Pasa cuando al copiar/pegar o descomprimir en Windows los archivos se mezclan o quedan mal guardados. Con este zip nuevo no debería pasar, pero si vuelve a salir:
- Verifica que `docker-compose.yml` **sí empiece con `version: "3.8"`** y no con `FROM`.
- Ábrelo con VS Code o Notepad para confirmar el contenido antes de correr el comando.

## Las 2 vulnerabilidades

### 1. SQL Injection — Login
En `backend/server.js`, la query se arma concatenando el input del usuario directo:
```js
`SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
```
**Exploit:** en el campo usuario escribe `admin' -- ` y deja la contraseña vacía o cualquier cosa. Bypasea el login sin saber la contraseña real.

### 2. Command Injection — Endpoint `/api/ping`
Ejecuta el input del usuario directo en una shell del sistema:
```js
exec(`ping -c 1 ${host}`, ...)
```
**Exploit:** en el campo host escribe:
```
8.8.8.8; cat /etc/passwd
```
o en Windows dentro del contenedor (que es Linux/alpine) también funciona `;`, `&&`, `|` para encadenar comandos.

Ambas muestran el mensaje "🎉 ¡Me hackeaste!" cuando se explotan con éxito.

## ⚠️ Nota

Solo para uso local/educativo. No lo despliegues público.
