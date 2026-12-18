import config from '../../config';
import Icon from '../Icon';
import { whatsappUrl } from '../../lib/links';

export default function WhatsAppFab() {
  return (
    <a className="wa-fab" href={whatsappUrl(`Hola ${config.brand.name}! Quiero consultar por un turno.`)} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
