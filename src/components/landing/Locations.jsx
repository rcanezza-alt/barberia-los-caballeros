import { useState } from 'react';
import config from '../../config';
import Icon from '../Icon';
import { hoursText } from '../../lib/format';
import { mapsEmbedUrl, mapsUrl } from '../../lib/links';

export default function Locations() {
  const [id, setId] = useState(config.sedes[0].id);
  const sede = config.sedes.find((s) => s.id === id);
  return (
    <section id="sedes" className="section">
      <div className="container">
        <p className="eyebrow">Sedes</p>
        <h2>Encontranos</h2>
        <div className="loc-grid">
          <ul className="loc-list" role="radiogroup" aria-label="Elegí una sede para ver el mapa">
            {config.sedes.map((s) => (
              <li key={s.id}>
                <label className={`loc-item ${s.id === id ? 'is-selected' : ''}`}>
                  <input type="radio" className="sr-only" name="loc" checked={s.id === id} onChange={() => setId(s.id)} />
                  <span className="choice-head"><strong>{s.name}</strong><span className="badge">{s.badge}</span></span>
                  <span className="muted"><Icon name="pin" size={14} /> {s.address}, {s.city}</span>
                  <span className="muted small">{hoursText(s.hours)}</span>
                  <span className="muted small">{s.perks} · {s.phone}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="map">
            <iframe key={sede.id} title={`Mapa de ${sede.name}`} src={mapsEmbedUrl(sede)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn btn-outline btn-sm" href={mapsUrl(sede)} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
          </div>
        </div>
      </div>
    </section>
  );
}
