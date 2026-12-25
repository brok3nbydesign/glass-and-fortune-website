import {useRef, useState} from 'react';
import {play} from '../sound.js';
import {KIT_FORM_ID, STUDIO} from '../config.js';
import {REMINDER} from '../data/content.js';

/* The email sign-up for people who want to hear when the Steam page opens.
   The address goes straight to the studio's Kit list; nothing is kept here.
   Kit answers in the page. If it wants a "not a robot" check first, or can't
   be reached that way, the visitor is taken to Kit's own page instead. */
export default function Reminder() {
  const form = useRef(null);
  const [state, setState] = useState('idle');   // idle | sending | done | invalid
  const action = `https://app.kit.com/forms/${encodeURIComponent(KIT_FORM_ID)}/subscriptions`;

  async function submit(ev) {
    ev.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    let answer;
    try {
      const res = await fetch(action, {method: 'POST', body: new FormData(form.current), headers: {Accept: 'application/json'}});
      answer = await res.json();
    } catch {
      setState('idle');
      form.current.submit();
      return;
    }
    if (answer.status === 'success') {
      setState('done');
      play('done');
    }
    else if (answer.status === 'quarantined' && /^https:\/\/([\w-]+\.)*kit\.com\//.test(answer.url || '')) window.location.assign(answer.url);
    else setState('invalid');
  }

  return (
    <div className="reminder" id="remind">
      <div aria-live="polite">
        {state === 'done' && <p className="reminder-done"><strong>{REMINDER.doneTitle}</strong> {REMINDER.done}</p>}
      </div>
      {state !== 'done' && (
        <form ref={form} action={action} method="post" onSubmit={submit}>
          <label htmlFor="remind-email">{REMINDER.label}</label>
          <div className="reminder-row">
            <input
              id="remind-email" name="email_address" type="email" autoComplete="email" inputMode="email"
              required placeholder="you@example.com" onChange={() => state === 'invalid' && setState('idle')}
              aria-invalid={state === 'invalid'} aria-describedby={state === 'invalid' ? 'remind-error' : undefined}
            />
            <button type="submit" className="btn btn-brass" aria-disabled={state === 'sending'}>
              {state === 'sending' ? REMINDER.sending : REMINDER.button}
            </button>
          </div>
          {state === 'invalid' && <p className="reminder-error" id="remind-error" role="alert">{REMINDER.error}</p>}
        </form>
      )}
      <details className="reminder-privacy">
        <summary>{REMINDER.privacyTitle}</summary>
        <p>
          {REMINDER.privacy} The list is kept in the United States by Kit, the email service that sends them
          (<a href="https://kit.com/privacy" target="_blank" rel="noopener">Kit’s privacy policy</a>).
          To be taken off, use the unsubscribe link in either email or write
          to <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>.
        </p>
      </details>
    </div>
  );
}
