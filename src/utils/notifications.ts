export type NotificationKind = 'success' | 'error' | 'warning' | 'info';

export interface NotificationOptions {
  title?: string;
  durationMs?: number;
  code?: string;
  persist?: boolean;
}

export interface NotificationItem {
  id: number;
  kind: NotificationKind;
  title?: string;
  message: string;
  code: string;
  durationMs: number;
  persist: boolean;
  createdAt: number;
}

export const MAX_VISIBLE_NOTIFICATIONS = 4;

export const DEFAULT_NOTIFICATION_DURATION: Record<NotificationKind, number> = {
  success: 4000,
  error: 6000,
  warning: 5000,
  info: 4200,
};

export const NOTIFICATION_DEFAULT_CODES: Record<NotificationKind, string> = {
  success: 'OK',
  error: 'ERR',
  warning: 'WARN',
  info: 'INFO',
};

export const NOTIFICATION_DEFAULT_TITLES: Record<NotificationKind, string> = {
  success: 'Success',
  error: 'Action Failed',
  warning: 'Heads Up',
  info: 'Notice',
};

export interface NotificationThemeToken {
  code: string;
  border: string;
  surface: string;
  badge: string;
  iconColor: string;
  titleColor: string;
  bodyColor: string;
  progressBar: string;
  anim: string;
  ariaRole: 'alert' | 'status';
  ariaLive: 'assertive' | 'polite';
}

export const NOTIFICATION_THEME: Record<NotificationKind, NotificationThemeToken> = {
  success: {
    code: 'OK',
    border: 'border-[#c4f82a]/45',
    surface: 'bg-[#091007]/95',
    badge: 'bg-[#c4f82a]/14 text-[#c4f82a] border-[#c4f82a]/30',
    iconColor: 'text-[#c4f82a]',
    titleColor: 'text-white',
    bodyColor: 'text-[#cbd5e1]',
    progressBar: 'bg-[#c4f82a]',
    anim: 'csume-stdout-in',
    ariaRole: 'status',
    ariaLive: 'polite',
  },
  error: {
    code: 'ERR',
    border: 'border-[#f87171]/50',
    surface: 'bg-[#170909]/95',
    badge: 'bg-[#f87171]/14 text-[#fca5a5] border-[#f87171]/35',
    iconColor: 'text-[#f87171]',
    titleColor: 'text-[#fee2e2]',
    bodyColor: 'text-[#fecaca]/90',
    progressBar: 'bg-[#f87171]',
    anim: 'csume-denied-shake',
    ariaRole: 'alert',
    ariaLive: 'assertive',
  },
  warning: {
    code: 'WARN',
    border: 'border-[#fbbf24]/45',
    surface: 'bg-[#151006]/95',
    badge: 'bg-[#fbbf24]/14 text-[#fcd34d] border-[#fbbf24]/35',
    iconColor: 'text-[#fbbf24]',
    titleColor: 'text-[#fef3c7]',
    bodyColor: 'text-[#fde68a]/85',
    progressBar: 'bg-[#fbbf24]',
    anim: 'csume-stdout-in',
    ariaRole: 'status',
    ariaLive: 'polite',
  },
  info: {
    code: 'INFO',
    border: 'border-[#00e5ff]/45',
    surface: 'bg-[#061013]/95',
    badge: 'bg-[#00e5ff]/14 text-[#67e8f9] border-[#00e5ff]/30',
    iconColor: 'text-[#00e5ff]',
    titleColor: 'text-white',
    bodyColor: 'text-[#cbd5e1]',
    progressBar: 'bg-[#00e5ff]',
    anim: 'csume-stdout-in',
    ariaRole: 'status',
    ariaLive: 'polite',
  },
};

export function clampNotificationDuration(
  kind: NotificationKind,
  requestedMs?: number
): number {
  const fallback = DEFAULT_NOTIFICATION_DURATION[kind];
  if (typeof requestedMs !== 'number' || !Number.isFinite(requestedMs)) {
    return fallback;
  }
  return Math.min(15000, Math.max(1500, Math.round(requestedMs)));
}

export function createNotificationItem(
  id: number,
  kind: NotificationKind,
  message: string,
  options: NotificationOptions = {},
  now = Date.now()
): NotificationItem {
  const normalizedMessage = message.trim() || NOTIFICATION_DEFAULT_TITLES[kind];
  const persist = Boolean(options.persist);
  return {
    id,
    kind,
    title: options.title?.trim() || undefined,
    message: normalizedMessage,
    code: (options.code?.trim() || NOTIFICATION_DEFAULT_CODES[kind]).toUpperCase(),
    durationMs: persist ? 0 : clampNotificationDuration(kind, options.durationMs),
    persist,
    createdAt: now,
  };
}

export function enqueueNotification(
  queue: NotificationItem[],
  item: NotificationItem,
  maxItems = MAX_VISIBLE_NOTIFICATIONS
): NotificationItem[] {
  const limit = Math.max(1, maxItems);
  const next = [...queue, item];
  if (next.length <= limit) return next;
  return next.slice(next.length - limit);
}

export function dismissNotification(
  queue: NotificationItem[],
  id: number
): NotificationItem[] {
  return queue.filter((item) => item.id !== id);
}

export function clearNotifications(): NotificationItem[] {
  return [];
}
