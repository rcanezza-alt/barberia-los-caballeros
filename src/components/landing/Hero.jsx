import { Link } from 'react-router-dom';
import config from '../../config';
import Icon from '../Icon';

export default function Hero() {
  const { brand } = config;
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(18,18,18,.55), var(--bg) 96%), url(${brand.heroImage})` }}>
      <div className="container hero-in">
        <p className="eyebrow">{brand.subtitle}</p>
        <h1>{brand.heroTitle}</h1>
        <p className="hero-text">{brand.heroText}</p>
        <div className="hero-actions">
          <Link to="/turnos" className="btn btn-primary btn-lg">Sacá turno <Icon name="arrow" size={18} /></Link>
          <a href="#servicios" className="btn btn-outline btn-lg">Ver servicios</a>
        </div>
        <ul className="hero-facts">
          <li><strong>{config.sedes.length}</strong> sedes en CABA</li>
          <li><strong>{config.barbers.length}</strong> barberos de oficio</li>
          <li><strong>Reserva</strong> online en 1 minuto</li>
        </ul>
      </div>
    </section>
  );
}
