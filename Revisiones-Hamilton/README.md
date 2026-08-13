# Revisiones Hamilton — Web

App independiente (Next.js + Firebase) para registrar revisiones de obra:
tarea, empresa, responsable, fecha, status, comentario y fotos de antes/después.

No usa AppSheet ni Google Sheets — cada registro se guarda directo en
Firestore, y las fotos en Firebase Storage.

## 1. Instalar y correr en tu computadora

```bash
npm install
npm run dev
```

Abre http://localhost:3000 — te va a mandar a `/login`.

El archivo `.env.local` ya trae la configuración de tu proyecto de Firebase
(`revisiones-hamilton`), así que no hace falta tocarlo para probar en local.

## 2. Crear tu primer usuario

Esta app no tiene pantalla de registro (a propósito, para que no cualquiera
pueda crear una cuenta). Para crear los usuarios que van a poder entrar:

1. Ve a **console.firebase.google.com** → proyecto `revisiones-hamilton`
2. **Authentication → Users → Add user**
3. Pon el correo y contraseña de cada supervisor que va a usar la app

## 3. Activar las reglas de seguridad (importante, hazlo antes de usarla en serio)

Por defecto, Firestore y Storage en "modo producción" **bloquean todo**.
Este proyecto ya trae las reglas correctas en dos archivos — solo hay que
pegarlas en la consola de Firebase:

**Firestore:**
1. Firebase Console → **Firestore Database → Reglas**
2. Copia y pega el contenido de `firestore.rules` (de este proyecto)
3. Publicar

**Storage:**
1. Firebase Console → **Storage → Reglas**
2. Copia y pega el contenido de `storage.rules`
3. Publicar

Con esto, solo los usuarios que iniciaron sesión pueden leer/escribir datos
y fotos — nadie más.

## 4. Subir a GitHub

```bash
git init
git add .
git commit -m "Primera versión de Revisiones Hamilton web"
git branch -M main
git remote add origin https://github.com/navittasupervision/revisiones-hamilton-web.git
git push -u origin main
```

(Crea el repositorio vacío en GitHub primero, bajo tu organización
`navittasupervision`, antes de hacer el `push`.)

## 5. Desplegar en Vercel

1. Entra a **vercel.com** → **Add New → Project** → importa el repo
   `revisiones-hamilton-web` de GitHub
2. Antes de darle Deploy, abre **Environment Variables** y agrega estas 7
   (los mismos valores que están en tu `.env.local`, cópialos de ahí):
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`
3. Dale **Deploy**

## 6. Un paso más en Firebase: autorizar el dominio de Vercel

Cuando tengas la URL de Vercel (algo como `revisiones-hamilton-web.vercel.app`):

1. Firebase Console → **Authentication → Settings → Authorized domains**
2. **Add domain** → pega tu dominio de Vercel

Sin este paso, el login **no va a funcionar** en producción (sí funciona en
`localhost`, por eso es fácil no notarlo hasta que lo despliegas).

## Cosas pendientes / a personalizar

- **Empresas y responsables**: hoy están escritos directo en el código
  (`src/components/RevisionForm.tsx`, arreglos `EMPRESAS` y `RESPONSABLES`).
  Reemplázalos por tu lista real, o pídeme que los conectemos a una
  colección de Firestore para editarlos sin tocar código.
- **Migración de tus datos actuales de AppSheet**: quedó pendiente a
  propósito, para después de que confirmes que la app funciona bien.
- **Diseño**: esta versión usa un estilo propio inspirado en tu HTML
  (colores, tarjetas redondeadas, botones Subir/Cámara). Si me compartes tu
  HTML original lo ajusto para que sea igual, no solo parecido.
