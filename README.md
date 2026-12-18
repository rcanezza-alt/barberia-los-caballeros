# Demo de turnero para barberías

Sitio demo (landing + reserva de turnos + agenda del barbero) hecho con **Vite + React**, sin backend.
Diseño basado en el export de Google Stitch "La Barbería – Club de Caballeros".

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # estático en /dist
npm run preview  # probar el build
```

Rutas: `/` landing · `/turnos` reserva · `/admin` agenda del barbero (sin login, datos de ejemplo).

## Estructura

```
src/
  config.js            ← ÚNICA fuente de datos del cliente (marca, tema, sedes, servicios, peluqueros…)
  main.jsx / App.jsx   ← arranque, tema CSS, rutas
  pages/               ← Landing, Booking (stepper), Admin
  components/
    landing/           ← Hero, Services, Team, Gallery, Reviews, Locations, Footer, WhatsAppFab
    booking/           ← Stepper, Summary, StepSede/Service/Barber/DateTime/Verify/Confirm, OtpInput
    Toast, Icon, DemoBanner
  hooks/useOtp.js      ← OTP: 6 dígitos, 3 intentos, vence a 5 min, reenvío a 60 s
  lib/
    availability.js    ← disponibilidad de ejemplo (determinista)
    booking.js         ← estado del flujo, reglas para no perder lo elegido
    links.js           ← Google Calendar, Google Maps, WhatsApp
    format.js          ← ARS ($ 12.000), fechas en español rioplatense
    storage.js         ← localStorage (reservas hechas en la demo)
  styles/              ← base, landing, booking, admin
public/img/            ← logo y fotos (reemplazables)
```

## Cambiar la marca (config.js)

Editá solo `src/config.js`:

- `brand`: nombre, textos del hero, logo, **WhatsApp** (solo números con código de país), **Instagram**, prefijo del código de reserva, texto del banner de demo.
- `theme.colors` / `theme.fonts`: se aplican como variables CSS en runtime (si cambiás fuentes, actualizá `googleUrl`).
- `sedes`: dirección, `mapQuery` (para el mapa), horarios por día (`0` = domingo). Dia ausente = cerrado.
- `services`: nombre, descripción, duración (min) y precio (ARS).
- `barbers`: `schedule` indica en qué sede atiende cada día; `services` qué hace.
- `booking`: paso de la grilla, días hacia adelante, anticipación mínima, feriados.
- `gallery`, `reviews`: contenido de la landing. Imágenes en `public/img/`.

Las fotos incluidas vienen del export de Stitch (baja resolución, ~512 px): reemplazalas por fotos reales del cliente.

## TODO BACKEND

Buscá `TODO BACKEND` en el código. Puntos a conectar:

1. **Envío del mail con el código** — `hooks/useOtp.js` (`send`): `POST /api/otp/send`. Hoy el código se muestra en un toast (modo demo).
2. **Validación del código** — `hooks/useOtp.js` (`verify`): `POST /api/otp/verify`. Intentos y vencimiento deben vivir en el servidor.
3. **Disponibilidad real** — `lib/availability.js` (`getSlots`, `getAppointments`, `pickBarber`): consulta por sede/servicio/peluquero/fecha.
4. **Crear el turno** — `pages/Booking.jsx` (`confirm`): `POST /api/appointments`, con 409 si el horario ya se ocupó; el código de reserva lo genera el servidor.
5. **Seña con Mercado Pago** — `pages/Booking.jsx` (`confirm`): crear preferencia de pago antes de confirmar.
6. **Recordatorios** — mail/WhatsApp programados desde el servidor al crear el turno.
7. **Agenda `/admin`** — `pages/Admin.jsx`: agregar login y leer de la API. `lib/storage.js` se elimina.

## Deploy

Es un sitio estático (`npm run build` → `dist/`). `public/_redirects` ya resuelve las rutas SPA (`/turnos`, `/admin`).

- **Cloudflare Pages**: conectar el repo, build command `npm run build`, output directory `dist`.
- **Netlify**: build command `npm run build`, publish directory `dist` (o arrastrar la carpeta `dist` en netlify.com/drop).

## Notas de la demo

- Domingos y feriados (`booking.holidays`) cerrados; algunos horarios y días aparecen ocupados/completos (datos sintéticos deterministas).
- Las reservas hechas se guardan en el `localStorage` del navegador y aparecen en `/admin` como "Nuevo", y bloquean ese horario.
- Fechas/horas usan la zona horaria del navegador; el link de Google Calendar fija `America/Argentina/Buenos_Aires`.
- Accesibilidad: foco visible, radios nativos para las tarjetas, navegación por teclado, contraste AA.
