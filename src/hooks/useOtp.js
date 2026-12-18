import { useCallback, useEffect, useRef, useState } from 'react';

const LENGTH = 6;
const RESEND_SECONDS = 60;
const EXPIRES_SECONDS = 5 * 60;
const MAX_ATTEMPTS = 3;

/**
 * Lógica del código de un solo uso (OTP) de 6 dígitos — 100 % simulada en el navegador.
 *
 * - Reenvío con cuenta regresiva de 60 s.
 * - Vence a los 5 minutos.
 * - Máximo 3 intentos: al agotarlos el código se invalida y hay que pedir uno nuevo.
 *
 * TODO BACKEND: `send()` debe llamar a POST /api/otp/send { email } (el servidor genera,
 * guarda con hash y TTL, y envía el mail). `verify()` debe llamar a
 * POST /api/otp/verify { email, code } y recibir ok / intentos restantes / vencido.
 * Los contadores de intentos y vencimiento deben vivir en el servidor, no acá.
 */
export default function useOtp({ onDemoCode }) {
  const [state, setState] = useState({ sent: false, code: '', sentAt: 0, attempts: 0 });
  const [now, setNow] = useState(Date.now());
  const onDemo = useRef(onDemoCode);
  onDemo.current = onDemoCode;

  useEffect(() => {
    if (!state.sent) return undefined;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [state.sent]);

  const send = useCallback(() => {
    // TODO BACKEND: POST /api/otp/send. Acá se genera local y se muestra en un toast (MODO DEMO).
    const code = String(Math.floor(Math.random() * 10 ** LENGTH)).padStart(LENGTH, '0');
    setState({ sent: true, code, sentAt: Date.now(), attempts: 0 });
    setNow(Date.now());
    onDemo.current?.(code);
  }, []);

  const elapsed = (now - state.sentAt) / 1000;
  const expiresIn = Math.max(0, Math.ceil(EXPIRES_SECONDS - elapsed));
  const resendIn = Math.max(0, Math.ceil(RESEND_SECONDS - elapsed));
  const expired = state.sent && expiresIn === 0;
  const locked = state.sent && state.attempts >= MAX_ATTEMPTS;

  /** Devuelve { ok } o { ok:false, reason: 'expired'|'locked'|'wrong'|'incomplete', left } */
  const verify = useCallback(
    (entered) => {
      if (entered.length < LENGTH) return { ok: false, reason: 'incomplete' };
      if (expired) return { ok: false, reason: 'expired' };
      if (locked) return { ok: false, reason: 'locked' };
      // TODO BACKEND: POST /api/otp/verify
      if (entered === state.code) return { ok: true };
      const attempts = state.attempts + 1;
      setState((s) => ({ ...s, attempts }));
      return { ok: false, reason: attempts >= MAX_ATTEMPTS ? 'locked' : 'wrong', left: MAX_ATTEMPTS - attempts };
    },
    [expired, locked, state.attempts, state.code],
  );

  const reset = useCallback(() => setState({ sent: false, code: '', sentAt: 0, attempts: 0 }), []);

  return { length: LENGTH, sent: state.sent, send, verify, reset, expiresIn, resendIn, expired, locked, attemptsLeft: MAX_ATTEMPTS - state.attempts, demoCode: state.code };
}
