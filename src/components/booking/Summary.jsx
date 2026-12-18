import { useState } from 'react';
import Icon from '../Icon';
import config from '../../config';
import { getBarber, getSede, getService } from '../../lib/availability';
import { formatARS, formatDateLong, formatDuration } from '../../lib/format';

function rows(b) {
  const sede = b.sedeId && getSede(b.sedeId);
  const svc = b.serviceId && getService(b.serviceId);
  const barber = b.barberId && b.barberId !== 'any' ? getBarber(b.barberId) : null;
  return [
    { label: 'Sede', step: 0, value: sede && `${sede.name} · ${sede.address}` },
    { label: 'Servicio', step: 1, value: svc && `${svc.name} (${formatDuration(svc.duration)})` },
    { label: 'Profesional', step: 2, value: b.barberId === 'any' ? 'Cualquiera disponible' : barber?.name },
    { label: 'Fecha y hora', step: 3, value: b.date && b.time && `${formatDateLong(b.date)} · ${b.time} hs` },
  ];
}

/**
 * Resumen de la reserva: columna lateral en desktop y barra inferior (expandible) en mobile.
 * Siempre visible durante el flujo; cada fila permite volver a editar ese paso.
 */
export default function Summary({ booking, step, canNext, nextLabel, onNext, onEdit, hideAction }) {
  const [open, setOpen] = useState(false);
  const svc = booking.serviceId && getService(booking.serviceId);
  const list = rows(booking);
  const firstEmpty = list.find((r) => !r.value);

  const body = (
    <dl className="summary-list">
      {list.map((r) => (
        <div key={r.label} className="summary-row">
          <dt>{r.label}</dt>
          <dd>
            {r.value ? (
              <>
                <span>{r.value}</span>
                {step !== r.step && step < 5 && (
                  <button type="button" className="link-btn" onClick={() => { setOpen(false); onEdit(r.step); }}>
                    Cambiar<span className="sr-only"> {r.label.toLowerCase()}</span>
                  </button>
                )}
              </>
            ) : (
              <span className="muted">Pendiente</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );

  const total = (
    <div className="summary-total">
      <span>Total estimado</span>
      <strong>{svc ? formatARS(svc.price) : '—'}</strong>
    </div>
  );

  return (
    <>
      <aside className="summary" aria-label="Resumen de tu turno">
        <h2 className="summary-title"><Icon name="receipt" size={18} /> Resumen de tu turno</h2>
        {body}
        {total}
        <p className="summary-note">{config.booking.paymentNote}. {config.booking.cancelPolicy}</p>
        {!hideAction && (
          <button type="button" className="btn btn-primary btn-block" disabled={!canNext} onClick={onNext}>
            {nextLabel} <Icon name="arrow" size={18} />
          </button>
        )}
        {!hideAction && !canNext && firstEmpty && <p className="summary-hint">Completá “{firstEmpty.label}” para continuar.</p>}
      </aside>

      <div className={`summary-bar ${open ? 'is-open' : ''}`}>
        <div id="summary-sheet" className="summary-sheet" hidden={!open}>
          <h2 className="summary-title">Resumen de tu turno</h2>
          {body}
        </div>
        <div className="summary-bar-row">
          <button type="button" className="summary-toggle" aria-expanded={open} aria-controls="summary-sheet" onClick={() => setOpen(!open)}>
            <span className="summary-toggle-label">{open ? 'Ocultar resumen' : 'Ver resumen'}</span>
            <strong>{svc ? formatARS(svc.price) : 'Total —'}</strong>
            <Icon name="chevron" size={16} className={open ? 'flip' : ''} />
          </button>
          {!hideAction && (
            <button type="button" className="btn btn-primary" disabled={!canNext} onClick={onNext}>
              {nextLabel} <Icon name="arrow" size={18} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
