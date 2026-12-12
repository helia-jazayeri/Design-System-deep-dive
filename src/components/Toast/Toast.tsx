import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useT } from '../../i18n';
import { Icon } from '../Icon';
import styles from './Toast.module.css';

export interface ToastOptions {
  /** `error` keeps the message on screen longer and uses the error icon. */
  tone?: 'default' | 'success' | 'error';
}

interface ToastEntry extends Required<ToastOptions> {
  id: number;
  message: string;
}

interface ToastApi {
  show: (message: string, options?: ToastOptions) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Shows short confirmations, such as "Link copied", in a polite live region at the bottom. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((toast) => toast.id !== id)), []);
  const show = useCallback((message: string, options?: ToastOptions) => {
    const id = nextId.current++;
    setToasts((list) => [...list.slice(-2), { id, message, tone: options?.tone ?? 'default' }]);
  }, []);
  const api = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className={styles.region} role="status" aria-live="polite">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }: { toast: ToastEntry; onDismiss: (id: number) => void }) {
  const t = useT();
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), toast.tone === 'error' ? 7000 : 4000);
    return () => window.clearTimeout(timer);
  }, [toast.id, toast.tone, onDismiss]);

  return (
    <div className={styles.toast} data-tone={toast.tone}>
      {toast.tone === 'success' ? <Icon name="checkCircle" size={26} className={styles.icon} /> : null}
      {toast.tone === 'error' ? <Icon name="alertCircle" size={26} className={styles.icon} /> : null}
      <span className={styles.message}>{toast.message}</span>
      <button type="button" className={styles.close} aria-label={t('ui.dismiss')} onClick={() => onDismiss(toast.id)}>
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}

export function useToast(): ToastApi {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside <ToastProvider>');
  return context;
}
