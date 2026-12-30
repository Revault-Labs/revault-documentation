import { useState } from 'react';
import { Check, Copy, Link2, X } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  label?: string;
  variant?: 'icon' | 'link' | 'compact';
  className?: string;
}

export function CopyButton({
  value,
  label = 'Copy',
  variant = 'compact',
  className = '',
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 1500);
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 1500);
    }
  }

  if (variant === 'link') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={status === 'copied' ? 'Link copied' : `Copy link to ${label}`}
        title={status === 'copied' ? 'Copied' : 'Copy section link'}
        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border border-transparent text-[var(--faint)] transition-colors duration-150 hover:border-[var(--line)] hover:bg-[var(--bg-raised)] hover:text-[var(--ink)] cursor-pointer ${className}`}
      >
        {status === 'copied' ? (
          <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" strokeWidth={2} aria-hidden="true" />
        ) : status === 'error' ? (
          <X className="h-3.5 w-3.5 text-[var(--danger)]" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span className="sr-only" aria-live="polite">
          {status === 'copied' ? 'Section link copied' : status === 'error' ? 'Failed to copy link' : ''}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={status === 'copied' ? 'Copied to clipboard' : label}
      className={`invert-block inline-flex h-7 shrink-0 items-center gap-1.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] whitespace-nowrap cursor-pointer ${className}`}
    >
      {status === 'copied' ? (
        <>
          <Check className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : status === 'error' ? (
        <>
          <X className="h-3 w-3 text-[var(--danger)]" strokeWidth={2} aria-hidden="true" />
          <span>Failed</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
