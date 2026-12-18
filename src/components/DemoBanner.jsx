import config from '../config';

export default function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      <span className="demo-dot" aria-hidden="true" />
      {config.brand.demoBanner}
    </div>
  );
}
