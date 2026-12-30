import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampNotificationDuration,
  clearNotifications,
  createNotificationItem,
  DEFAULT_NOTIFICATION_DURATION,
  dismissNotification,
  enqueueNotification,
  NOTIFICATION_THEME,
} from './notifications';

test('clampNotificationDuration falls back and clamps bounds', () => {
  assert.equal(clampNotificationDuration('success'), DEFAULT_NOTIFICATION_DURATION.success);
  assert.equal(clampNotificationDuration('error', 500), 1500);
  assert.equal(clampNotificationDuration('info', 99000), 15000);
  assert.equal(clampNotificationDuration('warning', 4500.7), 4501);
  assert.equal(clampNotificationDuration('error', Number.NaN), DEFAULT_NOTIFICATION_DURATION.error);
});

test('createNotificationItem normalizes title, message, code, and persist flag', () => {
  const item = createNotificationItem(
    1,
    'warning',
    '  Session expiring soon  ',
    { title: '  Security Warning ', code: 'sec' },
    1000
  );
  assert.equal(item.id, 1);
  assert.equal(item.kind, 'warning');
  assert.equal(item.title, 'Security Warning');
  assert.equal(item.message, 'Session expiring soon');
  assert.equal(item.code, 'SEC');
  assert.equal(item.durationMs, DEFAULT_NOTIFICATION_DURATION.warning);
  assert.equal(item.persist, false);
  assert.equal(item.createdAt, 1000);

  const persistent = createNotificationItem(2, 'error', '   ', { persist: true });
  assert.equal(persistent.message, 'Action Failed');
  assert.equal(persistent.durationMs, 0);
  assert.equal(persistent.persist, true);
});

test('enqueueNotification caps stack length and preserves newest items', () => {
  let queue = clearNotifications();
  for (let i = 1; i <= 6; i += 1) {
    queue = enqueueNotification(
      queue,
      createNotificationItem(i, i % 2 === 0 ? 'error' : 'success', `Notice ${i}`),
      4
    );
  }
  assert.equal(queue.length, 4);
  assert.deepEqual(
    queue.map((n) => n.id),
    [3, 4, 5, 6]
  );
});

test('dismissNotification removes only matching id', () => {
  const a = createNotificationItem(10, 'info', 'One');
  const b = createNotificationItem(11, 'success', 'Two');
  const next = dismissNotification([a, b], 10);
  assert.deepEqual(
    next.map((n) => n.id),
    [11]
  );
});

test('NOTIFICATION_THEME configures assertive role only for errors', () => {
  assert.equal(NOTIFICATION_THEME.error.ariaRole, 'alert');
  assert.equal(NOTIFICATION_THEME.error.ariaLive, 'assertive');
  assert.equal(NOTIFICATION_THEME.success.ariaRole, 'status');
  assert.equal(NOTIFICATION_THEME.warning.ariaRole, 'status');
  assert.equal(NOTIFICATION_THEME.info.ariaRole, 'status');
});
