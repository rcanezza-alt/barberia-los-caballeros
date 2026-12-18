// Persistencia de la demo en localStorage (solo para que /admin muestre las reservas hechas).
// TODO BACKEND: reemplazar por llamadas a la API (GET/POST /api/appointments).

const KEY = 'demo-barberia-bookings';

export function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  const all = [...loadBookings(), booking];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* modo privado / sin storage: la demo sigue funcionando */
  }
}

export function clearBookings() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
}
