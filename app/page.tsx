import ApplicationForm from '@/components/ApplicationForm';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-4 py-16">
      {/* Wordmark */}
      <div className="mb-12 text-center animate-fade-up" style={{ animationDelay: '0ms' }}>
        <span
          style={{
            color: 'var(--gold)',
            fontFamily: 'var(--font-dm-sans)',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          Averon Advisory Partners
        </span>
      </div>

      {/* Hero */}
      <div className="text-center mb-4 animate-fade-up" style={{ animationDelay: '80ms' }}>
        <h1
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontWeight: 300,
            fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            color: 'var(--off-white)',
          }}
        >
          Your next role<br />starts here.
        </h1>
      </div>

      <div className="mb-10 animate-fade-up" style={{ animationDelay: '140ms' }}>
        <p
          className="text-center max-w-sm"
          style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}
        >
          Submit your application and our team will review it within 48 hours.
        </p>
      </div>

      {/* Signature gold rule — the one motion moment */}
      <div className="mb-10 overflow-hidden" style={{ width: '100%', maxWidth: 600, height: '1px' }}>
        <div className="animate-line h-full" style={{ background: 'var(--gold)' }} />
      </div>

      {/* Form card */}
      <div
        className="w-full animate-fade-up"
        style={{
          maxWidth: 600,
          background: 'var(--navy-card)',
          border: '1px solid var(--navy-border)',
          borderRadius: 10,
          padding: '2rem',
          animationDelay: '260ms',
        }}
      >
        <ApplicationForm />
      </div>

      <p
        className="mt-10 text-center animate-fade-up"
        style={{ color: 'var(--muted)', fontSize: '0.72rem', animationDelay: '320ms' }}
      >
        Handled in accordance with the Australian Privacy Act 1988.
      </p>
    </main>
  );
}
