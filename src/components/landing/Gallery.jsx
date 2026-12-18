import config from '../../config';

export default function Gallery() {
  return (
    <section id="galeria" className="section">
      <div className="container">
        <p className="eyebrow">Galería</p>
        <h2>El club por dentro</h2>
        <ul className="gallery">
          {config.gallery.map((g, i) => (
            <li key={g.src} className={`gallery-item g${i}`}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
