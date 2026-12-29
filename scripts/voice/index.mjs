// Cập nhật public/voice/index.json và xoá bản thu thừa: node scripts/voice/index.mjs <lines.json>
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const dir = new URL('../../public/voice/', import.meta.url);
const wanted = new Set(JSON.parse(readFileSync(process.argv[2], 'utf8')).map((l) => l.id));
const ids = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith('.mp3'))) {
  const id = file.slice(0, -4);
  if (wanted.has(id)) ids.push(id);
  else rmSync(new URL(file, dir));
}
writeFileSync(new URL('index.json', dir), JSON.stringify(ids.sort()));
console.log(`${ids.length}/${wanted.size} câu đã thu`);
