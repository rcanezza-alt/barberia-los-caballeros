// Formateo en español rioplatense: precios ARS, fechas y horas.

const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

/** 12000 → "$ 12.000" */
export const formatARS = (n) => ars.format(n).replace(/\u00a0/g, ' ');

const pad = (n) => String(n).padStart(2, '0');

/** Date → "2026-12-18" (fecha local) */
export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (d, n) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
};
export const todayKey = () => toKey(new Date());

export const dayShort = (key) => DAYS_SHORT[fromKey(key).getDay()];
export const dayNumber = (key) => fromKey(key).getDate();
export const monthShort = (key) => MONTHS[fromKey(key).getMonth()].slice(0, 3);

/** "Miércoles 18 de diciembre" */
export const formatDateLong = (key) => {
  const d = fromKey(key);
  const name = DAYS[d.getDay()];
  return `${name[0].toUpperCase()}${name.slice(1)} ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
};

/** "Hoy", "Mañana" o "Mié 18 dic" */
export const formatDateRelative = (key) => {
  const t = new Date();
  if (key === toKey(t)) return 'Hoy';
  if (key === toKey(addDays(t, 1))) return 'Mañana';
  return `${dayShort(key)} ${dayNumber(key)} ${monthShort(key)}`;
};

export const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
export const fromMin = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

/** Agrupa días consecutivos con igual horario: "Lun a Sáb 10:00 a 20:00 hs" */
export const hoursText = (hours) => {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups = [];
  for (const d of order) {
    const h = hours[d];
    if (!h) continue;
    const label = `${h[0]} a ${h[1]} hs`;
    const last = groups[groups.length - 1];
    if (last && last.label === label && last.end === order[order.indexOf(d) - 1]) last.end = d;
    else groups.push({ start: d, end: d, label });
  }
  const dayName = (d) => DAYS_SHORT[d];
  return groups.map((g) => `${g.start === g.end ? dayName(g.start) : `${dayName(g.start)} a ${dayName(g.end)}`} ${g.label}`).join(' · ');
};

/** "18/12/2026" no se usa; mantenemos duración legible: 75 → "1 h 15 min" */
export const formatDuration = (min) => {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
};
