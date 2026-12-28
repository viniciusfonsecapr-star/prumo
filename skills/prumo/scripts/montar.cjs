// Monta o prompt com o mesmo motor do site Prumo. Sem rede e sem instalar nada.
// node montar.cjs entrada.json   ou   node montar.cjs - < entrada.json
const fs = require('fs'), path = require('path');
const MOTOR = process.env.PRUMO_MOTOR || path.join(__dirname, 'motor.js');
const sair = (cod, msg) => { console.error(msg); process.exit(cod); };
if (!fs.existsSync(MOTOR)) sair(2, `MOTOR AUSENTE: ${MOTOR}. Copie de novo a pasta inteira da skill.`);
const P = require(path.resolve(MOTOR));
// no site o contexto vai até 4.000 letras; aqui cabe o resumo de uma conversa inteira
Object.assign(P.TEXTS, { pedido: 4000, contexto: 30000, publico: 300, cores: 300, evitar: 300 });

let e; try { e = JSON.parse(fs.readFileSync(process.argv[2] === '-' ? 0 : process.argv[2], 'utf8').replace(/^\uFEFF/, '')); } catch (x) { sair(2, 'ENTRADA INVÁLIDA: ' + x.message); }
const { ingles, idiomaOrigem = 'pt', ...resto } = e, campos = { platform: 'claude', ...resto };
const CONHECIDOS = [...Object.keys(P.OPTIONS), ...Object.keys(P.TEXTS), ...P.FLAGS, 'variant'];
for (const k in campos) {
  if (!CONHECIDOS.includes(k)) sair(2, `CAMPO DESCONHECIDO: ${k}. Use: ${CONHECIDOS.join(', ')}, ingles, idiomaOrigem`);
  if (P.OPTIONS[k] && !P.OPTIONS[k].includes(campos[k])) sair(2, `VALOR INVÁLIDO em ${k}: ${campos[k]}. Use: ${P.OPTIONS[k].map(x => x || '""').join(', ')}`);
  if (P.TEXTS[k] && typeof campos[k] !== 'string') sair(2, `${k} precisa ser texto`);
}
for (const [onde, o] of [['', campos], ['ingles.', ingles || {}]]) for (const k in P.TEXTS) if ((o[k] || '').length > P.TEXTS[k]) sair(2, `GRANDE DEMAIS: ${onde}${k} tem ${o[k].length} letras; o limite é ${P.TEXTS[k]}. Resuma mais.`);
if (!(campos.pedido || '').trim()) sair(2, 'FALTA O PEDIDO');

// segredo não entra em prompt: para antes de imprimir, e sem repetir o valor
const SEGREDOS = [['chave privada', /-----BEGIN [A-Z ]*PRIVATE KEY/], ['chave de API', /\b(sk|pk|rk|whsec)[-_][A-Za-z0-9_-]{16,}|\bsb_secret_\w{10,}|\$aact_\w{10,}|\b(APP_USR|TEST)-[\w-]{20,}|\bAIza[\w-]{30,}|\bAKIA[A-Z0-9]{16}\b|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bxox[abpr]-[\w-]{10,}/], ['token', /\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{5,}/], ['senha', /\b(senha|password|passwd|pwd|secret|token|api[_ -]?key)\b["']?\s*(?:[:=]|é)\s*["']?(?!\[)(?=[^\s"']*\d)[^\s"',]{6,}/i], ['senha em endereço', /\b\w+:\/\/[^\s:/@]+:(?!\[)[^\s@/]{3,}@/]];
const tudo = Object.entries({ ...campos, ...Object.fromEntries(Object.entries(ingles || {}).map(([k, v]) => ['ingles.' + k, v])) });
const achou = tudo.flatMap(([k, v]) => typeof v === 'string' ? SEGREDOS.filter(([, re]) => re.test(v)).map(([n]) => `${n} em ${k}`) : []);
if (achou.length) sair(3, 'SEGREDO NO TEXTO: ' + achou.join('; ') + '. Troque o valor por uma lacuna, como [senha], e rode de novo.');

const v = P.normalize(campos);
if (P.emIngles(v)) {
  const falta = Object.keys(P.TEXTS).filter(k => v[k].trim() && !((ingles || {})[k] || '').trim() && (P.kindOf(v.platform) === 'image' ? ['pedido', 'cores', 'evitar'] : ['pedido', 'contexto', 'publico']).includes(k));
  if (falta.length) sair(4, `ESTE PROMPT VAI EM INGLÊS. Acrescente "ingles" com a tradução de: ${falta.join(', ')}. Para manter em português, use "${P.kindOf(v.platform) === 'image' ? 'linguaImg' : 'lingua'}": "pt".`);
}
const pr = { idioma: idiomaOrigem, corrigido: { pedido: v.pedido }, ingles: ingles || null };
const r = P.build(v, pr), nota = P.score(v);
console.log(`IA: ${P.nameOf(v.platform)} | ${r.ingles ? 'em inglês' : 'em português'} | nota ${nota.total}/100 | ${r.text.length} letras`);
const falta = nota.items.filter(i => !i.ok).map(i => i.dica);
if (falta.length) console.log('Falta: ' + falta.join(' | '));
if (r.notes.length) console.log('Avisos: ' + r.notes.join(' '));
// a cerca precisa ser maior que qualquer sequência de crases do prompt
const cerca = '`'.repeat(Math.max(3, ...(r.text.match(/`+/g) || []).map(x => x.length + 1)));
console.log(`\n${cerca}text\n${r.text}\n${cerca}`);
