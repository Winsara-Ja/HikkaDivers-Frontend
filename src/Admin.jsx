import { useEffect, useState } from 'react';
import { api } from './api.js';
import { experiences, diveTypes } from './booking-options.js';

const dateOnly = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const receivedAt = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Colombo' });
const labelFor = (options, value) => options.find(([key]) => key === value)?.[1] || value;

function Login({ onSuccess }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError('');
    try {
      await api('admin/login', { method: 'POST', data: Object.fromEntries(new FormData(event.currentTarget)) });
      onSuccess();
    } catch (issue) {
      setError(issue.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form-panel staff-login" onSubmit={submit}>
      <h2>Staff sign in</h2>
      <fieldset disabled={pending}>
        <label className="form-field">Username <input name="username" autoComplete="username" maxLength={64} required /></label>
        <label className="form-field">Password <input name="password" type="password" autoComplete="current-password" maxLength={128} required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="action">{pending ? 'Signing in…' : 'Sign in'}</button>
      </fieldset>
    </form>
  );
}

function Request({ booking }) {
  return (
    <article className="request">
      <header><h2>{booking.name}</h2><time dateTime={booking.createdAt}>{receivedAt.format(new Date(booking.createdAt))}</time></header>
      <a className="text-link" href={`mailto:${encodeURIComponent(booking.email).replace('%40', '@')}`}>{booking.email}</a>
      <dl>
        <div><dt>Preferred date</dt><dd>{dateOnly.format(new Date(`${booking.date}T00:00:00Z`))}</dd></div>
        <div><dt>Group size</dt><dd>{booking.groupSize}</dd></div>
        <div><dt>Experience</dt><dd>{labelFor(experiences, booking.experience)}</dd></div>
        <div><dt>Preferred activity</dt><dd>{labelFor(diveTypes, booking.diveType)}</dd></div>
      </dl>
      {booking.notes && <p className="request-notes">{booking.notes}</p>}
    </article>
  );
}

export default function Admin() {
  const [page, setPage] = useState(1);
  const [revision, refresh] = useState(0);
  const [inbox, setInbox] = useState({ status: 'loading' });
  const [action, setAction] = useState('');
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    api(`admin/bookings?page=${page}`, { signal: controller.signal })
      .then(({ bookings, hasNext }) => {
        if (!controller.signal.aborted) setInbox({ status: 'ready', bookings, hasNext });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setInbox({ status: error.status === 401 ? 'login' : 'error', error: error.message });
      });
    return () => controller.abort();
  }, [page, revision]);

  function reload() {
    setInbox({ status: 'loading' });
    setAction('');
    refresh((value) => value + 1);
  }

  function turnPage(next) {
    setInbox({ status: 'loading' });
    setPage(next);
  }

  async function signOut() {
    setSigningOut(true);
    setAction('');
    try {
      await api('admin/logout', { method: 'POST' });
      setInbox({ status: 'login' });
      if (page !== 1) setPage(1);
    } catch (error) {
      setAction(error.message);
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <main className={inbox.status === 'ready' ? 'interior admin-page' : 'interior admin-page admin-page--login'} id="main-content">
      <div className="admin-heading">
        <div><p className="page-kicker">Hikka Divers staff</p><h1>Booking inbox<span>.</span></h1></div>
        {inbox.status === 'ready' && <div className="admin-actions">
          <button className="action action--outline" type="button" onClick={reload}>Refresh</button>
          <button className="action action--outline" type="button" onClick={signOut} disabled={signingOut}>{signingOut ? 'Signing out…' : 'Sign out'}</button>
        </div>}
      </div>
      {action && <p className="form-error" role="alert">{action}</p>}
      {inbox.status === 'login' && <Login onSuccess={reload} />}
      {inbox.status === 'loading' && <p role="status">Loading booking requests…</p>}
      {inbox.status === 'error' && <div><p className="form-error" role="alert">{inbox.error}</p><button className="action" type="button" onClick={reload}>Try again</button></div>}
      {inbox.status === 'ready' && <>
        <div className="requests">
          {inbox.bookings.length ? inbox.bookings.map((booking) => <Request booking={booking} key={booking.id} />) : <p>No booking requests yet.</p>}
        </div>
        {(page > 1 || inbox.hasNext) && <nav className="admin-pagination" aria-label="Booking request pages">
          <button className="action action--outline" type="button" onClick={() => turnPage(page - 1)} disabled={page === 1}>Previous</button>
          <span>Page {page}</span>
          <button className="action action--outline" type="button" onClick={() => turnPage(page + 1)} disabled={!inbox.hasNext}>Next</button>
        </nav>}
      </>}
    </main>
  );
}
