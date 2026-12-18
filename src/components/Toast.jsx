import { createContext, useCallback, useContext, useState } from 'react';
import Icon from './Icon';

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

/**
 * Toasts globales. `show({ title, body, code, action: { label, onClick }, duration })`
 * duration = 0 → queda hasta que se cierre (se usa para el código OTP de la demo).
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const show = useCallback(
    (toast) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((t) => [...t.filter((x) => !toast.key || x.key !== toast.key), { id, ...toast }]);
      if (toast.duration !== 0) setTimeout(() => dismiss(id), toast.duration ?? 5000);
      return id;
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.code ? 'toast-demo' : ''}`}>
            <div className="toast-main">
              {t.title && <strong>{t.title}</strong>}
              {t.body && <p>{t.body}</p>}
              {t.code && <p className="toast-code" aria-label={`Código ${t.code.split('').join(' ')}`}>{t.code}</p>}
              {t.action && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => { t.action.onClick(); dismiss(t.id); }}>
                  {t.action.label}
                </button>
              )}
            </div>
            <button type="button" className="icon-btn" onClick={() => dismiss(t.id)} aria-label="Cerrar aviso">
              <Icon name="close" size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
