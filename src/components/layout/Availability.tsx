import { identity } from '../../data/portfolio';

export function Availability({ compact = false }: { compact?: boolean }) {
  const { open, label, closedLabel, note } = identity.availability;
  return (
    <span className={`avail ${open ? 'is-open' : ''}`} title={note}>
      <span className="avail__dot" aria-hidden="true" />
      <span>{open ? label : closedLabel}</span>
      {!compact && <span className="sr-only">. {note}</span>}
    </span>
  );
}
