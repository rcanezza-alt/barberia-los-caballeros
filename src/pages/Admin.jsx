import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import config from '../config';
import Icon from '../components/Icon';
import { barberWorks, getAppointments, getService, sedeHours } from '../lib/availability';
import { addDays, formatARS, formatDateLong, fromKey, fromMin, toKey, toMin, todayKey } from '../lib/format';
import { clearBookings } from '../lib/storage';

/**
 * Agenda del barbero (demo, sin login). Los turnos son de ejemplo + los que se reservaron en esta demo.
 * TODO BACKEND: proteger con login (barbero/dueño) y leer GET /api/appointments?sede=&fecha=.
 */
export default function Admin() {
  const [sedeId, setSedeId] = useState(config.sedes[0].id);
  const [date, setDate] = useState(todayKey());
  const [tick, setTick] = useState(0);

  const hours = sedeHours(sedeId, date);
  const columns = useMemo(
    () =>
      config.barbers
        .filter((b) => barberWorks(b.id, sedeId, date))
        .map((b) => ({ barber: b, items: getAppointments(b.id, date).filter((a) => a.sedeId === sedeId) })),
    [sedeId, date, tick], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const all = columns.flatMap((c) => c.items);
  const revenue = all.reduce((s, a) => s + (getService(a.serviceId)?.price ?? 0), 0);
  const capacity = hours ? columns.length * (toMin(hours[1]) - toMin(hours[0])) : 0;
  const busyMin = all.reduce((s, a) => s + a.duration, 0);
  const shift = (n) => setDate(toKey(addDays(fromKey(date), n)));

  return (
    <div className="admin">
      <header className="flow-header">
        <Link to="/" className="flow-back"><Icon name="back" size={18} /> <span>Volver al sitio</span></Link>
        <span className="brand-mini"><img src={config.brand.logo} alt="" /> <span>Agenda del barbero</span></span>
        <span className="flow-header-spacer" />
      </header>
      <main id="contenido" className="container admin-main">
        <p className="eyebrow">Vista de ejemplo · sin login</p>
        <h1>Agenda del día</h1>

        <div className="admin-controls">
          <label className="field-inline">Sede
            <select value={sedeId} onChange={(e) => setSedeId(e.target.value)}>
              {config.sedes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <div className="date-nav" role="group" aria-label="Cambiar día">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => shift(-1)} aria-label="Día anterior" disabled={date <= todayKey()}><Icon name="back" size={16} /></button>
            <strong aria-live="polite">{formatDateLong(date)}{date === todayKey() ? ' (hoy)' : ''}</strong>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => shift(1)} aria-label="Día siguiente"><Icon name="arrow" size={16} /></button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDate(todayKey())}>Hoy</button>
          </div>
        </div>

        {!hours ? (
          <p className="card empty">La sede está cerrada este día.</p>
        ) : (
          <>
            <ul className="kpis">
              <li><span>Turnos</span><strong>{all.length}</strong></li>
              <li><span>Ingresos estimados</span><strong>{formatARS(revenue)}</strong></li>
              <li><span>Ocupación</span><strong>{capacity ? Math.round((busyMin / capacity) * 100) : 0}%</strong></li>
            </ul>
            <div className="agenda">
              {columns.map(({ barber, items }) => (
                <section key={barber.id} className="card agenda-col" aria-label={`Turnos de ${barber.name}`}>
                  <div className="agenda-head">
                    <img src={barber.image} alt="" style={{ objectPosition: barber.imagePosition }} />
                    <div><h2>{barber.name}</h2><p className="muted small">{items.length} turnos · {hours[0]} a {hours[1]} hs</p></div>
                  </div>
                  {items.length === 0 && <p className="muted">Sin turnos.</p>}
                  <ol className="appts">
                    {items.map((a) => {
                      const svc = getService(a.serviceId);
                      return (
                        <li key={a.id} className={`appt ${a.demo ? '' : 'is-new'}`}>
                          <span className="appt-time">{fromMin(a.start)}<small>{fromMin(a.start + a.duration)}</small></span>
                          <span className="appt-body">
                            <strong>{a.client}</strong>
                            <span className="muted small">{svc.name}</span>
                          </span>
                          <span className="appt-side">
                            {!a.demo && <span className="badge">Nuevo</span>}
                            <span className="small">{formatARS(svc.price)}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ))}
            </div>
          </>
        )}
        <p className="muted small admin-foot">
          Los turnos <span className="badge">Nuevo</span> son los que reservaste en esta demo (se guardan en tu navegador).{' '}
          <button type="button" className="link-btn" onClick={() => { clearBookings(); setTick(tick + 1); }}>Borrar reservas de la demo</button>
        </p>
      </main>
    </div>
  );
}
