import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
for (const arq of process.argv.slice(2)) { const s = fs.readFileSync(arq, 'utf8'); const i = s.lastIndexOf('<script>'), j = s.lastIndexOf('</script>');
  const pre = s.slice(0, i).split('\n').length - 1; const tmp = arq.replace(/[\\/:]/g, '_') + '.check.js';
  const p = process.env.TMPD + '/' + tmp; fs.writeFileSync(p, '\n'.repeat(pre) + s.slice(i + 8, j));
  try { execFileSync('node', ['--check', p], { stdio: 'pipe' }); console.log('sintaxe ok', arq); } catch (e) { console.log(arq, '\n', String(e.stderr).split('\n').slice(0, 6).join('\n')); } }
