import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_TERMINAL_THEME,
  executeTerminalCommand,
  formatPrompt,
  getAutocompleteSuggestion,
  getInlineGhostSuffix,
  parseCmdColorCode,
  VIRTUAL_HOME,
} from './terminalShell';

test('whoami and cat return Siddhant Dadel resume details', () => {
  const who = executeTerminalCommand('whoami', VIRTUAL_HOME, []);
  assert.ok(who.lines.some((l) => l.text.includes('siddhant_dadel')));

  const edu = executeTerminalCommand('cat education.txt', VIRTUAL_HOME, []);
  assert.ok(edu.lines.some((l) => l.text.includes('Electronics and Telecommunication')));
});

test('cd navigates into projects and ls lists files inside', () => {
  const cdRes = executeTerminalCommand('cd projects', VIRTUAL_HOME, []);
  assert.equal(cdRes.nextCwd, `${VIRTUAL_HOME}/projects`);

  const lsRes = executeTerminalCommand('ls', cdRes.nextCwd, []);
  assert.ok(lsRes.lines[0].text.includes('technokraft.md'));

  const backRes = executeTerminalCommand('cd ..', cdRes.nextCwd, []);
  assert.equal(backRes.nextCwd, VIRTUAL_HOME);
});

test('resume and sudo emit expected actions and error states', () => {
  const resumeRes = executeTerminalCommand('resume', VIRTUAL_HOME, []);
  assert.equal(resumeRes.action, 'open-resume');
  assert.equal(resumeRes.toast?.kind, 'success');

  const sudoRes = executeTerminalCommand('sudo rm -rf /', VIRTUAL_HOME, []);
  assert.equal(sudoRes.toast?.kind, 'error');
  assert.ok(sudoRes.lines.some((l) => l.kind === 'error' && l.text.includes('PERMISSION DENIED')));
});

test('unknown command returns bash error and autocomplete matches commands/files', () => {
  const bad = executeTerminalCommand('foobar', VIRTUAL_HOME, []);
  assert.equal(bad.lines[0].kind, 'error');
  assert.ok(bad.lines[0].text.includes('command not found'));

  assert.equal(getAutocompleteSuggestion('who', VIRTUAL_HOME), 'whoami');
  assert.equal(getAutocompleteSuggestion('cat exp', VIRTUAL_HOME), 'cat experience.txt');
  assert.equal(getInlineGhostSuffix('who', VIRTUAL_HOME), 'ami');
  assert.equal(getInlineGhostSuffix('cat exp', VIRTUAL_HOME), 'erience.txt');
});

test('powershell and cmd modes, aliases, neofetch, and exit behave accurately', () => {
  assert.equal(formatPrompt(VIRTUAL_HOME, 'pwsh'), 'PS C:\\Users\\Siddhant>');
  assert.equal(formatPrompt(`${VIRTUAL_HOME}/projects`, 'pwsh'), 'PS C:\\Users\\Siddhant\\projects>');
  assert.equal(formatPrompt(VIRTUAL_HOME, 'cmd'), 'C:\\Users\\Siddhant>');

  const sw = executeTerminalCommand('pwsh', VIRTUAL_HOME, [], 'bash');
  assert.equal(sw.action, 'switch-pwsh');

  const swCmd = executeTerminalCommand('cmd', VIRTUAL_HOME, [], 'bash');
  assert.equal(swCmd.action, 'switch-cmd');

  const dirRes = executeTerminalCommand('dir', VIRTUAL_HOME, [], 'cmd');
  assert.ok(dirRes.lines.some((l) => l.text.includes('resume.pdf')));

  const clsRes = executeTerminalCommand('cls', VIRTUAL_HOME, [], 'cmd');
  assert.equal(clsRes.clear, true);

  const nf = executeTerminalCommand('neofetch', VIRTUAL_HOME, [], 'bash');
  assert.ok(nf.lines.some((l) => l.text.includes('6.9.0-sec')));

  const ex = executeTerminalCommand('exit', VIRTUAL_HOME, [], 'bash');
  assert.equal(ex.action, 'close');
});

test('CMD color codes parse 0-9, A-F, pairs, reset, and invalid inputs', () => {
  assert.equal(parseCmdColorCode('').theme?.code, DEFAULT_TERMINAL_THEME.code);
  assert.equal(parseCmdColorCode('0').theme?.code, DEFAULT_TERMINAL_THEME.code);
  assert.equal(parseCmdColorCode('2').theme?.name, 'Green');
  assert.equal(parseCmdColorCode('0a').theme?.code, '0A');
  assert.equal(parseCmdColorCode('1F').theme?.name, 'Bright White on Blue');
  assert.ok(parseCmdColorCode('/?').showHelp);
  assert.ok(parseCmdColorCode('ZZ').error);
  assert.ok(parseCmdColorCode('22').error);

  const colRes = executeTerminalCommand('color 2', VIRTUAL_HOME, [], 'cmd');
  assert.equal(colRes.theme?.code, '02');
});

