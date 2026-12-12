# Cafetería

Frontend React + Vite para desarrollo local. Se conecta a los servicios locales de usuarios, productos y boletas.

## Desarrollo local

1. Inicia los servicios locales de usuarios, productos y boletas en los puertos `8081`, `8082` y `8083`, respectivamente.
2. Si usas inicio de sesión con Google, configura `VITE_GOOGLE_CLIENT_ID` en `.env.local`.
3. Ejecuta `npm install` y `npm run dev`.

El frontend apunta directamente a `http://localhost:8081` (usuarios), `http://localhost:8082` (productos) y `http://localhost:8083` (boletas). Si se usa Google OAuth, crea `.env.local` a partir de `.env.example` y agrega el Client ID local.

Para validar los cambios ejecuta `npm run build`, `npm run lint` y `npm test -- --run`.
