import { Link } from 'react-router-dom';
import config from '../../config';
import Icon from '../Icon';
import { instagramUrl } from '../../lib/links';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-in">
        <div>
          <p className="brand-name">{config.brand.name} <span className="gold">· {config.brand.subtitle}</span></p>
          <p className="muted">{config.brand.tagline}</p>
          <p className="muted small">Demo con fines ilustrativos. Datos, reseñas y precios de ejemplo.</p>
        </div>
        <div className="footer-links">
          <a href={instagramUrl()} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={18} /> @{config.brand.instagram}</a>
          <a href={`mailto:${config.brand.email}`}><Icon name="mail" size={18} /> {config.brand.email}</a>
          <Link to="/turnos"><Icon name="calendar" size={18} /> Sacá turno</Link>
          <Link to="/admin"><Icon name="receipt" size={18} /> Agenda del barbero (demo)</Link>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {config.brand.name}. Sitio de demostración.</p>
    </footer>
  );
}
