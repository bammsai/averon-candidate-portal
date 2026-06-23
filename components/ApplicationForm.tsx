'use client';

import { useState, FormEvent } from 'react';
import FileUpload from './FileUpload';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const FIELD_STYLE: React.CSSProperties = {
  width: '100%',
  background: 'rgba(15, 32, 68, 0.6)',
  border: '1px solid var(--navy-border)',
  borderRadius: 6,
  padding: '0.65rem 0.85rem',
  color: 'var(--off-white)',
  fontSize: '0.9rem',
  fontFamily: 'var(--font-dm-sans)',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const LABEL_STYLE: React.CSSProperties = {
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 500,
  letterSpacing: '0.05em',
  color: 'var(--muted)',
  textTransform: 'uppercase',
  marginBottom: 6,
};

const REQUIRED_MARK = <span style={{ color: 'var(--gold)' }}> *</span>;

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={LABEL_STYLE}>
        {label}
        {required && REQUIRED_MARK}
      </label>
      {children}
    </div>
  );
}

export default function ApplicationForm() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const isLoading = formState === 'loading';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!resumeFile) {
      setErrorMsg('Please attach your resume before submitting.');
      setFormState('error');
      return;
    }

    setFormState('loading');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);
    data.set('resume', resumeFile, resumeFile.name);

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      setErrorMsg('Submission endpoint is not configured. Please contact us directly.');
      setFormState('error');
      return;
    }

    try {
      const res = await fetch(webhookUrl, { method: 'POST', body: data });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      setFormState('success');
    } catch {
      setErrorMsg('Something went wrong submitting your application. Please try again or email us directly.');
      setFormState('error');
    }
  }

  if (formState === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'var(--gold-faint)',
            border: '1px solid var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10l4 4 8-8" stroke="#C9A84C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontWeight: 400,
            fontSize: '1.6rem',
            color: 'var(--off-white)',
            marginBottom: '0.5rem',
          }}
        >
          Application received.
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
          Thank you for applying. A member of our team will be in touch within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
        <Field label="Full Name" required>
          <input
            name="fullName"
            type="text"
            required
            disabled={isLoading}
            placeholder="Jane Smith"
            style={FIELD_STYLE}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
          />
        </Field>

        <Field label="Email Address" required>
          <input
            name="email"
            type="email"
            required
            disabled={isLoading}
            placeholder="jane@example.com"
            style={FIELD_STYLE}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
          />
        </Field>

        <Field label="Phone Number" required>
          <input
            name="phone"
            type="tel"
            required
            disabled={isLoading}
            placeholder="+61 4xx xxx xxx"
            style={FIELD_STYLE}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
          />
        </Field>

        <Field label="LinkedIn Profile">
          <input
            name="linkedIn"
            type="url"
            disabled={isLoading}
            placeholder="linkedin.com/in/janesmith"
            style={FIELD_STYLE}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
          />
        </Field>
      </div>

      <Field label="Position Applying For" required>
        <input
          name="position"
          type="text"
          required
          disabled={isLoading}
          placeholder="e.g. Senior Recruitment Consultant — Financial Services"
          style={FIELD_STYLE}
          onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
          onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
        />
      </Field>

      <Field label="Cover Letter">
        <textarea
          name="coverLetter"
          rows={4}
          disabled={isLoading}
          placeholder="Tell us about yourself and why you're a great fit…"
          style={{ ...FIELD_STYLE, resize: 'vertical', minHeight: 96 }}
          onFocus={(e) => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
          onBlur={(e) => (e.target.style.borderColor = 'var(--navy-border)')}
        />
      </Field>

      <Field label="Resume" required>
        <FileUpload onFileSelect={setResumeFile} file={resumeFile} disabled={isLoading} />
      </Field>

      {formState === 'error' && errorMsg && (
        <p
          role="alert"
          style={{
            color: 'var(--error)',
            fontSize: '0.82rem',
            marginBottom: '1rem',
            padding: '0.65rem 0.85rem',
            background: 'rgba(224,112,112,0.08)',
            borderRadius: 6,
            border: '1px solid rgba(224,112,112,0.2)',
          }}
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        style={{
          width: '100%',
          padding: '0.8rem',
          background: isLoading ? 'rgba(201,168,76,0.5)' : 'var(--gold)',
          color: '#0F2044',
          fontFamily: 'var(--font-dm-sans)',
          fontWeight: 600,
          fontSize: '0.9rem',
          letterSpacing: '0.04em',
          border: 'none',
          borderRadius: 6,
          cursor: isLoading ? 'not-allowed' : 'pointer',
          transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => {
          if (!isLoading) (e.currentTarget.style.background = 'var(--gold-hover)');
        }}
        onMouseLeave={(e) => {
          if (!isLoading) (e.currentTarget.style.background = 'var(--gold)');
        }}
      >
        {isLoading ? 'Submitting…' : 'Submit Application'}
      </button>
    </form>
  );
}
