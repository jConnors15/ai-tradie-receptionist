const testimonials = [
  {
    quote:
      'We were losing at least 3–4 jobs a week to missed calls. The AI picks up every single one and sends me a summary. I booked two extra jobs in the first week.',
    author: '— Mark T.',
    role: 'Owner, MR Plumbing',
  },
  {
    quote:
      "I'm on a roof all day. I can't answer the phone. Now I check my summaries at lunch and I've already got the name, suburb, and job type. It's made quoting so much faster.",
    author: '— Dan S.',
    role: 'Owner, SkyLine Electrical',
  },
  {
    quote:
      "The biggest complaint in trades is not calling back. Now every lead gets a call back in under a minute, even at 10pm. Our conversion rate has gone up noticeably.",
    author: '— Kyle R.',
    role: 'Director, CoolBreeze HVAC',
  },
];

const painPoints = [
  {
    icon: '🔧',
    title: "You're on the tools, not on the phone",
    body: "You can't stop mid-job to answer every new enquiry — so you don't, and the lead disappears.",
  },
  {
    icon: '📵',
    title: 'Voicemail kills the deal',
    body: "Most callers hang up the moment they hear a voicemail greeting. You'll never know they called.",
  },
  {
    icon: '💸',
    title: 'Every unanswered ad lead costs you money',
    body: "If you're running Google or Meta ads, each missed call is direct cash thrown out the window.",
  },
];

const steps = [
  {
    num: '1',
    title: 'Call comes in',
    body: 'Your AI receptionist picks up every inbound or missed call — including after hours and weekends — in under 60 seconds.',
  },
  {
    num: '2',
    title: 'Lead is qualified',
    body: 'It asks the right questions: name, suburb, job type, urgency. Emergency jobs get flagged immediately.',
  },
  {
    num: '3',
    title: 'You get the summary',
    body: 'A clean lead summary lands in your SMS, email, or CRM straight away. No vague voicemails. Just usable info.',
  },
];

const useCases = [
  {
    icon: '📞',
    title: 'Inbound call handling',
    bullets: [
      'Answers every call in under 60 seconds',
      'Handles common questions about availability and pricing',
      'Books callback windows or appointment requests on the spot',
    ],
    perfectFor: 'Plumbers, Electricians, HVAC, Locksmiths, Roofers',
  },
  {
    icon: '🌙',
    title: 'After-hours & overflow',
    bullets: [
      'Never sends a caller to voicemail again — even at 11pm',
      'Flags true emergencies so you can decide to respond',
      'Queues non-urgent jobs for your morning follow-up',
    ],
    perfectFor: "Any tradie who doesn't employ a receptionist",
  },
  {
    icon: '🎯',
    title: 'Lead qualification',
    bullets: [
      'Filters out time-wasters and tyre-kickers automatically',
      'Collects all the info you need before you call back',
      'Sends detailed notes directly to your CRM or inbox',
    ],
    perfectFor: 'Owner-operators busy on-site all day',
  },
  {
    icon: '📆',
    title: 'Appointment confirmation',
    bullets: [
      'Calls to confirm jobs the day before — reducing no-shows by up to 50%',
      'Reschedules automatically if the customer can\'t make it',
      'Keeps your calendar full and your drive time planned',
    ],
    perfectFor: 'HVAC service runs, electrical installs, scheduled maintenance',
  },
];

const leadSummary = [
  { key: 'Name', val: 'Sarah M.' },
  { key: 'Phone', val: '04XX XXX XXX' },
  { key: 'Suburb', val: 'Coburg, VIC' },
  { key: 'Job type', val: 'Hot water system leaking' },
  { key: 'Urgency', val: 'Same day — water on the floor' },
  { key: 'Callback', val: 'ASAP' },
];

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="container nav-inner">
          <div className="nav-logo">Tradie<span>AI</span></div>
          <a href="#demo" className="btn-nav">Book a Demo</a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="eyebrow">AI Receptionist for Tradies</div>
            <h1>Every missed call is a job going to someone else.</h1>
            <p className="hero-sub">
              Our AI receptionist answers every call in under 60 seconds — qualifies the lead, flags urgent jobs,
              and sends you a clear summary before you&apos;ve put your tools down.
            </p>
            <a href="#demo" className="btn-primary">Hear the AI in Action →</a>
            <p className="hero-trust">Built for plumbers, electricians, HVAC, and trade businesses across Australia.</p>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="section">
          <div className="container">
            <p className="proof-label">What tradies are saying</p>
            <div className="proof-grid">
              {testimonials.map((t) => (
                <div className="card" key={t.author}>
                  <div className="stars">★★★★★</div>
                  <p className="proof-quote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="proof-author">{t.author}</div>
                  <div className="proof-role">{t.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section">
          <div className="container">
            <div className="section-label">The problem</div>
            <h2>You&apos;re losing jobs you don&apos;t even know about.</h2>
            <p className="section-sub">
              Most callers won&apos;t leave a voicemail. They won&apos;t call back. They&apos;ll just ring the next tradie on the list.
            </p>
            <div className="pain-grid">
              {painPoints.map((p) => (
                <div className="card pain-card" key={p.title}>
                  <div className="pain-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how-it-works">
          <div className="container">
            <div className="section-label">How it works</div>
            <h2>Set it up once. Let it run 24/7.</h2>
            <p className="section-sub">
              No app to manage. No scripts to maintain. Your AI receptionist just handles calls the way you&apos;d want
              a great employee to.
            </p>
            <div className="steps">
              {steps.map((s) => (
                <div className="step" key={s.num}>
                  <div className="step-num">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
            <div className="lead-example">
              <div className="lead-example-label">Example lead summary</div>
              {leadSummary.map((row) => (
                <div className="lead-row" key={row.key}>
                  <span className="lead-key">{row.key}</span>
                  <span className="lead-val">{row.val}</span>
                </div>
              ))}
              <p className="lead-footer">Clear, instant, usable. Ready to quote before you&apos;ve even called back.</p>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="section">
          <div className="container">
            <div className="section-label">Where it works</div>
            <h2>Built for how tradies actually operate.</h2>
            <p className="section-sub">
              Whether you&apos;re solo or running a team, these are the situations where tradies are already using it.
            </p>
            <div className="use-grid">
              {useCases.map((u) => (
                <div className="card use-card" key={u.title}>
                  <h3>{u.icon} {u.title}</h3>
                  <ul className="use-bullets">
                    {u.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="perfect-for">Perfect for: <span>{u.perfectFor}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="section final-cta" id="demo">
          <div className="container">
            <div className="section-label">Ready to stop losing jobs?</div>
            <h2>Hear what your callers will hear — in 60 seconds.</h2>
            <p>
              We&apos;ll set up a live demo around your trade, your call types, and exactly how you want leads handled.
            </p>
            <a href="mailto:hello@example.com?subject=AI%20Receptionist%20Demo" className="btn-primary">
              Book a Free Demo →
            </a>
            <p className="risk">No lock-in. No setup fee for the demo. Just a 20-minute conversation.</p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <p>© 2025 TradieAI · <a href="mailto:hello@example.com">hello@example.com</a> · <a href="#">Privacy Policy</a></p>
        </div>
      </footer>
    </>
  );
}
