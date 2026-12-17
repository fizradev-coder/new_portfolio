import { useState, type FormEvent } from 'react';
import { contact, identity, socials } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { Availability } from '../layout/Availability';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

export function Contact() {
  const [type, setType] = useState(contact.projectTypes[0]);
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = { name: String(f.get('name') || ''), email: String(f.get('email') || ''), type, message: String(f.get('message') || '') };

    if (contact.formEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        e.currentTarget.reset();
      } catch {
        setStatus('error');
      }
      return;
    }
    // No backend configured: hand off to the visitor's mail client, pre-filled.
    const subject = `Project inquiry — ${data.type}`;
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('mailto');
  }

  return (
    <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact__art" aria-hidden="true">
        <span className="contact__horizon" />
        <span className="contact__planes"><i /><i /><i /></span>
        <span className="contact__ghost">Let’s talk</span>
      </div>

      <div className="section contact__inner">
        <Reveal><p className="eyebrow">{contact.eyebrow}</p></Reveal>
        <h2 id="contact-title" className="display display--xl"><SplitWords text={contact.headline} wordClass={(w) => (w.startsWith('better') || w.startsWith('experience?') ? 'is-accent' : undefined)} /></h2>
        <Reveal delay={0.1}><p className="lede">{contact.sub}</p></Reveal>

        <div className="contact__grid">
          <Reveal className="contact__direct" delay={0.1}>
            <Availability />
            <Button href={`mailto:${identity.email}`} className="btn--xl">{contact.cta}</Button>
            <a className="contact__email" href={`mailto:${identity.email}`}>{identity.email}</a>
            <ul className="contact__social">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    <span>{s.label}</span><small>{s.handle}</small><i aria-hidden="true">↗</i>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="contact__form" delay={0.2}>
            <form onSubmit={onSubmit} aria-labelledby="form-title">
              <h3 id="form-title">{contact.formTitle}</h3>
              <label><span>Your name</span><input name="name" type="text" required autoComplete="name" placeholder="Jane Doe" /></label>
              <label><span>Email</span><input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" /></label>
              <fieldset>
                <legend>What do you need?</legend>
                <div className="chips" role="radiogroup" aria-label="Project type">
                  {contact.projectTypes.map((t) => (
                    <button key={t} type="button" role="radio" aria-checked={type === t} className={`pill ${type === t ? 'pill--solid' : 'pill--outline'}`} onClick={() => setType(t)}>{t}</button>
                  ))}
                </div>
              </fieldset>
              <label><span>Tell me about the project</span><textarea name="message" rows={4} required placeholder="What are you building, and what should it help people do?" /></label>
              <div className="contact__submit">
                <Button type="submit" disabled={status === 'sending'} magnetic={false}>{status === 'sending' ? 'Sending…' : 'Send inquiry'}</Button>
                <p role="status" aria-live="polite" className={`contact__status is-${status}`}>
                  {status === 'sent' && 'Thanks — your message is on its way.'}
                  {status === 'error' && `Couldn't send. Please email ${identity.email} directly.`}
                  {status === 'mailto' && `Opening your email app… if nothing happens, write to ${identity.email}.`}
                  {status === 'idle' && (contact.formEndpoint ? '' : 'Opens your email app with this message pre-filled.')}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
