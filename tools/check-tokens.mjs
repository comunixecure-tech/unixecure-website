#!/usr/bin/env node
// 官網 token 檢查：前台 CSS／HTML／JS 只能用 UI Kit＋site-tokens 允許的值
// 用法：node tools/check-tokens.mjs        （有違規就列出並以代碼 1 結束）
// 允許值請看 ds/site-tokens.css 開頭的說明。真的需要例外時，在同一行加註解 /* token-ok */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['image-slot.js', 'catalog-data.js']); // 第三方元件、內容資料
const files = [
  ...readdirSync(join(ROOT, 'bright')).filter(f => f.endsWith('.css')).map(f => 'bright/' + f),
  ...readdirSync(ROOT).filter(f => /\.(html|js)$/.test(f) && !SKIP.has(f)),
];

const FS = [12, 14, 16, 20, 24, 30, 36, 50];          // ≥80 視為裝飾大圖示
const RADIUS = [0, 2, 4, 8, 999];
const LH = [12, 18, 24, 28, 32, 36, 40, 48, 70];
const SPACE = [0, 1, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96]; // >96 視為版面定位
// kit 色票（淺色模式的值）：插圖用固定色時只能挑這些
const KIT_HEX = new Set(['#ffffff', '#000000', ...[...readFileSync(join(ROOT, 'ds/tokens.css'), 'utf8').split(':root[data-theme="dark"]')[0]
  .matchAll(/--(?:primary|secondary|gray|success|info|warning|danger|critical|chart)-\d+:\s*(#[0-9a-fA-F]{6})/g)].map(m => m[1].toLowerCase())]);
const normHex = h => (h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h).toLowerCase();
const pxs = v => [...v.matchAll(/(-?\d+(?:\.\d+)?)px/g)].map(m => Math.abs(parseFloat(m[1])));

const RULES = [
  ['font-size', /(?<![-\w])font-size\s*:\s*([^;}"\n\\]+)/g, v => pxs(v).every(n => FS.includes(n) || n >= 80), '字級只能用 ' + FS.join('／')],
  ['font-weight', /(?<![-\w])font-weight\s*:\s*([^;}"\n\\]+)/g, v => /^(400|600|inherit|normal)\b/.test(v.trim()) || v.includes('var('), '字重只能用 400／600'],
  ['border-radius', /(?<![-\w])border(?:-(?:top|bottom)-(?:left|right))?-radius\s*:\s*([^;}"\n\\]+)/g, v => /%.*\//.test(v) || pxs(v).every(n => RADIUS.includes(n)), '圓角只能用 2／4／8／999px'],
  ['box-shadow', /(?<![-\w])box-shadow\s*:\s*([^;}"\n\\]+)/g, v => {
      const s = v.trim();
      if (/^(none|inherit|0)$/.test(s) || /^var\(--(shadow|site-shadow)/.test(s) || s.includes('inset')) return true;
      return s.split(/,(?![^()]*\))/).every(p => /^\s*0(px)? 0(px)? 0(px)? /.test(p)); // 外圈、脈動
    }, '陰影只能用 var(--shadow-normal)、var(--shadow-nav)、var(--site-shadow-hover)'],
  ['spacing', /(?<![-\w])(?:padding|margin|(?:row-|column-)?gap)(?:-[a-z-]+)?\s*:\s*([^;}"\n\\]+)/g, v => pxs(v).every(n => SPACE.includes(n) || n > 96), '間距只能用 ' + SPACE.join('／')],
  ['font-family', /(?<![-\w])font-family\s*:\s*([^;}"\n\\]+)/g, v => /var\(--font-family\)|inherit|monospace|serif/.test(v), '字體一律 var(--font-family)'],
  ['color', /(?<![-\w])([a-z-]+\s*:\s*[^;"{}\n]*?#[0-9a-fA-F]{3,8}\b)/g, v => (v.match(/#[0-9a-fA-F]{3,8}\b/g) || []).every(h => KIT_HEX.has(normHex(h))), '顏色用 kit 變數、--site-*，或 kit 色票裡的色碼'],
  ['rgba', /(rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+[^)]*\))/g, v => /^rgba?\(\s*(255\s*,\s*255\s*,\s*255|0\s*,\s*0\s*,\s*0)\b/.test(v), '半透明色只留白、黑；其他用 color-mix(in srgb, kit 色碼 N%, transparent)'],
  ['line-height', /(?<![-\w])line-height\s*:\s*([^;}"\n\\]+)/g, v => /^(1|1\.3|1\.5|1\.75|normal|inherit|var\(.*)$/.test(v.trim().replace(/\s*!important/, '')) || (/px/.test(v) && pxs(v).every(n => LH.includes(n))), '行高用 1／1.3／1.5／1.75 或 kit 行高 ' + LH.join('／') + 'px'],
  ['letter-spacing', /(?<![-\w])letter-spacing\s*:\s*([^;}"\n\\]+)/g, v => /^(0|normal|inherit)$/.test(v.trim()), '字距一律 0'],
  ['transition', /(?<![-\w])transition(?:-duration|-delay)?\s*:\s*([^;}"\n\\]+)/g, v => !/(?<![\w.-])(?!0m?s\b)\d*\.?\d+m?s\b/.test(v), '動畫時間用 var(--site-dur-fast／--site-dur／--site-dur-slow／--site-dur-reveal)'],
  ['z-index', /(?<![-\w])z-index\s*:\s*([^;}"\n\\]+)/g, v => /^(-1|0|1|2|3|auto|var\(--site-z-[\w-]+\))$/.test(v.trim()), '圖層元件內用 -1～3，整頁用 var(--site-z-*)'],
  ['odd-size', /(?<![-\w])((?:min-|max-)?(?:width|height)|top|left|right|bottom|inset|transform)\s*:\s*[^;}"\n\\]*?(?<![\d.])(\d*[13579](?:\.\d+)?)px/g, (v, m) => m[2] === '1', '尺寸、位移一律偶數（1px 細線除外）'],
  ['old-token', /var\((--(?:b|ux)-[\w-]+)/g, () => false, '舊變數 --b-*／--ux-* 已停用，改用 kit 或 --site-*'],
];

let bad = 0;
for (const f of files) {
  const lines = readFileSync(join(ROOT, f), 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (line.includes('token-ok')) return;
    for (const [name, re, ok, msg] of RULES) {
      for (const m of line.matchAll(re)) {
        if (!ok(m[1], m)) { bad++; console.log(`${f}:${i + 1}  ${name}: ${m[1].trim().slice(0, 60)}  → ${msg}`); }
      }
    }
  });
}
console.log(bad ? `\n共 ${bad} 處不符合 token 規則` : '全部符合 token 規則');
process.exit(bad ? 1 : 0);
