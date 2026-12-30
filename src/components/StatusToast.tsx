import { X } from 'lucide-react';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  clearNotifications,
  createNotificationItem,
  dismissNotification,
  enqueueNotification,
  NOTIFICATION_THEME,
  type NotificationItem,
  type NotificationKind,
  type NotificationOptions,
} from '../utils/notifications';
import { NotificationIcon } from './CyberAlert';

export interface ToastNotice {
  id: number;
  kind: NotificationKind;
  message: string;
  title?: string;
  code?: string;
  durationMs?: number;
  persist?: boolean;
}

export interface NotifyApi {
  (kind: NotificationKind, message: string, options?: NotificationOptions): number;
  success: (message: string, options?: NotificationOptions) => number;
  error: (message: string, options?: NotificationOptions) => number;
  warning: (message: string, options?: NotificationOptions) => number;
  info: (message: string, options?: NotificationOptions) => number;
  dismiss: (id: number) => void;
  clear: () => void;
}

const NotificationContext = createContext<NotifyApi | null>(null);

function ToastCard({
  item,
  onDismiss,
}: {
  item: NotificationItem;
  onDismiss: (id: number) => void;
}) {
  const [paused, setPaused] = useState(false);
  const remainingRef = useRef(item.durationMs);
  const startedAtRef = useRef(Date.now());
  const theme = NOTIFICATION_THEME[item.kind];

  useEffect(() => {
    if (item.persist || item.durationMs <= 0 || paused) return;
    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      onDismiss(item.id);
    }, Math.max(0, remainingRef.current));

    return () => {
      window.clearTimeout(timer);
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    };
  }, [item.id, item.durationMs, item.persist, paused, onDismiss]);

  return (
    <div
      role={theme.ariaRole}
      aria-live={theme.ariaLive}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`pointer-events-auto relative w-full overflow-hidden rounded-xl border shadow-[0_18px_48px_rgba(0,0,0,0.82)] backdrop-blur-md ${theme.border} ${theme.surface} ${theme.anim}`}
    >
      <div className="flex items-start gap-3 px-4 py-3.5">
        <div className="mt-0.5 shrink-0">
          <NotificationIcon kind={item.kind} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded border px-1.5 py-0.5 csume-terminal-font text-[10px] font-semibold tracking-[0.12em] ${theme.badge}`}
            >
              [{item.code}]
            </span>
            {item.title && (
              <p className={`font-display text-[13px] font-semibold leading-snug ${theme.titleColor}`}>
                {item.title}
              </p>
            )}
          </div>
          <p className={`mt-1 break-words font-body text-[12.5px] leading-snug ${theme.bodyColor}`}>
            {item.message}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          aria-label="Dismiss notification"
          className="shrink-0 cursor-pointer rounded-lg p-1 text-[#8b95a5] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {!item.persist && item.durationMs > 0 && (
        <div aria-hidden="true" className="h-[2px] w-full bg-white/[0.06]">
          <div
            style={{
              animationDuration: `${item.durationMs}ms`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
            className={`csume-toast-progress h-full w-full ${theme.progressBar}`}
          />
        </div>
      )}
    </div>
  );
}

export function NotificationViewport({
  items,
  onDismiss,
}: {
  items: NotificationItem[];
  onDismiss: (id: number) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 top-[84px] z-[130] flex flex-col items-center gap-2.5 px-4 sm:inset-x-auto sm:bottom-20 sm:right-6 sm:top-auto sm:w-full sm:max-w-[390px] sm:flex-col-reverse sm:items-end sm:px-0"
    >
      {items.map((item) => (
        <ToastCard key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setItems((prev) => dismissNotification(prev, id));
  }, []);

  const clear = useCallback(() => {
    setItems(clearNotifications());
  }, []);

  const push = useCallback(
    (kind: NotificationKind, message: string, options?: NotificationOptions): number => {
      idRef.current += 1;
      const nextId = idRef.current;
      const item = createNotificationItem(nextId, kind, message, options);
      setItems((prev) => enqueueNotification(prev, item));
      return nextId;
    },
    []
  );

  const api = useMemo<NotifyApi>(() => {
    const fn = ((kind: NotificationKind, message: string, options?: NotificationOptions) =>
      push(kind, message, options)) as NotifyApi;
    fn.success = (message, options) => push('success', message, options);
    fn.error = (message, options) => push('error', message, options);
    fn.warning = (message, options) => push('warning', message, options);
    fn.info = (message, options) => push('info', message, options);
    fn.dismiss = dismiss;
    fn.clear = clear;
    return fn;
  }, [push, dismiss, clear]);

  return (
    <NotificationContext.Provider value={api}>
      {children}
      <NotificationViewport items={items} onDismiss={dismiss} />
    </NotificationContext.Provider>
  );
}

export function useNotify(): NotifyApi {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotify must be used inside <NotificationProvider>.');
  }
  return ctx;
}

/**
 * Backward-compatible single toast renderer.
 */
export function StatusToast({
  toast,
  onDismiss,
}: {
  toast: ToastNotice | null;
  onDismiss: () => void;
}) {
  if (!toast) return null;
  const item = createNotificationItem(toast.id, toast.kind, toast.message, {
    title: toast.title,
    code: toast.code,
    durationMs: toast.durationMs,
    persist: toast.persist,
  });
  return <NotificationViewport items={[item]} onDismiss={onDismiss} />;
}