test('package install, remove, packages list, and network simulations stream cleanly', () => {
  const inst = executeTerminalCommand('apt install nmap', VIRTUAL_HOME, [], 'bash');
  assert.equal(inst.installPackage, 'nmap');
  assert.ok(inst.streamSteps && inst.streamSteps.length >= 6);
  assert.ok(inst.streamSteps.some((s) => s.replaceKey));

  const sudoInst = executeTerminalCommand('sudo apt install wireshark', VIRTUAL_HOME, [], 'bash');
  assert.equal(sudoInst.installPackage, 'wireshark');

  const already = executeTerminalCommand('apt install nmap', VIRTUAL_HOME, [], 'bash', {
    installedPackages: ['nmap'],
  });
  assert.ok(already.lines.some((l) => l.text.includes('already the newest version')));

  const list = executeTerminalCommand('packages', VIRTUAL_HOME, [], 'bash', {
    installedPackages: ['nmap'],
  });
  assert.ok(list.lines.some((l) => l.text.includes('nmap')));

  const rem = executeTerminalCommand('remove nmap', VIRTUAL_HOME, [], 'bash', {
    installedPackages: ['nmap'],
  });
  assert.equal(rem.removePackage, 'nmap');

  const ping = executeTerminalCommand('ping', VIRTUAL_HOME, [], 'cmd');
  assert.ok(ping.streamSteps && ping.streamSteps.length >= 5);
  assert.ok(!ping.streamSteps.some((s) => s.text.includes('.69.')));

  const scan = executeTerminalCommand('nmap', VIRTUAL_HOME, [], 'bash');
  assert.ok(scan.streamSteps && scan.streamSteps.some((s) => s.text.includes('443/tcp')));
});

test('mkdir, touch, and title mutate session context cleanly', () => {
  const mk = executeTerminalCommand('mkdir labs', VIRTUAL_HOME, [], 'bash');
  assert.equal(mk.addDir, `${VIRTUAL_HOME}/labs`);

  const tc = executeTerminalCommand('touch notes.txt', VIRTUAL_HOME, [], 'bash');
  assert.equal(tc.addFile?.path, `${VIRTUAL_HOME}/notes.txt`);

  const title = executeTerminalCommand('title Cyber Lab', VIRTUAL_HOME, [], 'cmd');
  assert.equal(title.windowTitle, 'Cyber Lab');
});

test('cat .txt files, ./ paths, grep, head, tail, wc, find, tree, tags, and training work', () => {
  const skillsTxt = executeTerminalCommand('cat ./skills.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(skillsTxt.lines.some((l) => l.text.includes('AWS')));

  const expTxt = executeTerminalCommand('cat experience.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(expTxt.lines.some((l) => l.text.includes('TechnoKraft Services LLP')));

  const profileTxt = executeTerminalCommand('cat ./profile.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(profileTxt.lines.some((l) => l.text.includes('5,000+')));

  const skillsJson = executeTerminalCommand('skills --json', VIRTUAL_HOME, [], 'bash');
  assert.ok(skillsJson.lines.some((l) => l.text.includes('"security_infra"')));

  const grepRes = executeTerminalCommand('grep aws skills.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(grepRes.lines.some((l) => l.text.includes('skills.txt:')));

  const grepAll = executeTerminalCommand('grep python', VIRTUAL_HOME, [], 'bash');
  assert.ok(grepAll.lines.length >= 3);

  const headRes = executeTerminalCommand('head -n 2 skills.txt', VIRTUAL_HOME, [], 'bash');
  assert.equal(headRes.lines.length, 2);

  const tailRes = executeTerminalCommand('tail -n 2 training.txt', VIRTUAL_HOME, [], 'bash');
  assert.equal(tailRes.lines.length, 2);

  const wcRes = executeTerminalCommand('wc -l experience.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(wcRes.lines[0].text.includes('experience.txt'));

  const findRes = executeTerminalCommand('find *.txt', VIRTUAL_HOME, [], 'bash');
  assert.ok(findRes.lines.some((l) => l.text.includes('./skills.txt')));

  const treeRes = executeTerminalCommand('tree', VIRTUAL_HOME, [], 'bash');
  assert.ok(treeRes.lines.some((l) => l.text.includes('projects/')));

  const tagsRes = executeTerminalCommand('tags', VIRTUAL_HOME, [], 'bash');
  assert.ok(tagsRes.lines.some((l) => l.text.includes('#cybersecurity')));

  assert.equal(getAutocompleteSuggestion('cat ./sk', VIRTUAL_HOME), 'cat ./skills.txt');
  assert.equal(getAutocompleteSuggestion('head -n 3 ex', VIRTUAL_HOME), 'head -n 3 experience.txt');
});
