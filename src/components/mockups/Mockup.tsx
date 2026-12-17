import type { MockupKind } from '../../data/portfolio';

/**
 * Built-in product mockups. Pure HTML/CSS (zero image weight) sized in container units,
 * so they scale perfectly. `wire` renders the same layout as a low-fidelity wireframe.
 * Replace with real screenshots via `image` in portfolio.ts.
 */
export function Mockup({ kind, wire = false, className = '' }: { kind: MockupKind; wire?: boolean; className?: string }) {
  return (
    <div className={`mk mk--${kind} ${wire ? 'mk--wire' : ''} ${className}`} role="img" aria-label={`${kind} interface ${wire ? 'wireframe' : 'mockup'}`}>
      {kind === 'commerce' && <Commerce />}
      {kind === 'dashboard' && <Dashboard />}
      {kind === 'mobile' && <Mobile />}
      {kind === 'assistant' && <Assistant />}
    </div>
  );
}

const Frame = ({ children, url }: { children: React.ReactNode; url: string }) => (
  <div className="mk__frame">
    <div className="mk__bar">
      <i /><i /><i />
      <span className="mk__url">{url}</span>
    </div>
    <div className="mk__body">{children}</div>
  </div>
);

const Lines = ({ n = 3, w = [100, 86, 64] }: { n?: number; w?: number[] }) => (
  <div className="mk-lines">
    {Array.from({ length: n }).map((_, i) => (
      <b key={i} style={{ width: `${w[i % w.length]}%` }} />
    ))}
  </div>
);

/* ── Commerce ── */
function Commerce() {
  const items = [
    { n: 'Ridge vase', p: '$48', c: 0 },
    { n: 'Linen throw', p: '$96', c: 1 },
    { n: 'Oak tray', p: '$62', c: 2 },
  ];
  return (
    <Frame url="marlowe.example/shop">
      <header className="com__head">
        <strong>marlowe</strong>
        <nav><span>Shop</span><span>Rooms</span><span>Journal</span><span>About</span></nav>
        <span className="com__cart">Bag · 2</span>
      </header>
      <section className="com__hero">
        <div className="com__copy">
          <small>Spring edit</small>
          <h4>Objects for slower mornings.</h4>
          <Lines n={2} w={[92, 68]} />
          <span className="com__btn">Shop the edit</span>
          <em className="com__ship">Free delivery · arrives Thursday</em>
        </div>
        <div className="com__art" aria-hidden="true">
          <span className="com__sun" />
          <span className="com__vase v1" />
          <span className="com__vase v2" />
          <span className="com__vase v3" />
        </div>
      </section>
      <section className="com__row">
        {items.map((it) => (
          <div className="com__tile" key={it.n}>
            <div className={`com__img c${it.c}`} />
            <div><b>{it.n}</b><i>{it.p}</i></div>
          </div>
        ))}
      </section>
    </Frame>
  );
}

/* ── Dashboard ── */
function Dashboard() {
  return (
    <Frame url="tessera.example/overview">
      <div className="dash">
        <aside>
          <span className="dash__logo" />
          {['Overview', 'Questions', 'Reports', 'Sources', 'Team'].map((t, i) => (
            <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>
          ))}
        </aside>
        <main>
          <div className="dash__top">
            <h4>Is throughput on track?</h4>
            <span className="dash__pill">Last 30 days</span>
          </div>
          <div className="dash__stats">
            <div><small>On-time</small><b>94.2%</b><i className="up">+2.1</i></div>
            <div><small>Backlog</small><b>1,284</b><i className="dn">+86</i></div>
            <div><small>Cycle time</small><b>3.4d</b><i className="up">−0.6</i></div>
          </div>
          <div className="dash__chart">
            <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="dg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--mk-accent)" stopOpacity=".45" />
                  <stop offset="1" stopColor="var(--mk-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 70 C25 62 40 74 62 55 S105 48 128 52 S170 22 198 34 S250 12 300 18 V90 H0Z" fill="url(#dg)" />
              <path d="M0 70 C25 62 40 74 62 55 S105 48 128 52 S170 22 198 34 S250 12 300 18" fill="none" stroke="var(--mk-accent)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              <path d="M0 78 C40 74 80 70 120 66 S210 60 300 50" fill="none" stroke="var(--mk-muted)" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="dash__flag">Spike · Tue 14</span>
          </div>
          <div className="dash__rows">
            {['North hub', 'East hub', 'Depot 3'].map((r, i) => (
              <div key={r}><span>{r}</span><Lines n={1} w={[78 - i * 16]} /><b>{[96, 91, 84][i]}%</b></div>
            ))}
          </div>
        </main>
      </div>
    </Frame>
  );
}

/* ── Mobile (two phones) ── */
function Mobile() {
  return (
    <div className="mob">
      <div className="mob__phone p1">
        <div className="mob__notch" />
        <small>This week</small>
        <h4>Plan dinner,<br />not a project.</h4>
        <div className="mob__ring">
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="32" fill="none" stroke="var(--mk-line)" strokeWidth="7" />
            <circle cx="40" cy="40" r="32" fill="none" stroke="var(--mk-accent)" strokeWidth="7" strokeLinecap="round" strokeDasharray="201" strokeDashoffset="62" transform="rotate(-90 40 40)" />
          </svg>
          <b>5/7</b>
        </div>
        {['Tomato & white bean stew', 'Lemon herb chicken', 'Mushroom risotto'].map((m, i) => (
          <div className="mob__meal" key={m}>
            <span className={`mob__thumb t${i}`} />
            <div><b>{m}</b><i>{['Mon', 'Tue', 'Wed'][i]} · {[25, 35, 30][i]} min</i></div>
          </div>
        ))}
        <span className="mob__cta">Add to list</span>
      </div>
      <div className="mob__phone p2">
        <div className="mob__notch" />
        <small>Grocery list</small>
        <h4>14 items</h4>
        {[['Cherry tomatoes', true], ['Cannellini beans', true], ['Lemons', false], ['Thyme', false], ['Arborio rice', false], ['Chestnut mushrooms', false]].map(([t, d]) => (
          <div className={`mob__item ${d ? 'done' : ''}`} key={t as string}>
            <span className="mob__check" />
            <b>{t as string}</b>
          </div>
        ))}
        <span className="mob__cta ghost">Share list</span>
      </div>
    </div>
  );
}

/* ── Assistant ── */
function Assistant() {
  return (
    <Frame url="parley.example/standup">
      <div className="ai">
        <aside>
          <span className="ai__logo">parley</span>
          {['Weekly standup', 'Design review', 'Client kickoff', 'Retro'].map((t, i) => (
            <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>
          ))}
        </aside>
        <main>
          <div className="ai__msg them"><small>Maya · 12:04</small><Lines n={2} w={[96, 54]} /></div>
          <div className="ai__msg them"><small>Dev · 12:05</small><Lines n={2} w={[88, 70]} /></div>
          <div className="ai__draft">
            <small>Parley drafted 3 actions · review before they&apos;re sent</small>
            <div><b>Send revised onboarding flow</b><i>Maya · Fri</i></div>
            <div><b>Check API limits with infra</b><i>Dev · Wed</i></div>
            <div className="low"><b>Schedule user tests?</b><i>Check this</i></div>
          </div>
          <div className="ai__input"><span>Ask, edit or confirm…</span><b /></div>
        </main>
        <section className="ai__panel">
          <small>Actions</small>
          {['Confirmed', 'Proposed', 'Needs review'].map((t, i) => (
            <div key={t} className={`s${i}`}><span />{t}</div>
          ))}
        </section>
      </div>
    </Frame>
  );
}
