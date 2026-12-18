import config from '../../config';
import Icon from '../Icon';

export default function Reviews() {
  return (
    <section id="resenas" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Reseñas</p>
        <h2>Lo que dicen los socios</h2>
        <p className="section-lead">Reseñas de ejemplo para la demo.</p>
        <div className="review-grid">
          {config.reviews.map((r) => (
            <figure key={r.name} className="card review">
              <div className="stars" role="img" aria-label={`${r.stars} de 5 estrellas`}>
                {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={16} filled={i < r.stars} className={i < r.stars ? '' : 'star-off'} />)}
              </div>
              <blockquote>“{r.text}”</blockquote>
              <figcaption><strong>{r.name}</strong> · {r.place}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
