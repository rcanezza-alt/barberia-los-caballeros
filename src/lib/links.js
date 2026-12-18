// Generadores de links externos: Google Calendar, Google Maps y WhatsApp.

import config from '../config';
import { fromMin, toMin } from './format';

const compact = (dateKey, min) => `${dateKey.replaceAll('-', '')}T${fromMin(min).replace(':', '')}00`;

/** Link "Agregar a Google Calendar" (hora local de la barbería vía ctz). */
export function googleCalendarUrl({ code, service, barber, sede, date, time }) {
  const start = toMin(time);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${service.name} – ${config.brand.name}`,
    dates: `${compact(date, start)}/${compact(date, start + service.duration)}`,
    details: `Reserva ${code}\nProfesional: ${barber.name}\nSede: ${sede.name}\n${config.booking.paymentNote}.`,
    location: `${sede.address}, ${sede.city}`,
    ctz: config.brand.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Link "Cómo llegar" (abre Google Maps con la dirección). */
export const mapsUrl = (sede) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sede.mapQuery)}`;

/** URL para incrustar el mapa sin API key. */
export const mapsEmbedUrl = (sede) =>
  `https://www.google.com/maps?q=${encodeURIComponent(sede.mapQuery)}&output=embed`;

export const whatsappUrl = (text = '') =>
  `https://wa.me/${config.brand.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Mensaje prearmado para confirmar la reserva por WhatsApp. */
export function whatsappConfirmUrl({ code, service, barber, sede, dateLabel, time, name }) {
  return whatsappUrl(
    `Hola! Soy ${name || 'un cliente'}. Quiero confirmar mi turno ${code}:\n` +
      `• ${service.name}\n• ${dateLabel} a las ${time} hs\n• ${barber.name}\n• Sede ${sede.name} (${sede.address})`,
  );
}

export const instagramUrl = () => `https://instagram.com/${config.brand.instagram}`;
