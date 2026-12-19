import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scratch = process.env.RUNNER_TEMP ?? path.resolve(root, '..', '.work');
await mkdir(scratch, { recursive: true });
const temporary = await mkdtemp(path.join(scratch, 'voice-agent-packed-'));
const packages = [
  '@reaatech/voice-agent-core',
  '@reaatech/voice-agent-stt',
  '@reaatech/voice-agent-tts',
  '@reaatech/voice-agent-mcp-client',
  '@reaatech/voice-agent-telephony',
  '@reaatech/voice-agent-webrtc',
  '@reaatech/voice-agent-simulator',
  '@reaatech/create-voice-agent',
];
const run = (command, args, options = {}) =>
  execFileSync(command, args, { encoding: 'utf8', ...options });

try {
  for (const name of packages) {
    run('pnpm', ['--filter', name, 'pack', '--pack-destination', temporary], {
      cwd: root,
      stdio: 'inherit',
    });
  }
  const archives = (await readdir(temporary))
    .filter((file) => file.endsWith('.tgz'))
    .map((file) => path.join(temporary, file));
  assert.equal(archives.length, packages.length);

  const consumer = path.join(temporary, 'consumer');
  await mkdir(consumer);
  await writeFile(
    path.join(consumer, 'package.json'),
    JSON.stringify({ private: true, type: 'module' }),
  );
  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', ...archives], {
    cwd: consumer,
    stdio: 'inherit',
  });

  await writeFile(
    path.join(consumer, 'esm.mjs'),
    `import assert from 'node:assert/strict';
const names = ${JSON.stringify(packages.slice(0, 7))};
const modules = await Promise.all(names.map((name) => import(name)));
assert.equal(modules.length, 7);
for (const module of modules) assert.equal(Object.keys(module).length > 0, true);
assert.equal(typeof modules[0].FileSystemStorage, 'function');
assert.equal(typeof modules[3].MCPClient, 'function');
console.log('esm ok');
`,
  );
  run('node', ['esm.mjs'], { cwd: consumer, stdio: 'inherit' });

  await writeFile(
    path.join(consumer, 'cjs.cjs'),
    `const assert = require('node:assert/strict');
const names = ${JSON.stringify(packages.slice(0, 7))};
const modules = names.map((name) => require(name));
assert.equal(modules.length, 7);
for (const module of modules) assert.equal(Object.keys(module).length > 0, true);
assert.equal(typeof modules[0].FileSystemStorage, 'function');
console.log('cjs ok');
`,
  );
  run('node', ['cjs.cjs'], { cwd: consumer, stdio: 'inherit' });

  const cliHelp = run(path.join(consumer, 'node_modules/.bin/create-voice-agent'), ['--help']);
  assert.match(cliHelp, /Usage:/i);
  console.log('CLI ok');

  const typesFile = path.join(consumer, 'types.ts');
  await writeFile(
    typesFile,
    `import { FileSystemStorage, type CallRecording } from '@reaatech/voice-agent-core';
import { createSTTProvider } from '@reaatech/voice-agent-stt';
import { createTTSProvider } from '@reaatech/voice-agent-tts';
import { MCPClient } from '@reaatech/voice-agent-mcp-client';
import { TwilioMediaStreamHandler } from '@reaatech/voice-agent-telephony';
import { WebRTCTransport } from '@reaatech/voice-agent-webrtc';
import { Simulator } from '@reaatech/voice-agent-simulator';
const recording = {} as CallRecording;
void recording;
void FileSystemStorage;
void createSTTProvider;
void createTTSProvider;
void MCPClient;
void TwilioMediaStreamHandler;
void WebRTCTransport;
void Simulator;
`,
  );
  run(
    'pnpm',
    [
      'exec',
      'tsc',
      '--ignoreConfig',
      '--noEmit',
      '--strict',
      '--skipLibCheck',
      '--module',
      'nodenext',
      '--moduleResolution',
      'nodenext',
      '--target',
      'es2022',
      typesFile,
    ],
    { cwd: root, stdio: 'inherit' },
  );
  console.log('types ok');
  console.log('Packed packages verified.');
} finally {
  await rm(temporary, { recursive: true, force: true });
}
