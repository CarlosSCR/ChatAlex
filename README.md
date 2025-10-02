# Chat Sockets Ejemplo

Pequeño chat usando Express + Socket.IO. Por defecto corre en el puerto 3000.

Cómo correr localmente:

1. Instalar dependencias

```powershell
npm install
```

2. Ejecutar en el puerto 3000 (por defecto)

```powershell
npm start
# o para forzar otro puerto:
$env:PORT=4000; npm start
```

Subir a GitHub (opciones):

- Con la CLI de GitHub (`gh`) instalada:

```powershell
git init
git add .
git commit -m "Initial commit"
gh repo create my-chat-repo --public --source=. --remote=origin --push
```

- Manual (sin `gh`):

1. Crear un repo vacío en GitHub via web
2. Ejecutar localmente:

```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
git branch -M main
git push -u origin main
```
