/*
 * Interpreta quantidades ditas ou escritas em português.
 * Exemplos: "12", "doze", "cento e vinte", "2,5", "dois vírgula cinco",
 * "3 caixas de 12", "três vezes doze", "3×12+5", "12 mais 6", "duas dúzias", "meia dúzia".
 * parseQty(texto) devolve um número, ou null se não houver quantidade.
 */
(function (root) {
  const WORDS = {
    zero: 0, um: 1, uma: 1, hum: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5,
    seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13,
    catorze: 14, quatorze: 14, quinze: 15, dezasseis: 16, dezesseis: 16,
    dezassete: 17, dezessete: 17, dezoito: 18, dezanove: 19, dezenove: 19,
    vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, cincoenta: 50,
    sessenta: 60, setenta: 70, oitenta: 80, noventa: 90,
    cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300,
    quatrocentos: 400, quatrocentas: 400, quinhentos: 500, quinhentas: 500,
    seiscentos: 600, seiscentas: 600, setecentos: 700, setecentas: 700,
    oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900,
    meio: 0.5, meia: 0.5
  };
  // "3 caixas de 12" = 3 × 12
  const PACKS = new Set(['caixa', 'caixas', 'pack', 'packs', 'embalagem', 'embalagens',
    'grade', 'grades', 'fardo', 'fardos', 'pacote', 'pacotes', 'saco', 'sacos', 'conjunto', 'conjuntos']);
  const TIMES = new Set(['x', 'vezes', 'multiplicar', 'multiplicado']);
  const PLUS = new Set(['+', 'mais']);
  const DEC = new Set(['virgula', 'ponto']);

  function normalize(s) {
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[×*]/g, ' x ')
      .replace(/\+/g, ' + ')
      .replace(/(\d)([a-z])/g, '$1 $2')
      .replace(/([a-z])(\d)/g, '$1 $2')
      .replace(/[^a-z0-9,.+ ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function digits(tok) {
    tok = tok.replace(/[.,]+$/, '');
    if (!/^\d+([.,]\d+)*$/.test(tok)) return null;
    if (/^\d{1,3}(\.\d{3})+$/.test(tok)) return Number(tok.replace(/\./g, '')); // 1.234 = mil duzentos...
    const t = tok.replace(',', '.');
    if ((t.match(/\./g) || []).length > 1) return null;
    return Number(t);
  }

  // Valor de uma sequência de números (palavras ou algarismos), ex.: dois mil trezentos e cinco
  function group(toks) {
    let total = 0, cur = 0, any = false;
    for (const t of toks) {
      if (t.k === 'mil') { total += (cur || 1) * 1000; cur = 0; any = true; }
      else if (t.k === 'duzia') { cur = (cur || 1) * 12; any = true; }
      else { cur += t.v; any = true; }
    }
    return any ? total + cur : null;
  }

  function number(toks) {
    const i = toks.findIndex(t => t.k === 'dec');
    if (i < 0) return group(toks);
    const a = group(toks.slice(0, i));
    const rest = toks.slice(i + 1);
    if (a == null || !rest.length) return a;
    // "vírgula zero cinco" = ,05  |  "vírgula vinte e cinco" = ,25
    const frac = rest.every(t => t.k === 'n' && t.v < 10 && Number.isInteger(t.v))
      ? rest.map(t => t.v).join('')
      : String(group(rest));
    if (!/^\d+$/.test(frac)) return a;
    return a + Number('0.' + frac);
  }

  function parseQty(input) {
    const words = normalize(input).split(' ').filter(Boolean);
    const toks = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const d = digits(w);
      if (d != null) toks.push({ k: 'n', v: d });
      else if (w in WORDS) toks.push({ k: 'n', v: WORDS[w] });
      else if (w === 'mil') toks.push({ k: 'mil' });
      else if (w === 'duzia' || w === 'duzias') toks.push({ k: 'duzia' });
      else if (TIMES.has(w)) toks.push({ k: 'x' });
      else if (w === 'por' && toks.length && toks[toks.length - 1].k !== 'x') toks.push({ k: 'x' });
      else if (PLUS.has(w)) toks.push({ k: '+' });
      else if (DEC.has(w)) toks.push({ k: 'dec' });
      else if (PACKS.has(w) && words[i + 1] === 'de') { toks.push({ k: 'x' }); i++; }
      // outras palavras ("unidades", "e", "são"...) são ignoradas
    }
    if (!toks.some(t => t.k === 'n' || t.k === 'mil' || t.k === 'duzia')) return null;

    let sum = 0;
    for (const term of split(toks, '+')) {
      let prod = 1;
      for (const f of split(term, 'x')) {
        const v = number(f);
        if (v == null) return null;
        prod *= v;
      }
      sum += prod;
    }
    if (!isFinite(sum) || sum < 0) return null;
    return Math.round(sum * 1000) / 1000;
  }

  function split(toks, k) {
    const out = [[]];
    for (const t of toks) t.k === k ? out.push([]) : out[out.length - 1].push(t);
    return out;
  }

  // Comandos de voz durante a quantidade
  function voiceCommand(input) {
    const s = ' ' + normalize(input) + ' ';
    if (/ (cancelar|cancela|cancelo|esquece|anular|anula) /.test(s)) return 'cancel';
    return null;
  }

  const api = { parseQty, voiceCommand, normalize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else Object.assign(root, api);
})(this);
