import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import {
  NOTIFICATION_THEME,
  type NotificationKind,
} from '../utils/notifications';

export function NotificationIcon({
  kind,
  className = 'h-4 w-4 shrink-0',
}: {
  kind: NotificationKind;
  className?: string;
}) {
  const color = NOTIFICATION_THEME[kind].iconColor;
  switch (kind) {
    case 'success':
      return <CheckCircle2 aria-hidden="true" className={`${className} ${color}`} />;
    case 'error':
      return <AlertCircle aria-hidden="true" className={`${className} ${color}`} />;
    case 'warning':
      return <AlertTriangle aria-hidden="true" className={`${className} ${color}`} />;
    case 'info':
      return <Info aria-hidden="true" className={`${className} ${color}`} />;
  }
}

export interface CyberAlertActionItem {
  label: string;
  targetId?: string;
}

export function CyberAlert({
  kind,
  title,
  message,
  items,
  code,
  compact = false,
  actions,
  onDismiss,
  onItemClick,
  className = '',
}: {
  kind: NotificationKind;
  title?: string;
  message?: string;
  items?: (string | CyberAlertActionItem)[];
  code?: string;
  compact?: boolean;
  actions?: ReactNode;
  onDismiss?: () => void;
  onItemClick?: (targetId: string) => void;
  className?: string;
}) {
  const theme = NOTIFICATION_THEME[kind];
  const displayCode = (code?.trim() || theme.code).toUpperCase();

  return (
    <div
      role={theme.ariaRole}
      aria-live={theme.ariaLive}
      className={`rounded-xl border backdrop-blur-sm ${theme.border} ${theme.surface} ${theme.anim} ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5 sm:px-5 sm:py-4'
      } ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0">
          <NotificationIcon kind={kind} className={compact ? 'h-4 w-4' : 'h-4 w-4 sm:h-[18px] sm:w-[18px]'} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded border px-1.5 py-0.5 csume-terminal-font text-[10px] font-semibold tracking-[0.12em] ${theme.badge}`}
            >
              [{displayCode}]
            </span>
            {title && (
              <p
                className={`font-display font-semibold leading-snug ${theme.titleColor} ${
                  compact ? 'text-[13px]' : 'text-[14px]'
                }`}
              >
                {title}
              </p>
            )}
          </div>

          {message && (
            <p
              className={`font-body leading-relaxed ${theme.bodyColor} ${
                title ? 'mt-1' : 'mt-1.5'
              } ${compact ? 'text-[12.5px]' : 'text-[13.5px]'}`}
            >
              {message}
            </p>
          )}

          {items && items.length > 0 && (
            <ul className="mt-2.5 space-y-1.5">
              {items.map((item, idx) => {
                const label = typeof item === 'string' ? item : item.label;
                const targetId = typeof item === 'string' ? undefined : item.targetId;
                return (
                  <li
                    key={`${label}-${idx}`}
                    className={`flex items-start gap-2 font-body text-[12.5px] leading-snug ${theme.bodyColor}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.progressBar}`}
                    />
                    {targetId && onItemClick ? (
                      <button
                        type="button"
                        onClick={() => onItemClick(targetId)}
                        className="cursor-pointer text-left underline decoration-current/35 underline-offset-2 transition-opacity hover:opacity-80"
                      >
                        {label}
                      </button>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {actions && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              {actions}
            </div>
          )}
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Dismiss ${kind} alert`}
            className="shrink-0 cursor-pointer rounded-lg p-1 text-[#8b95a5] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export function CyberFieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 csume-terminal-font text-[11px] leading-snug text-[#f87171]"
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f87171]" />
      <span>{message}</span>
    </p>
  );
}

export function CyberFieldHint({
  id,
  children,
  className = '',
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      id={id}
      className={`mt-1.5 font-body text-[12px] leading-snug text-[#7e8794] ${className}`}
    >
      {children}
    </p>
  );
}
