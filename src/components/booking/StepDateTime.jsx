import { useMemo } from 'react';
import { bookableDays, getDayStatus, getSlots } from '../../lib/availability';
import { dayNumber, dayShort, formatDateLong, formatDateRelative, monthShort } from '../../lib/format';

const STATUS_LABEL = { closed: 'Cerrado', full: 'Completo', off: 'No atiende' };
const bucket = (t) => (+t.slice(0, 2) < 13 ? 'Mañana' : +t.slice(0, 2) < 18 ? 'Tarde' : 'Noche');

export default function StepDateTime({ booking, dispatch }) {
  const ctx = { sedeId: booking.sedeId, serviceId: booking.serviceId, barberId: booking.barberId };
  const days = useMemo(() => bookableDays().map((d) => ({ date: d, status: getDayStatus({ ...ctx, date: d }) })), [booking.sedeId, booking.serviceId, booking.barberId]); // eslint-disable-line react-hooks/exhaustive-deps
  const slots = booking.date ? getSlots({ ...ctx, date: booking.date }) : [];
  const groups = ['Mañana', 'Tarde', 'Noche'].map((g) => ({ g, items: slots.filter((s) => bucket(s.time) === g) })).filter((x) => x.items.length);
  const freeCount = slots.filter((s) => s.free.length).length;

  return (
    <>
      <h3 className="subhead" id="days-title">Días disponibles</h3>
      <div className="days" role="group" aria-labelledby="days-title">
        {days.map(({ date, status }) => {
          const disabled = status !== 'open';
          const selected = booking.date === date;
          return (
            <button
              key={date}
              type="button"
              className={`day ${selected ? 'is-selected' : ''}`}
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${formatDateLong(date)}${disabled ? `, ${STATUS_LABEL[status].toLowerCase()}` : ''}`}
              onClick={() => dispatch({ type: 'set', patch: { date, time: null } })}
            >
              <span className="day-name">{formatDateRelative(date).match(/^(Hoy|Mañana)$/) ? formatDateRelative(date) : dayShort(date)}</span>
              <span className="day-num">{dayNumber(date)}</span>
              <span className="day-sub">{disabled ? STATUS_LABEL[status] : monthShort(date)}</span>
            </button>
          );
        })}
      </div>

      <h3 className="subhead" id="slots-title">Horarios</h3>
      {!booking.date && <p className="muted">Elegí un día para ver los horarios.</p>}
      {booking.date && (
        <>
          <p className="muted slots-info">{formatDateLong(booking.date)} · {freeCount} horarios libres</p>
          {groups.map(({ g, items }) => (
            <div key={g} className="slot-group" role="group" aria-label={g}>
              <h4 className="slot-group-title">{g}</h4>
              <div className="slots">
                {items.map((s) => {
                  const busy = !s.free.length;
                  const selected = booking.time === s.time;
                  return (
                    <button key={s.time} type="button" className={`slot ${selected ? 'is-selected' : ''}`} disabled={busy} aria-pressed={selected} aria-label={`${s.time} hs${busy ? ', ocupado' : ''}`} onClick={() => dispatch({ type: 'set', patch: { time: s.time } })}>
                      {s.time}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </>
      )}
    </>
  );
}
