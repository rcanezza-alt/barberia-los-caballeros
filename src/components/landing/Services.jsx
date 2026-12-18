import { Link } from 'react-router-dom';
import config from '../../config';
import Icon from '../Icon';
import { formatARS, formatDuration } from '../../lib/format';

export default function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container">
        <p className="eyebrow">Servicios</p>
        <h2>Oficio, tiempo y detalle</h2>
        <p className="section-lead">Todos incluyen toalla caliente y bebida de bienvenida.</p>
        <div className="service-grid">
          {config.services.map((s) => (
            <article key={s.id} className="card service-card">
              <div className="choice-head">
                <h3>{s.name}</h3>
                {s.tag && <span className="badge">{s.tag}</span>}
              </div>
              <p className="muted">{s.description}</p>
              <div className="choice-foot">
                <span className="chip"><Icon name="clock" size={14} /> {formatDuration(s.duration)}</span>
                <span className="price">{formatARS(s.price)}</span>
              </div>
              <Link to={`/turnos?servicio=${s.id}`} className="btn btn-outline btn-block">Reservar este servicio</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
