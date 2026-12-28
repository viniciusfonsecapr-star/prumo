// Texto de um .docx, só com o que já vem no Node. node ler-word.cjs arquivo.docx
const fs = require('fs'), zlib = require('zlib'), MAX = 50e6;
const sair = (m) => { console.error(m); process.exit(2); };
let b; try { b = fs.readFileSync(process.argv[2]); } catch { sair('ARQUIVO NÃO ENCONTRADO'); }
try {
  let f = b.length - 22; while (f >= 0 && b.readUInt32LE(f) !== 0x06054b50) f--;
  if (f < 0) sair('NÃO É UM WORD .docx');
  let p = b.readUInt32LE(f + 16), x = '';
  for (let n = b.readUInt16LE(f + 10); n > 0 && b.readUInt32LE(p) === 0x02014b50; n--) {
    const t = b.readUInt16LE(p + 28), nome = b.toString('utf8', p + 46, p + 46 + t), pos = b.readUInt32LE(p + 42);
    if (/^word\/(document|footnotes|comments)\.xml$/.test(nome)) {
      const i = pos + 30 + b.readUInt16LE(pos + 26) + b.readUInt16LE(pos + 28), d = b.subarray(i, i + b.readUInt32LE(p + 20));
      x += (b.readUInt16LE(p + 10) ? zlib.inflateRawSync(d, { maxOutputLength: MAX }) : d).toString('utf8') + '\n';
    }
    p += 46 + t + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  if (!x) sair('NÃO É UM WORD .docx');
  const E = { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' };
  x = x.replace(/<w:tab\/>/g, '\t').replace(/<w:br\b[^>]*\/>/g, '\n').replace(/<\/w:p>\s*<\/w:tc>/g, ' | ').replace(/<\/w:p>/g, '\n').replace(/<[^>]*>/g, '')
    .replace(/&(?:(lt|gt|quot|apos|amp)|#x([0-9a-f]+)|#(\d+));/gi, (_, n, h, c) => n ? E[n.toLowerCase()] : String.fromCodePoint(h ? parseInt(h, 16) : +c));
  console.log(x.split('\n').map(l => l.trim()).filter(Boolean).join('\n') || 'WORD SEM TEXTO (pode ser só imagem)');
} catch (e) { sair('NÃO CONSEGUI ABRIR: ' + e.message); }
