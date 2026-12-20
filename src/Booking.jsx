import { useLanguage } from './i18n.jsx';
import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from './api.js';
import { bookingContext } from './dive-catalog.js';
import { experiences, diveTypes, todayInHikkaduwa } from './booking-options.js';

function Field({ name, label, error, children }) {
  return (
    <label className="form-field" htmlFor={name}>
      <span>{label}</span>
      {children({ id: name, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${name}-error` : undefined })}
      {error && <span className="field-error" id={`${name}-error`}>{error}</span>}
    </label>
  );
}

export default function Booking() {
  const { t } = useLanguage();
  const { search } = useLocation();
  return <BookingForm key={search} initial={bookingContext(search, t)} />;
}

function BookingForm({ initial }) {
  const { t } = useLanguage();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({});
  const [received, setReceived] = useState(false);
  const requestId = useRef(null);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    requestId.current ??= crypto.randomUUID();
    setPending(true);
    setError('');
    setFields({});
    try {
      await api('bookings', { method: 'POST', data: { ...data, id: requestId.current, groupSize: Number(data.groupSize) } });
      setReceived(true);
    } catch (issue) {
      setError(issue instanceof TypeError ? 'Could not connect. Please try again.' : issue.message);
      setFields(issue.fields || {});
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="interior" id="main-content">
      <div className="page-grid booking-layout">
        <div>
          <p className="page-kicker">{t("Dive Hikkaduwa")}</p>
          <h1>{t("Plan your dive")}<span>.</span></h1>
          <p className="page-intro">{t("Send your preferred date and a few details. The Hikka Divers team will reply by email to confirm availability.")}</p>
          <figure className="page-image booking-image"><img src="/assets/two-divers-cover.webp" alt={t("Two divers underwater beneath rays of sunlight")} /></figure>
        </div>
        {received ? <div className="form-panel" role="status">
          <h2>{t("Request received.")}</h2>
          <p>{t("Look out for a reply from Hikka Divers to confirm your date.")}</p>
          <Link className="text-link" to="/">{t("Return to the surface ↗")}</Link>
        </div> : <form className="form-panel" onSubmit={submit} noValidate>
          <h2>{t("Booking request")}</h2>
          <fieldset disabled={pending}>
            <div className="field-row">
              <Field name="name" label={t('Full name')} error={fields.name && t(fields.name)}>{(props) => <input {...props} autoComplete="name" minLength={2} maxLength={100} required />}</Field>
              <Field name="email" label={t('Email address')} error={fields.email && t(fields.email)}>{(props) => <input {...props} type="email" autoComplete="email" maxLength={254} required />}</Field>
            </div>
            <div className="field-row">
              <Field name="date" label={t('Preferred date')} error={fields.date && t(fields.date)}>{(props) => <input {...props} type="date" min={todayInHikkaduwa()} required />}</Field>
              <Field name="groupSize" label={t('Number of participants')} error={fields.groupSize && t(fields.groupSize)}>{(props) => <input {...props} type="number" min={1} max={30} defaultValue={1} required />}</Field>
            </div>
            <Field name="experience" label={t('Dive experience')} error={fields.experience && t(fields.experience)}>{(props) => <select {...props} defaultValue={initial.experience} required>
              <option value="" disabled>{t("Select experience")}</option>
              {experiences.map(([value, label]) => <option key={value} value={value}>{t(label)}</option>)}
            </select>}</Field>
            <Field name="diveType" label={t('Preferred activity')} error={fields.diveType && t(fields.diveType)}>{(props) => <select {...props} defaultValue={initial.preference} required>
              <option value="" disabled>{t("Select an activity")}</option>
              {diveTypes.map(([value, label]) => <option key={value} value={value}>{t(label)}</option>)}
            </select>}</Field>
            <Field name="notes" label={t('Anything else? (optional)')} error={fields.notes && t(fields.notes)}>{(props) => <textarea {...props} rows={4} maxLength={1500} defaultValue={initial.notes} />}</Field>
            {error && <p className="form-error" role="alert">{t(error)}</p>}
            <button className="action" type="submit">{t(pending ? 'Sending…' : 'Send booking request')} <span aria-hidden="true">↗</span></button>
          </fieldset>
        </form>}
      </div>
    </main>
  );
}
