import { useEffect, useReducer, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import config from '../config';
import Icon from '../components/Icon';
import Stepper from '../components/booking/Stepper';
import Summary from '../components/booking/Summary';
import StepSede from '../components/booking/StepSede';
import StepService from '../components/booking/StepService';
import StepBarber from '../components/booking/StepBarber';
import StepDateTime from '../components/booking/StepDateTime';
import StepVerify from '../components/booking/StepVerify';
import StepConfirm from '../components/booking/StepConfirm';
import { bookingReducer, furthestStep, initialBooking, isStepDone, makeBookingCode, reconcile } from '../lib/booking';
import { getService, pickBarber } from '../lib/availability';
import { saveBooking } from '../lib/storage';
import { useToast } from '../components/Toast';

const TITLES = [
  ['Elegí tu sede', 'Ambientes exclusivos con coctelería y café de especialidad.'],
  ['Elegí tu servicio', null],
  ['Elegí a tu profesional', 'Especialistas en navaja clásica, degradés y estética masculina.'],
  ['Elegí fecha y horario', 'Seleccioná cuándo te queda más cómodo pasar.'],
  ['Ingresá sin contraseña', null],
  ['Turno confirmado', null],
];
const NEXT_LABEL = ['Elegir servicio', 'Elegir profesional', 'Elegir fecha y hora', 'Confirmar con mi email'];

export default function Booking() {
  const [params] = useSearchParams();
  const toast = useToast();
  const [booking, dispatch] = useReducer(bookingReducer, initialBooking, (init) =>
    reconcile({ ...init, serviceId: getService(params.get('servicio')) ? params.get('servicio') : null }),
  );
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);
  const titleRef = useRef(null);
  const first = useRef(true);

  const furthest = furthestStep(booking);
  const done = !!result;

  // Al cambiar de paso: foco en el título (lectores de pantalla / teclado) y scroll arriba.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const go = (i) => { if (!done && i <= furthest) setStep(i); };
  const next = () => { if (isStepDone(booking, step)) setStep(step + 1); };

  const confirm = () => {
    // TODO BACKEND: POST /api/appointments → crea el turno y devuelve { code }.
    // Debe rechazar con 409 si el horario ya fue tomado (acá se revalida contra los datos locales).
    const barberId = pickBarber(booking);
    if (!barberId) {
      toast.show({ title: 'Ese horario se acaba de ocupar', body: 'Elegí otro horario, por favor.', duration: 6000 });
      dispatch({ type: 'set', patch: { time: null } });
      return setStep(3);
    }
    const svc = getService(booking.serviceId);
    const code = makeBookingCode(config.brand.bookingPrefix);
    const { date, time, sedeId, serviceId, email, name } = booking;
    const [h, m] = time.split(':').map(Number);
    saveBooking({ id: code, code, barberId, sedeId, serviceId, date, start: h * 60 + m, duration: svc.duration, client: name?.trim() || email, email, demo: false });
    // TODO BACKEND: acá el servidor envía el mail de confirmación y programa el recordatorio (WhatsApp/mail).
    // TODO BACKEND (opcional): cobrar seña con Mercado Pago antes de confirmar (Checkout Pro / preferencia de pago).
    setResult({ code, barberId, sedeId, serviceId, date, time, email, name: name?.trim() });
    toast.dismiss();
    setStep(5);
  };

  const restart = () => { dispatch({ type: 'reset' }); setResult(null); setStep(0); };

  const [title, lead] = TITLES[step];
  const showSummary = step < 5;
  const stepEl = [
    <StepSede booking={booking} dispatch={dispatch} />,
    <StepService booking={booking} dispatch={dispatch} />,
    <StepBarber booking={booking} dispatch={dispatch} />,
    <StepDateTime booking={booking} dispatch={dispatch} />,
    <StepVerify booking={booking} dispatch={dispatch} onVerified={confirm} />,
    result && <StepConfirm result={result} onRestart={restart} />,
  ][step];

  return (
    <div className="booking-page">
      <header className="flow-header">
        <Link to="/" className="flow-back"><Icon name="back" size={18} /> <span>Volver al sitio</span></Link>
        <Link to="/" className="brand-mini"><img src={config.brand.logo} alt="" /> <span>{config.brand.name}</span></Link>
        <span className="flow-header-spacer" />
      </header>

      <main id="contenido" className="flow">
        <Stepper current={step} furthest={furthest} locked={done} onGo={go} />

        <div className={`flow-grid ${showSummary ? '' : 'is-single'}`}>
          <section className="flow-main" aria-labelledby="step-title">
            <p className="eyebrow">{step < 5 ? `Paso ${step + 1} de 5` : 'Reserva completa'}</p>
            <h1 id="step-title" tabIndex={-1} ref={titleRef}>{title}</h1>
            {lead && <p className="step-lead-main">{lead}</p>}
            {stepEl}
            {step > 0 && step < 5 && (
              <button type="button" className="btn btn-ghost back-btn" onClick={() => setStep(step - 1)}>
                <Icon name="back" size={16} /> Volver
              </button>
            )}
          </section>

          {showSummary && (
            <Summary
              booking={booking}
              step={step}
              canNext={isStepDone(booking, step)}
              nextLabel={NEXT_LABEL[step]}
              onNext={next}
              onEdit={go}
              hideAction={step === 4}
            />
          )}
        </div>
      </main>
    </div>
  );
}
