import { useState } from 'react';
import Icon from '../Icon';
import OtpInput from './OtpInput';
import useOtp from '../../hooks/useOtp';
import { useToast } from '../Toast';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** Paso 5: email + código de 6 dígitos (sin contraseña). */
export default function StepVerify({ booking, dispatch, onVerified }) {
  const toast = useToast();
  const [code, setCode] = useState('');
  const [emailError, setEmailError] = useState('');
  const [error, setError] = useState('');

  const showDemoCode = (c) =>
    toast.show({
      key: 'otp',
      title: 'MODO DEMO · código de verificación',
      body: `En un sitio real esto llegaría a ${booking.email}. Para avanzar usá:`,
      code: c,
      duration: 0,
      action: { label: 'Autocompletar código', onClick: () => setCode(c) },
    });
  const otp = useOtp({ onDemoCode: showDemoCode });

  const sendCode = (e) => {
    e?.preventDefault();
    if (!EMAIL_RE.test(booking.email.trim())) {
      setEmailError('Ingresá un email válido, por ejemplo nombre@correo.com');
      return;
    }
    setEmailError('');
    setError('');
    setCode('');
    otp.send();
  };

  const resend = () => { setError(''); setCode(''); otp.send(); };

  const changeEmail = () => { otp.reset(); toast.dismiss(); setCode(''); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    const r = otp.verify(code);
    if (r.ok) { toast.show({ key: 'otp', title: 'Email verificado', duration: 2500 }); return onVerified(); }
    setCode('');
    setError(
      {
        incomplete: 'Ingresá los 6 dígitos del código.',
        expired: 'El código venció. Pedí uno nuevo.',
        locked: 'Superaste los 3 intentos. Pedí un código nuevo.',
        wrong: `Código incorrecto. Te quedan ${r.left} ${r.left === 1 ? 'intento' : 'intentos'}.`,
      }[r.reason],
    );
  };

  if (!otp.sent) {
    return (
      <form className="form" onSubmit={sendCode} noValidate>
        <p className="step-lead"><Icon name="mail" size={16} /> <span>Sin contraseña: te mandamos un código numérico a tu casilla para confirmar el turno.</span></p>
        <div className="field">
          <label htmlFor="name">Nombre <span className="muted">(opcional)</span></label>
          <input id="name" autoComplete="name" value={booking.name} onChange={(e) => dispatch({ type: 'set', patch: { name: e.target.value } })} placeholder="Juan Pérez" />
        </div>
        <div className="field">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={booking.email}
            aria-invalid={!!emailError || undefined}
            aria-describedby={emailError ? 'email-err' : undefined}
            onChange={(e) => dispatch({ type: 'set', patch: { email: e.target.value } })}
            placeholder="nombre@correo.com"
          />
          {emailError && <p id="email-err" className="field-error" role="alert">{emailError}</p>}
        </div>
        <button type="submit" className="btn btn-primary btn-block">Enviar código <Icon name="arrow" size={18} /></button>
        <p className="field-hint">Demo: no se envía ningún mail real; el código aparece en pantalla.</p>
      </form>
    );
  }

  const blocked = otp.expired || otp.locked;
  return (
    <form className="form" onSubmit={submit} noValidate>
      <p className="step-lead"><Icon name="mail" size={16} /> <span>Enviamos un código a <strong>{booking.email}</strong>.{' '}
        <button type="button" className="link-btn" onClick={changeEmail}>Cambiar email</button></span></p>

      <label className="otp-label" id="otp-label">Código de verificación de 6 dígitos</label>
      <OtpInput value={code} onChange={setCode} disabled={blocked} invalid={!!error} describedBy="otp-status otp-err" />

      <p id="otp-err" className="field-error" role="alert">{error}</p>
      <p id="otp-status" className={`otp-status ${otp.expired ? 'is-bad' : ''}`}>
        <Icon name="clock" size={16} />
        {otp.expired ? 'El código venció.' : <>Vence en <strong>{mmss(otp.expiresIn)}</strong> · {otp.attemptsLeft} {otp.attemptsLeft === 1 ? 'intento' : 'intentos'} restantes</>}
      </p>

      <button type="submit" className="btn btn-primary btn-block" disabled={blocked || code.length < otp.length}>
        Verificar y confirmar reserva <Icon name="arrow" size={18} />
      </button>
      <div className="otp-actions">
        <button type="button" className="btn btn-ghost" onClick={resend} disabled={otp.resendIn > 0 && !otp.locked && !otp.expired}>
          <Icon name="refresh" size={16} /> {otp.resendIn > 0 && !otp.locked && !otp.expired ? `Reenviar en ${otp.resendIn} s` : 'Reenviar código'}
        </button>
        <button type="button" className="link-btn" onClick={() => showDemoCode(otp.demoCode)}>Ver código de demo</button>
      </div>
    </form>
  );
}
