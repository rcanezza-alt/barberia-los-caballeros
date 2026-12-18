import Icon from '../Icon';

/** Tarjeta seleccionable accesible: un radio real (teclado y lectores de pantalla) con estilo de tarjeta. */
export default function ChoiceCard({ name, value, checked, onChange, children, className = '' }) {
  return (
    <label className={`choice ${checked ? 'is-selected' : ''} ${className}`}>
      <input type="radio" className="sr-only" name={name} value={value} checked={checked} onChange={() => onChange(value)} />
      {children}
      <span className="choice-check" aria-hidden="true">
        <Icon name="check" size={16} />
      </span>
    </label>
  );
}
