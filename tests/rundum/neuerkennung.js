// Neuerkennung älterer Stücke, wenn etwas dazwischenkommt (Funde des Prüfers vom 28.12.): Speicher voll, App mittendrin geschlossen, Absturz der genauen Tonerkennung.
// In keinem Fall dürfen Noten verloren gehen. Der Normalfall steht in neuwahl.js.
// node tests/rundum/neuerkennung.js      (startet Server und Browser selbst, rund 1 Minute)
const H = require('./hilf.js');
function wav(sek, ab) {
  const sr = 22050, n = sr * sek, b = Buffer.alloc(44 + n * 2), T = [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62];
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) { const t = i / sr, k = Math.floor(t / 0.5), u = t - k * 0.5, f = 440 * Math.pow(2, (T[(k + (ab || 0)) % T.length] - 69) / 12), a = Math.exp(-3 * u) * Math.min(1, u * 200); b.writeInt16LE(Math.round(9000 * a * (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t))), 44 + i * 2); }
  return b;
}
const ALT = []; for (let i = 0; i < 40; i++) ALT.push([+(0.5 + i * 0.4).toFixed(3), +(0.8 + i * 0.4).toFixed(3), 60 + i % 7, 0.9, i % 2 ? 'R' : 'L', 0, 0]);
(async () => {
  const A = await H.auf(), TON = wav(14), NAME = 'Altes Lied.wav', ID = NAME + ':' + TON.length;
  const neu = async mehr => {
    const p = await A.neu(Object.assign({ 'kt:bsp:tipps': '1', 'kt:bsp:ende': '1', ['kt:song:v7:' + ID]: JSON.stringify({ v: 2, pr: null, ev: 't2', dg: null, n: ALT, A: null, B: null, hk: 0 }) }, mehr || {})); await p.start();
    p.lage = () => p.evaluate(id => { const j = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return localStorage.getItem(k); } }, d = j('kt:song:v7:' + id), o = j('kt:vor'); return { noten: __kt.S.notes.length, ev: d && d.ev, gesp: d && d.n.length, vor: o && o.id === id && JSON.parse(o.d).n.length, merk: localStorage.getItem('kt:erkHint:' + id), max: j('kt:ohrmax'), lauf: localStorage.getItem('kt:ohrlauf'), grund: d && d.dg && d.dg.ohraus, busy: document.getElementById('busy').style.display === 'flex' }; }, ID);
    p.oeffnen = async () => { await p.setInputFiles('#file2', { name: NAME, mimeType: 'audio/wav', buffer: TON }); return p.waitForFunction(() => document.getElementById('busy').style.display === 'flex' && /neu erkannt/.test(document.body.textContent), null, { timeout: 12000 }).then(() => true, () => false); };
    p.ende = async () => { await p.waitForFunction(() => document.getElementById('busy').style.display !== 'flex', null, { timeout: 150000 }).catch(() => {}); await p.waitForTimeout(1200); return p.lage(); };
    return p;
  };
  let p, q, lief;
  // 1. Absturz mit vier Strängen: die Marke liegt noch da, beim nächsten Mal zwei, und die Noten kommen
  p = await neu({ 'kt:ohrlauf': '4' }); lief = await p.oeffnen(); q = await p.ende();
  H.zeile(lief && q.ev === 't7' && q.max && q.max.n === 2 && q.max.gut === 1 && q.lauf === null, 'Nach einem Absturz: halb so viele Stränge, Lauf klappt, Marke ist weg', q); await p.zu();
  // 2. Absturz auch mit einem Strang: genaue Tonerkennung bleibt bis zur nächsten Fassung aus, die bisherige übernimmt
  p = await neu({ 'kt:ohrlauf': '1' }); lief = await p.oeffnen(); q = await p.ende();
  H.zeile(lief && /^t[3-6]$/.test(q.ev || '') && q.gesp > 5 && q.max && q.max.n === 0 && /abgest/.test(q.grund || '') && q.lauf === null, 'Absturz auch mit einem Strang: die bisherige Erkennung übernimmt', q); await p.zu();
  // 3. mittendrin geschlossen: alte Noten bleiben, beim nächsten Öffnen kommt der Versuch wieder. Selbst geschlossen ist kein Absturz
  p = await neu(); lief = await p.oeffnen(); await p.waitForFunction(() => localStorage.getItem('kt:ohrlauf') !== null, null, { timeout: 60000 }).catch(() => {}); q = await p.lage(); const mitte = q;
  await p.reload(); await p.start(); q = await p.lage();
  H.zeile(lief && mitte.busy && mitte.lauf !== null && q.lauf === null && q.gesp === 40 && q.ev === 't2' && /~1$/.test(q.merk || ''), 'Mittendrin geschlossen: alte Noten da, Versuch gilt nicht als erledigt, kein Absturz gezählt', [mitte, q]);
  lief = await p.oeffnen(); q = await p.ende();
  H.zeile(lief && q.ev === 't7' && q.vor === 40 && !/~/.test(q.merk || '~') && !q.max, 'Nächstes Öffnen: der Versuch kommt wieder und klappt', q); await p.zu();
  // 4. Speicher voll mit Bühnenfotos: die Fotos gehen, alle Sicherungen bleiben
  const SICH = JSON.stringify({ id: 'x', t: 5, d: '{"n":[[1,2,60]]}' });
  p = await neu({ 'kt:vor:x': SICH, 'kt:vor': SICH.replace('"x"', '"y"') });
  const voll = foto => p.evaluate(foto => { const k = foto ? 'kt:hero:f' : 'kt:lese:f'; let i = 0, n = 400000; while (n > 200) { try { localStorage.setItem(k + i++, 'x'.repeat(n)); } catch (e) { n = n >> 1; } } return i; }, foto);
  const sich = () => p.evaluate(() => [localStorage.getItem('kt:vor:x') !== null, localStorage.getItem('kt:vor:y') !== null]);
  await voll(true); lief = await p.oeffnen(); q = await p.ende(); let da = await sich();
  H.zeile(lief && q.ev === 't7' && q.vor === 40 && da[0] && da[1], 'Speicher voll mit Bühnenfotos: alle vorigen Noten bleiben erhalten', [q, da]); await p.zu();
  // 5. Speicher voll mit Dingen, die nicht weg dürfen: ohne Platz für eine Sicherung erkennt die App nicht von selbst neu
  p = await neu(); await voll(false); lief = await p.oeffnen(); q = await p.lage();
  H.zeile(!lief && q.gesp === 40 && q.ev === 't2' && !q.busy, 'Speicher ganz voll: keine Neuerkennung ohne Sicherung, alte Noten bleiben', q);
  H.zeile(p.fehler.length === 0, 'keine Skriptfehler', p.fehler.slice(0, 2)); await p.zu(); await A.ende();
})().catch(e => { console.error('ABBRUCH', e); process.exit(2); });
