'use client';

import { useRef, useState, useCallback, DragEvent, ChangeEvent } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  file: File | null;
  disabled?: boolean;
}

const ACCEPTED = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const MAX_BYTES = 10 * 1024 * 1024;

export default function FileUpload({ onFileSelect, file, disabled }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validate = useCallback((f: File): string | null => {
    if (!ACCEPTED.includes(f.type)) return 'Only PDF or DOCX files are accepted.';
    if (f.size > MAX_BYTES) return 'File must be under 10 MB.';
    return null;
  }, []);

  const handleFile = useCallback((f: File) => {
    const err = validate(f);
    setValidationError(err);
    onFileSelect(err ? null : f);
  }, [validate, onFileSelect]);

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const borderColor = validationError
    ? 'var(--error)'
    : dragging
    ? 'var(--gold)'
    : file
    ? 'rgba(201,168,76,0.4)'
    : 'var(--navy-border)';

  return (
    <div>
      <div
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload resume — click or drag a PDF or DOCX file here"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        style={{
          border: `1px dashed ${borderColor}`,
          borderRadius: 8,
          padding: '1.5rem',
          textAlign: 'center',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'border-color 0.2s, background 0.2s',
          background: dragging ? 'var(--gold-faint)' : 'transparent',
          outline: 'none',
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          onChange={onChange}
          disabled={disabled}
          style={{ display: 'none' }}
          aria-hidden
        />

        {file ? (
          <div>
            <p style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 500 }}>
              {file.name}
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: 4 }}>
              {(file.size / 1024).toFixed(0)} KB · Click to replace
            </p>
          </div>
        ) : (
          <div>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
              Drag your resume here, or{' '}
              <span style={{ color: 'var(--gold)', textDecoration: 'underline' }}>browse</span>
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.72rem', marginTop: 6 }}>
              PDF or DOCX · Max 10 MB
            </p>
          </div>
        )}
      </div>

      {validationError && (
        <p style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: 6 }}>
          {validationError}
        </p>
      )}
    </div>
  );
}
