import config from '../../config';
import { hoursText } from '../../lib/format';
import ChoiceCard from './ChoiceCard';

export default function StepSede({ booking, dispatch }) {
  return (
    <div className="choice-list" role="radiogroup" aria-labelledby="step-title">
      {config.sedes.map((s) => (
        <ChoiceCard key={s.id} name="sede" value={s.id} checked={booking.sedeId === s.id} onChange={(v) => dispatch({ type: 'set', patch: { sedeId: v } })} className="choice-media">
          <img src={s.image} alt="" loading="lazy" className="choice-img" />
          <span className="choice-body">
            <span className="choice-head">
              <span className="choice-title">{s.name}</span>
              <span className="badge">{s.badge}</span>
            </span>
            <span className="choice-sub">{s.address}, {s.city}</span>
            <span className="choice-meta">{hoursText(s.hours)} · {s.perks}</span>
          </span>
        </ChoiceCard>
      ))}
    </div>
  );
}
