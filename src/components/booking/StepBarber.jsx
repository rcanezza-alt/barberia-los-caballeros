import Icon from '../Icon';
import config from '../../config';
import { barbersFor, getSede } from '../../lib/availability';
import ChoiceCard from './ChoiceCard';

const DAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const daysAt = (barber, sedeId) =>
  [1, 2, 3, 4, 5, 6, 0].filter((d) => barber.schedule[d] === sedeId).map((d) => DAY[d]).join(', ');

export default function StepBarber({ booking, dispatch }) {
  const list = barbersFor(booking.sedeId, booking.serviceId);
  const sede = getSede(booking.sedeId);
  const pick = (v) => dispatch({ type: 'set', patch: { barberId: v } });
  return (
    <>
      <p className="step-lead"><Icon name="info" size={16} /> <span>Mostramos quienes atienden en {sede.name} y realizan este servicio.</span></p>
      <div className="choice-list" role="radiogroup" aria-labelledby="step-title">
        <ChoiceCard name="peluquero" value="any" checked={booking.barberId === 'any'} onChange={pick} className="choice-media">
          <span className="choice-avatar choice-avatar-any" aria-hidden="true"><Icon name="bolt" size={26} /></span>
          <span className="choice-body">
            <span className="choice-head"><span className="choice-title">Cualquiera disponible</span><span className="badge">Más horarios</span></span>
            <span className="choice-sub">Te asignamos el primer profesional libre en el horario que elijas.</span>
          </span>
        </ChoiceCard>
        {list.map((b) => (
          <ChoiceCard key={b.id} name="peluquero" value={b.id} checked={booking.barberId === b.id} onChange={pick} className="choice-media">
            <img src={b.image} alt="" loading="lazy" className="choice-avatar" style={{ objectPosition: b.imagePosition }} />
            <span className="choice-body">
              <span className="choice-head"><span className="choice-title">{b.name}</span></span>
              <span className="choice-sub">{b.role} — {b.bio}</span>
              <span className="choice-meta">Atiende acá: {daysAt(b, booking.sedeId)}</span>
            </span>
          </ChoiceCard>
        ))}
      </div>
    </>
  );
}
