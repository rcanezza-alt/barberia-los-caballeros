// Disponibilidad de EJEMPLO. Todo se calcula en el navegador con datos sintéticos
// pero deterministas (misma fecha + peluquero = mismos turnos ocupados).
//
// TODO BACKEND: reemplazar `getAppointments` y `getSlots` por una consulta real,
// p. ej. GET /api/availability?sede=&servicio=&peluquero=&fecha=
// y POST /api/appointments para crear el turno (con control de concurrencia).

import config from '../config';
import { fromKey, toKey, toMin, fromMin, todayKey, addDays } from './format';
import { loadBookings } from './storage';

const { sedes, services, barbers, booking, demoClients } = config;

export const getSede = (id) => sedes.find((s) => s.id === id);
export const getService = (id) => services.find((s) => s.id === id);
export const getBarber = (id) => barbers.find((b) => b.id === id);

/** Horario de la sede ese día o null si está cerrada (domingo, feriado, etc.). */
export function sedeHours(sedeId, dateKey) {
  if (booking.holidays.includes(dateKey)) return null;
  return getSede(sedeId)?.hours[fromKey(dateKey).getDay()] ?? null;
}

/** ¿Atiende este peluquero en esa sede ese día? */
export const barberWorks = (barberId, sedeId, dateKey) =>
  getBarber(barberId)?.schedule[fromKey(dateKey).getDay()] === sedeId && !!sedeHours(sedeId, dateKey);

/** Peluqueros que atienden en la sede (algún día) y hacen el servicio. */
export function barbersFor(sedeId, serviceId) {
  return barbers.filter(
    (b) => Object.values(b.schedule).includes(sedeId) && (!serviceId || b.services.includes(serviceId)),
  );
}

// ---- PRNG determinista ----
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
function mulberry(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cache = new Map();

/** Turnos de ejemplo de un peluquero en una fecha (ya ocupados). */
function seededAppointments(barberId, dateKey) {
  const k = `${barberId}|${dateKey}`;
  if (cache.has(k)) return cache.get(k);
  const barber = getBarber(barberId);
  const sedeId = barber.schedule[fromKey(dateKey).getDay()];
  const hours = sedeId && sedeHours(sedeId, dateKey);
  const out = [];
  if (hours) {
    const rnd = mulberry(hash(k));
    const daysAhead = Math.round((fromKey(dateKey) - fromKey(todayKey())) / 86400000);
    const busyness = Math.max(0.12, 0.34 - daysAhead * 0.012);
    const open = toMin(hours[0]);
    const close = toMin(hours[1]);
    const step = booking.slotStepMin;
    const mine = services.filter((s) => barber.services.includes(s.id));
    let t = open;
    while (t < close) {
      if (rnd() < busyness) {
        const svc = mine[Math.floor(rnd() * mine.length)];
        if (t + svc.duration <= close) {
          out.push({
            id: `demo-${barberId}-${dateKey}-${t}`,
            barberId,
            sedeId,
            date: dateKey,
            start: t,
            duration: svc.duration,
            serviceId: svc.id,
            client: demoClients[Math.floor(rnd() * demoClients.length)],
            demo: true,
          });
          t += Math.ceil(svc.duration / step) * step;
          continue;
        }
      }
      t += step;
    }
  }
  cache.set(k, out);
  return out;
}

/** Todos los turnos (ejemplo + los que se hicieron en esta demo) de un peluquero y fecha. */
export function getAppointments(barberId, dateKey) {
  const own = loadBookings().filter((b) => b.barberId === barberId && b.date === dateKey);
  return [...seededAppointments(barberId, dateKey), ...own].sort((a, b) => a.start - b.start);
}

const overlaps = (aStart, aDur, b) => aStart < b.start + b.duration && b.start < aStart + aDur;

/**
 * Grilla de horarios para sede + servicio + peluquero ('any' = cualquiera) + fecha.
 * Devuelve [{ time: "11:00", free: [barberIds] }]. `free` vacío = ocupado.
 */
export function getSlots({ sedeId, serviceId, barberId, date }) {
  const service = getService(serviceId);
  const hours = sedeHours(sedeId, date);
  if (!service || !hours) return [];
  const candidates = barbers.filter(
    (b) => (barberId === 'any' || b.id === barberId) && b.services.includes(serviceId) && barberWorks(b.id, sedeId, date),
  );
  if (!candidates.length) return [];

  const isToday = date === todayKey();
  const now = new Date();
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + booking.minLeadMin : 0;
  const step = booking.slotStepMin;
  const slots = [];
  for (let t = toMin(hours[0]); t + service.duration <= toMin(hours[1]); t += step) {
    if (t < earliest) continue;
    const free = candidates
      .filter((b) => !getAppointments(b.id, date).some((a) => overlaps(t, service.duration, a)))
      .map((b) => b.id);
    slots.push({ time: fromMin(t), free });
  }
  return slots;
}

/** Estado de cada día para el selector: 'open' | 'full' | 'closed' | 'off' (el peluquero no atiende). */
export function getDayStatus({ sedeId, serviceId, barberId, date }) {
  if (!sedeHours(sedeId, date)) return 'closed';
  const works = barbers.some(
    (b) => (barberId === 'any' || b.id === barberId) && b.services.includes(serviceId) && barberWorks(b.id, sedeId, date),
  );
  if (!works) return barberId === 'any' ? 'closed' : 'off';
  return getSlots({ sedeId, serviceId, barberId, date }).some((s) => s.free.length) ? 'open' : 'full';
}

export const bookableDays = () =>
  Array.from({ length: booking.daysAhead }, (_, i) => toKey(addDays(new Date(), i)));

/** Elige el peluquero que atenderá cuando el cliente eligió "cualquiera". */
export function pickBarber({ sedeId, serviceId, barberId, date, time }) {
  const slot = getSlots({ sedeId, serviceId, barberId, date }).find((s) => s.time === time);
  return slot?.free[0] ?? null; // TODO BACKEND: asignar según carga de trabajo real
}
