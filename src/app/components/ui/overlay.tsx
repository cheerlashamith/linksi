import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useModal } from '../../hooks';

/* ------------------------------------------------------------------ modal */

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  const ref = useModal(open, onClose);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fadeIn"
      style={{ background: 'rgba(74,11,28,0.52)', backdropFilter: 'blur(4px)' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className="w-full max-h-[90vh] flex flex-col rounded-t-[22px] sm:rounded-[20px] animate-scaleIn"
        style={{
          maxWidth: wide ? 780 : 580,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          className="flex items-start justify-between gap-3 p-5 sm:p-6 pb-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div className="flex gap-3 min-w-0">
            {icon}
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-tight">{title}</h3>
              {subtitle ? (
                <p className="text-[12.5px] mt-1" style={{ color: 'var(--ink-55)' }}>
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-[10px] shrink-0 transition-transform hover:scale-110 hover:rotate-90"
            style={{ border: '1px solid var(--border)', color: 'var(--ink-70)' }}
            aria-label="Close dialog"
          >
            <X size={15} />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 flex-1">{children}</div>

        {footer ? (
          <div className="p-5 sm:p-6 pt-4 shrink-0" style={{ borderTop: '1px solid var(--border)' }}>
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- toasts */

interface Toast {
  id: number;
  message: string;
  tone: 'heritage' | 'gold';
}

const ToastContext = createContext<((message: string, tone?: Toast['tone']) => void) | undefined>(
  undefined
);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((message: string, tone: Toast['tone'] = 'heritage') => {
    const id = Date.now() + Math.floor(performance.now() * 1000) % 1000;
    setToasts((t) => [...t.slice(-2), { id, message, tone }]);
  }, []);

  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((prev) => prev.slice(1)), 2600);
    return () => clearTimeout(t);
  }, [toasts]);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        className="fixed z-[90] bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 flex flex-col gap-2 items-center pointer-events-none px-4"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-scaleIn rounded-[12px] px-4 py-2.5 text-[13px] font-bold shadow-lg max-w-[90vw]"
            style={{
              background: t.tone === 'gold' ? 'var(--gold)' : 'var(--heritage)',
              color: t.tone === 'gold' ? 'var(--on-gold)' : 'var(--on-heritage)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

/* -------------------------------------------------------------- skeleton */

export function Skeleton({ h = 16, w = '100%', r = 8 }: { h?: number; w?: string | number; r?: number }) {
  return (
    <span
      className="block shimmer-block"
      style={{ height: h, width: w, borderRadius: r, background: 'var(--ink-08)' }}
    />
  );
}

export function LoadingScreen({ label }: { label: string }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-5 p-6"
      style={{ background: 'var(--cream)' }}
    >
      <div className="relative">
        <span
          className="block w-14 h-14 rounded-[16px] flex items-center justify-center text-[24px] font-bold animate-float"
          style={{ background: 'var(--heritage)', color: 'var(--gold)' }}
        >
          L
        </span>
      </div>
      <div className="text-center">
        <div className="text-[15px] font-bold">{label}</div>
        <div className="text-[12.5px] mt-1" style={{ color: 'var(--ink-55)' }}>
          Reading the alumni network…
        </div>
      </div>
      <div className="w-[220px] h-[3px] rounded-full overflow-hidden" style={{ background: 'var(--ink-08)' }}>
        <span
          className="block h-full w-1/3 rounded-full"
          style={{ background: 'var(--gold)', animation: 'indeterminate 1.2s ease-in-out infinite' }}
        />
      </div>
    </div>
  );
}

export function ErrorScreen({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center"
      style={{ background: 'var(--cream)' }}
    >
      <span
        className="w-14 h-14 rounded-[16px] flex items-center justify-center text-[24px] font-bold"
        style={{ background: 'var(--ink-08)', color: 'var(--heritage)' }}
      >
        !
      </span>
      <div>
        <div className="text-[16px] font-bold">Could not load the alumni dataset</div>
        <p className="text-[13px] mt-1.5 max-w-[42ch]" style={{ color: 'var(--ink-70)' }}>
          {message}
        </p>
      </div>
      <button
        onClick={onRetry}
        className="btn btn-shimmer h-10 px-5 text-[13px]"
        style={{ background: 'var(--heritage)', color: 'var(--on-heritage)', borderColor: 'var(--heritage)' }}
      >
        Try again
      </button>
    </div>
  );
}
