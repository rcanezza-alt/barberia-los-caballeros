import Icon from '../Icon';
import config from '../../config';
import { getBarber, getSede, getService } from '../../lib/availability';
import { formatARS, formatDateLong, formatDuration } from '../../lib/format';
import { googleCalendarUrl, mapsUrl, whatsappConfirmUrl } from '../../lib/links';

/** Paso 6: confirmación con código, calendario, mapa y WhatsApp. */
export default function StepConfirm({ result, onRestart }) {
  const sede = getSede(result.sedeId);
  const service = getService(result.serviceId);
  const barber = getBarber(result.barberId);
  const info = { code: result.code, service, barber, sede, date: result.date, time: result.time, name: result.name, dateLabel: formatDateLong(result.date) };

  return (
    <div className="confirm">
      <div className="confirm-hero">
        <span className="confirm-check"><Icon name="check" size={32} /></span>
        <p className="eyebrow">¡Listo{result.name ? `, ${result.name.split(' ')[0]}` : ', che'}!</p>
        <p className="confirm-lead">Te enviamos el comprobante a <strong>{result.email}</strong> <span className="muted">(simulado en la demo)</span>.</p>
      </div>

      <div className="ticket">
        <div className="ticket-head">
          <span className="badge">Reserva confirmada</span>
          <span className="ticket-code" aria-label={`Código de reserva ${result.code}`}>{result.code}</span>
        </div>
        <dl className="ticket-list">
          <div><dt>Sede</dt><dd>{sede.name} · {sede.address}, {sede.city}</dd></div>
          <div><dt>Fecha y hora</dt><dd>{formatDateLong(result.date)} · {result.time} hs</dd></div>
          <div><dt>Profesional</dt><dd>{barber.name}</dd></div>
          <div><dt>Servicio</dt><dd>{service.name} ({formatDuration(service.duration)})</dd></div>
          <div><dt>Total estimado</dt><dd className="price">{formatARS(service.price)} <span className="muted">· {config.booking.paymentNote}</span></dd></div>
        </dl>
      </div>

      <div className="confirm-actions">
        <a className="btn btn-whatsapp btn-block" href={whatsappConfirmUrl(info)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} /> Confirmar por WhatsApp
        </a>
        <a className="btn btn-outline" href={googleCalendarUrl(info)} target="_blank" rel="noopener noreferrer">
          <Icon name="calendar" size={18} /> Agregar a Google Calendar
        </a>
        <a className="btn btn-outline" href={mapsUrl(sede)} target="_blank" rel="noopener noreferrer">
          <Icon name="pin" size={18} /> Cómo llegar
        </a>
      </div>
      <p className="muted confirm-policy">{config.booking.cancelPolicy}</p>
      <button type="button" className="btn btn-ghost" onClick={onRestart}>Hacer otra reserva</button>
    </div>
  );
}
