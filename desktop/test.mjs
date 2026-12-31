// Uruchamia gotową, spakowaną aplikację z folderu release/ i sprawdza, czy strona działa.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname, rel = path.join(here, 'release');
const { name, productName } = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
const exe = {
  win32: path.join(rel, 'win-unpacked', `${productName}.exe`),
  darwin: path.join(rel, process.arch === 'arm64' ? 'mac-arm64' : 'mac', `${productName}.app`, 'Contents', 'MacOS', productName),
  linux: path.join(rel, 'linux-unpacked', name),
}[process.platform];
let cmd = exe, args = ['--test-dymny'];
if (process.platform === 'linux') { args.push('--no-sandbox'); if (!process.env.DISPLAY) { args = ['-a', cmd, ...args]; cmd = 'xvfb-run'; } }
if (process.platform === 'darwin') spawnSync('codesign', ['--verify', '--deep', '--strict', path.join(exe, '../../..')], { stdio: 'inherit' }).status && process.exit(1);
const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 120000 });
console.log(r.stdout || '', r.error || '');
if (r.status !== 0) { console.log(r.stderr); process.exit(1); }
