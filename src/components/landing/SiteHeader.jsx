import { useState } from 'react';
import { Link } from 'react-router-dom';
import config from '../../config';
import Icon from '../Icon';

const LINKS = [['/#servicios', 'Servicios'], ['/#galeria', 'Galería'], ['/#resenas', 'Reseñas'], ['/#sedes', 'Sedes']];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container site-header-in">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={config.brand.logo} alt="" width="40" height="40" />
          <span><strong>{config.brand.name}</strong><small>{config.brand.subtitle}</small></span>
        </Link>
        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Principal">
          {LINKS.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link to="/admin" onClick={() => setOpen(false)}>Agenda (demo)</Link>
        </nav>
        <Link to="/turnos" className="btn btn-primary btn-sm site-cta">Sacá turno</Link>
        <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-label="Menú" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'scissors'} />
        </button>
      </div>
    </header>
  );
}
