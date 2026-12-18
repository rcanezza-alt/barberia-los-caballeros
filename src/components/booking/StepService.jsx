import config from '../../config';
import Icon from '../Icon';
import { formatARS, formatDuration } from '../../lib/format';
import ChoiceCard from './ChoiceCard';

export default function StepService({ booking, dispatch }) {
  return (
    <>
      <p className="step-lead"><Icon name="info" size={16} /> <span>Todos los servicios incluyen toalla caliente y bebida de bienvenida.</span></p>
      <div className="choice-list" role="radiogroup" aria-labelledby="step-title">
        {config.services.map((s) => (
          <ChoiceCard key={s.id} name="servicio" value={s.id} checked={booking.serviceId === s.id} onChange={(v) => dispatch({ type: 'set', patch: { serviceId: v } })}>
            <span className="choice-body">
              <span className="choice-head">
                <span className="choice-title">{s.name}</span>
                {s.tag && <span className="badge">{s.tag}</span>}
              </span>
              <span className="choice-sub">{s.description}</span>
              <span className="choice-foot">
                <span className="chip"><Icon name="clock" size={14} /> {formatDuration(s.duration)}</span>
                <span className="price">{formatARS(s.price)}</span>
              </span>
            </span>
          </ChoiceCard>
        ))}
      </div>
    </>
  );
}
