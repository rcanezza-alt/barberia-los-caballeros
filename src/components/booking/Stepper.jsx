import Icon from '../Icon';
import { STEPS } from '../../lib/booking';

/** Barra de pasos. Se puede volver a cualquier paso ya completado sin perder lo elegido. */
export default function Stepper({ current, furthest, locked, onGo }) {
  return (
    <nav className="stepper" aria-label="Pasos de la reserva">
      <ol>
        {STEPS.map((s, i) => {
          const done = i < current || (locked && i < STEPS.length - 1);
          const reachable = !locked && i <= furthest && i < STEPS.length - 1;
          const state = i === current ? 'is-current' : done ? 'is-done' : '';
          return (
            <li key={s.id} className={`stepper-item ${state}`}>
              <button
                type="button"
                className="stepper-btn"
                disabled={!reachable || i === current}
                aria-current={i === current ? 'step' : undefined}
                onClick={() => onGo(i)}
              >
                <span className="stepper-dot">{done ? <Icon name="check" size={14} /> : i + 1}</span>
                <span className="stepper-label">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
