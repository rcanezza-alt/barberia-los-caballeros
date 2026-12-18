import config from '../../config';

export default function Team() {
  return (
    <section id="equipo" className="section section-alt">
      <div className="container">
        <p className="eyebrow">El equipo</p>
        <h2>Manos con años de oficio</h2>
        <div className="team-grid">
          {config.barbers.map((b) => (
            <article key={b.id} className="team-card">
              <img src={b.image} alt={`Retrato de ${b.name}`} loading="lazy" style={{ objectPosition: b.imagePosition }} />
              <div>
                <h3>{b.name}</h3>
                <p className="gold">{b.role}</p>
                <p className="muted">{b.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
