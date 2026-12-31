// Kopiuje pliki strony do desktop/app/ (tylko to, co potrzebne w programie).
// Ustawienia w package.json, pole "cappy": budowanie = polecenia budujące stronę (w katalogu głównym),
// web = folder ze stroną (domyślnie katalog główny), pomin = dodatkowe pominięte ścieżki.
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname, root = path.dirname(here), out = path.join(here, 'app');
const { cappy = {} } = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
fs.rmSync(out, { recursive: true, force: true });
for (const polecenie of cappy.budowanie || []) execSync(polecenie, { cwd: root, stdio: 'inherit' });
if (cappy.web) fs.cpSync(path.join(root, cappy.web), out, { recursive: true });
else {
  const skip = ['desktop/', '.github/', 'tools/', 'tests/', 'test/', 'docs/', 'scripts/', 'dist/', ...(cappy.pomin || [])];
  const files = execFileSync('git', ['-c', 'core.quotepath=off', 'ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0');
  for (const f of files) {
    if (!f || skip.some(s => f.startsWith(s)) || /^[^/]*\.md$|(^|\/)\.|^package(-lock)?\.json$/i.test(f)) continue;
    fs.cpSync(path.join(root, f), path.join(out, f));
  }
}
const start = path.join(out, cappy.start || 'index.html');
if (!fs.existsSync(start)) throw new Error(`Brak strony startowej: ${start}`);
if (fs.existsSync(path.join(root, 'LICENSE'))) fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE.txt'));
console.log(`desktop/app: ${fs.readdirSync(out, { recursive: true }).length} plików`);
