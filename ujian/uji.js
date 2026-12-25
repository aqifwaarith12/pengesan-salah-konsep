/* Jalankan: node ujian/uji.js */
var M = require('../js/mate.js'), K = require('../js/salah-konsep.js');
var gagal = 0, n = 0;
function sama(a, b) { return Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a)); }
function tidak(q, s) { if (gagal++ < 15) console.log('GAGAL', s, JSON.stringify(q)); }
function setara(q, m) { // adakah jawapan m betul, dikira semula daripada soalan asal
  if (q.jenis === 'persamaan') { var b = q.asal.split('='), d = { x: M.nilai(m, {}) }; return sama(M.nilai(b[0], d), M.nilai(b[1], d)); }
  if (q.jenis === 'nilai') return sama(M.nilai(q.asal, q.d), M.nilai(m, {}));
  return [1.37, 2.9, -3.3, 0.41].every(function (x) { return sama(M.nilai(q.asal, { x: x }), M.nilai(m, { x: x })); });
}
var z = M.rawak('uji');
K.S.forEach(function (s) {
  for (var i = 0; i < 3000; i++) {
    var q = K.soalan(s.id, z); n++;
    if (q.pilihan.length !== 4 || q.pilihan.filter(function (p) { return p.betul; }).length !== 1) tidak(q, 'pilihan');
    q.pilihan.forEach(function (p) { M.papar(p.m); if (setara(q, p.m) !== p.betul) tidak(q, 'pilihan ' + p.m); if (p.punca && !K.ikut[p.punca]) tidak(q, 'punca'); });
    q.langkah.forEach(function (l) { var m = q.jenis === 'persamaan' ? l.split('=')[1] : l; if (!setara(q, m)) tidak(q, 'langkah ' + l); });
    if (!q.pilihan.some(function (p) { return p.punca === s.id; })) tidak(q, 'tiada pengesan');
  }
  [s.kenapa, s.cara].forEach(M.teksMate);
});
// Simulasi: murid dengan satu salah konsep mesti dikesan, tanpa tuduhan lain
K.S.forEach(function (s) {
  for (var i = 0; i < 300; i++) {
    var sudah = {}, jaw = [];
    function jawab(q) { jaw.push({ q: q, pilih: q.pilihan.find(function (p) { return p.punca === s.id; }) || q.pilihan.find(function (p) { return p.betul; }) }); }
    K.S.forEach(function (t) { jawab(K.soalan(t.id, z, sudah)); });
    K.perluSah(jaw).forEach(function (id) { jawab(K.soalan(id, z, sudah)); });
    var r = K.rumusan(jaw).filter(function (x) { return x.tahap !== 'kukuh'; });
    if (r.length !== 1 || r[0].id !== s.id || r[0].tahap !== 'dikesan') tidak({ r: r.map(function (x) { return x.id + x.tahap; }) }, 'diagnosis ' + s.id);
  }
});
console.log(n + ' soalan dan ' + 300 * K.S.length + ' simulasi murid, ' + gagal + ' gagal');
process.exit(gagal ? 1 : 0);
