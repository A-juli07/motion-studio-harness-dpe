// Chromium headless usado pelo render e pela captura de telas.
// Funciona em qualquer máquina com `npx playwright install chromium-headless-shell`.
// Ajustes por máquina (ver docs/armadilhas-da-maquina.md):
//   MOTOR_CHROMIUM=/caminho/do/chrome   usa esse executável
//   MOTOR_LIBS=/caminho/lib             põe no LD_LIBRARY_PATH (Linux sem sudo com libs do brew)
// Na máquina do Valdeir (Arch/WSL) as libs ficam em /home/linuxbrew/.linuxbrew/lib e são achadas sozinhas.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

export function exeChromium() {
  if (process.env.MOTOR_CHROMIUM) return process.env.MOTOR_CHROMIUM;
  // só no Linux procuramos o headless-shell à mão; nos outros sistemas o Playwright acha o seu
  if (process.platform !== 'linux') return undefined;
  const base = path.join(os.homedir(), '.cache/ms-playwright');
  if (!fs.existsSync(base)) return undefined;
  for (const d of fs.readdirSync(base).filter(d => d.startsWith('chromium_headless_shell-')).sort().reverse()) {
    for (const sub of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux64/chrome']) {
      const p = path.join(base, d, sub); if (fs.existsSync(p)) return p;
    }
  }
  return undefined;
}

const BREW = '/home/linuxbrew/.linuxbrew/lib';
export const LIBS = process.env.MOTOR_LIBS || (process.platform === 'linux' && fs.existsSync(BREW) ? BREW : '');

export function abrirNavegador(args = []) {
  const env = { ...process.env };
  if (LIBS) env.LD_LIBRARY_PATH = [LIBS, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':');
  return chromium.launch({ executablePath: exeChromium(), env, args });
}
