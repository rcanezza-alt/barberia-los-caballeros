// Estado del flujo de reserva y reglas para no perder lo elegido al volver atrás.

import { barbersFor, getDayStatus, getSlots } from './availability';

export const STEPS = [
  { id: 'sede', label: 'Sede' },
  { id: 'servicio', label: 'Servicio' },
  { id: 'peluquero', label: 'Peluquero' },
  { id: 'fecha', label: 'Fecha y hora' },
  { id: 'codigo', label: 'Verificación' },
  { id: 'listo', label: 'Confirmación' },
];

export const initialBooking = {
  sedeId: null,
  serviceId: null,
  barberId: null, // id o 'any'
  date: null,
  time: null,
  name: '',
  email: '',
};

/**
 * Tras cada cambio, conserva todo lo que siga siendo válido y descarta solo lo
 * que dejó de serlo (p. ej. el peluquero no atiende en la nueva sede, o el horario se ocupó).
 */
export function reconcile(b) {
  const next = { ...b };
  if (next.barberId && next.barberId !== 'any') {
    const ok = next.sedeId && next.serviceId && barbersFor(next.sedeId, next.serviceId).some((x) => x.id === next.barberId);
    if (!ok) next.barberId = null;
  }
  const ready = next.sedeId && next.serviceId && next.barberId;
  if (!ready) {
    next.date = null;
    next.time = null;
    return next;
  }
  const ctx = { sedeId: next.sedeId, serviceId: next.serviceId, barberId: next.barberId };
  if (next.date && getDayStatus({ ...ctx, date: next.date }) !== 'open') {
    next.date = null;
    next.time = null;
  }
  if (next.date && next.time && !getSlots({ ...ctx, date: next.date }).some((s) => s.time === next.time && s.free.length)) {
    next.time = null;
  }
  return next;
}

export function bookingReducer(state, action) {
  switch (action.type) {
    case 'set':
      return reconcile({ ...state, ...action.patch });
    case 'reset':
      return { ...initialBooking };
    default:
      return state;
  }
}

/** ¿Está completo el paso `i` (índice en STEPS)? */
export const isStepDone = (b, i) =>
  [!!b.sedeId, !!b.serviceId, !!b.barberId, !!(b.date && b.time)][i] ?? false;

/** Máximo paso al que se puede ir: el primero incompleto (hasta 'codigo'). */
export const furthestStep = (b) => {
  let i = 0;
  while (i < 4 && isStepDone(b, i)) i++;
  return i;
};

/** Código de reserva legible, p. ej. BC-84920. TODO BACKEND: lo genera el servidor. */
export const makeBookingCode = (prefix) => `${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;
