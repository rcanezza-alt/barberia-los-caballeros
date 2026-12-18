import { useRef } from 'react';

/**
 * Campo de código de N dígitos: auto-avance, retroceso, flechas y pegado del código completo.
 * `value` es un string de hasta `length` dígitos.
 */
export default function OtpInput({ length = 6, value, onChange, disabled, invalid, describedBy }) {
  const refs = useRef([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');
  const focus = (i) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const setAt = (i, d) => {
    const arr = digits.slice();
    arr[i] = d;
    onChange(arr.join('').slice(0, length));
  };

  const onInput = (i, e) => {
    const typed = e.target.value.replace(/\D/g, '');
    if (!typed) return setAt(i, '');
    if (typed.length > 1) return fill(i, typed); // autocompletado del teléfono / SO
    setAt(i, typed);
    focus(i + 1);
  };

  const fill = (start, text) => {
    const arr = digits.slice();
    text.slice(0, length - start).split('').forEach((c, k) => { arr[start + k] = c; });
    onChange(arr.join('').slice(0, length));
    focus(Math.min(start + text.length, length - 1));
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i]) { e.preventDefault(); if (i > 0) { setAt(i - 1, ''); focus(i - 1); } }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); focus(i - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); focus(i + 1); }
  };

  const onPaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!text) return;
    e.preventDefault();
    fill(0, text);
  };

  return (
    <div className="otp" role="group" aria-label="Código de verificación de 6 dígitos">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className={`otp-cell ${invalid ? 'is-invalid' : ''}`}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={i === 0 ? length : 1}
          value={d}
          disabled={disabled}
          aria-label={`Dígito ${i + 1} de ${length}`}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onChange={(e) => onInput(i, e)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={onPaste}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
