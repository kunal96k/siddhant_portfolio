import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildTypingSchedule,
  getBootPhaseLabel,
  getKeystrokeDelay,
  getSpinnerFrame,
  splitShellPrompt,
} from './typingEngine';

test('splitShellPrompt separates shell prompt prefix from typed command', () => {
  assert.deepEqual(splitShellPrompt('$ ssh siddhant@cyber'), {
    prompt: '$ ',
    body: 'ssh siddhant@cyber',
  });
  assert.deepEqual(splitShellPrompt('# whoami'), {
    prompt: '# ',
    body: 'whoami',
  });
  assert.deepEqual(splitShellPrompt('> key accepted'), {
    prompt: '',
    body: '> key accepted',
  });
});

test('getKeystrokeDelay adds natural pause on symbols and stays within bounds', () => {
  const alphaDelay = getKeystrokeDelay('a', 'b', 2, { baseMs: 68, seed: 3 });
  const symbolDelay = getKeystrokeDelay('@', 'n', 2, { baseMs: 68, seed: 3 });
  assert.ok(symbolDelay > alphaDelay, 'symbols should take slightly longer than plain letters');
  assert.ok(alphaDelay >= 22);
});

test('buildTypingSchedule produces monotonic events covering every character', () => {
  const cmd = 'sudo ./load_profile';
  const schedule = buildTypingSchedule(cmd, { startDelayMs: 120, baseMs: 64, seed: 7 });

  assert.equal(schedule.events.length, cmd.length);
  assert.equal(schedule.events[0].atMs, 120);
  assert.equal(schedule.events[schedule.events.length - 1].textSoFar, cmd);
  assert.equal(
    schedule.totalDurationMs,
    schedule.events[schedule.events.length - 1].atMs
  );

  for (let i = 1; i < schedule.events.length; i++) {
    assert.ok(
      schedule.events[i].atMs > schedule.events[i - 1].atMs,
      `event ${i} must occur strictly after event ${i - 1}`
    );
    assert.equal(
      schedule.events[i].textSoFar.length,
      schedule.events[i - 1].textSoFar.length + 1
    );
  }
});

test('buildTypingSchedule handles empty string safely', () => {
  const schedule = buildTypingSchedule('', { startDelayMs: 50 });
  assert.equal(schedule.events.length, 0);
  assert.equal(schedule.totalDurationMs, 50);
});

test('getSpinnerFrame cycles safely across positive and negative indices', () => {
  const first = getSpinnerFrame(0);
  assert.equal(getSpinnerFrame(10), first);
  assert.ok(getSpinnerFrame(-1).length > 0);
  assert.notEqual(getSpinnerFrame(1), first);
});

test('getBootPhaseLabel transitions cleanly across boot progress milestones', () => {
  assert.equal(getBootPhaseLabel(0), 'CONNECTING');
  assert.equal(getBootPhaseLabel(0.32), 'AUTHENTICATING');
  assert.equal(getBootPhaseLabel(0.75), 'LOADING ARSENAL');
  assert.equal(getBootPhaseLabel(0.98), 'ACCESS GRANTED');
  assert.equal(getBootPhaseLabel(0.4, true), 'ACCESS GRANTED');
});
