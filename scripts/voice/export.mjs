// Ghi danh sách câu cần thu ra JSON: node scripts/voice/export.mjs <file>
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { voiceLines } = await vite.ssrLoadModule('/scripts/voice/lines.ts');
const lines = voiceLines();
writeFileSync(process.argv[2], JSON.stringify(lines));
console.log(`${lines.length} câu, ${lines.reduce((n, l) => n + l.text.length, 0)} ký tự`);
await vite.close();
