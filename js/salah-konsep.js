/* Peta salah konsep Algebra.
   Setiap pilihan jawapan salah dihasilkan oleh satu kesilapan tertentu, jadi pilihan murid memberitahu puncanya.
   jenis: 'ungkapan' (asal = betul bagi semua x), 'persamaan' (cari x), 'nilai' (kira nombor). */
(function (akar) {
  'use strict';
  var n = function (v) { return v < 0 ? '-' + (-v) : '' + v; };

  var S = [
    { id: 'kd', nama: 'Kuasa dua diagihkan kepada setiap sebutan', arah: 'Kembangkan',
      kenapa: 'Kuasa dua bermaksud kurungan itu didarab dengan dirinya sendiri, bukan setiap sebutan dikuasaduakan secara berasingan. Sebutan tengah tertinggal.',
      cara: 'Tulis kurungan dua kali, kemudian darab setiap sebutan: $(a + b)^2 = a^2 + 2*a*b + b^2$.',
      buat: function (z) { var k = z.int(2, 9), t = z.r() < 0.5 ? '+' : '-', b = 'x^2 ' + t + ' ' + 2 * k + '*x + ' + k * k;
        return { jenis: 'ungkapan', asal: '(x ' + t + ' ' + k + ')^2', betul: b, salah: [['x^2 ' + t + ' ' + k * k, 'kd'], ['x^2 ' + t + ' ' + k + '*x + ' + k * k, null], ['2*x ' + t + ' ' + 2 * k, null]],
          langkah: ['(x ' + t + ' ' + k + ')*(x ' + t + ' ' + k + ')', 'x^2 ' + t + ' ' + k + '*x ' + t + ' ' + k + '*x + ' + k * k, b] }; } },

    { id: 'ks', nama: 'Hanya sebutan pertama didarab', arah: 'Kembangkan',
      kenapa: 'Nombor di luar kurungan mendarab semua yang ada di dalam kurungan, bukan sebutan yang paling dekat sahaja.',
      cara: 'Darab nombor luar dengan setiap sebutan: $a*(b + c) = a*b + a*c$.',
      buat: function (z) { var k = z.int(2, 9), m = z.int(2, 9), b = k + '*x + ' + k * m;
        return { jenis: 'ungkapan', asal: k + '*(x + ' + m + ')', betul: b, salah: [[k + '*x + ' + m, 'ks'], [k * m + '*x', 'sb'], ['x + ' + k * m, null]],
          langkah: [k + '*x + ' + k + '*' + m, b] }; } },

    { id: 'nd', nama: 'Tanda negatif di luar kurungan tercicir', arah: 'Kembangkan',
      kenapa: 'Tanda negatif turut mendarab sebutan kedua. Negatif darab negatif menjadi positif.',
      cara: 'Bawa tanda negatif bersama nombor luar ke setiap sebutan: $-a*(b - c) = -a*b + a*c$.',
      buat: function (z) { var k = z.int(2, 9), m = z.int(2, 9), b = '-' + k + '*x + ' + k * m;
        return { jenis: 'ungkapan', asal: '-' + k + '*(x - ' + m + ')', betul: b, salah: [['-' + k + '*x - ' + k * m, 'nd'], ['-' + k + '*x - ' + m, 'ks'], [k + '*x + ' + k * m, null]],
          langkah: [b] }; } },

    { id: 'sb', nama: 'Sebutan tidak serupa digabungkan', arah: 'Permudahkan',
      kenapa: 'Sebutan yang ada $x$ dan nombor biasa ialah dua benda berbeza, seperti 5 pensel dan 4 pemadam. Kedua-duanya tidak boleh dicampur menjadi satu sebutan.',
      cara: 'Gabungkan hanya sebutan yang mempunyai pemboleh ubah yang sama. Nombor biasa kekal berasingan.',
      buat: function (z) { var a = z.int(2, 7), b = z.int(2, 9), c = z.int(2, 6), j = (a + c) + '*x + ' + b;
        return { jenis: 'ungkapan', asal: a + '*x + ' + b + ' + ' + c + '*x', betul: j, salah: [[(a + b + c) + '*x', 'sb'], [(a + c) + '*x^2 + ' + b, null], [a * c + '*x + ' + b, null]],
          langkah: [a + '*x + ' + c + '*x + ' + b, j] }; } },

    { id: 'ix', nama: 'Indeks didarab apabila asas didarab', arah: 'Permudahkan',
      kenapa: 'Indeks menunjukkan berapa kali $x$ didarab. Apabila dua kumpulan disambung, bilangannya dicampur.',
      cara: 'Asas sama didarab, indeks dicampur. Contoh: $x^2*x^3$ mempunyai dua $x$ dan tiga $x$, jadi semuanya lima $x$.',
      buat: function (z) { var p = z.pilih([[2, 4], [2, 5], [2, 6], [2, 7], [3, 5], [3, 6], [3, 7], [4, 6], [4, 7]]); if (z.r() < 0.5) p = [p[1], p[0]]; var a = p[0], b = p[1];
        return { jenis: 'ungkapan', asal: 'x^' + a + '*x^' + b, betul: 'x^' + (a + b), salah: [['x^' + a * b, 'ix'], ['2*x^' + (a + b), null], ['x^' + Math.abs(a - b), null]],
          langkah: ['x^(' + a + ' + ' + b + ')', 'x^' + (a + b)] }; } },

    { id: 'kk', nama: 'Pekali turut dikuasaduakan', arah: 'Hitung nilai',
      kenapa: 'Kuasa dua hanya melekat pada $x$, bukan pada nombor di hadapannya.',
      cara: 'Kira kuasa dua dahulu, kemudian baru darab dengan pekali. $3*x^2$ bermaksud $3*x*x$.',
      buat: function (z) { var k = z.int(2, 5), v = z.int(2, 6), b = k * v * v;
        return { jenis: 'nilai', asal: k + '*x^2', d: { x: v }, betul: n(b), salah: [[n(k * k * v * v), 'kk'], [n(2 * k * v), null], [n(k + v * v), null]],
          langkah: [k + '*' + v + '^2', k + '*' + v * v, n(b)] }; } },

    { id: 'bt', nama: 'Hanya satu sebutan pengangka dibahagi', arah: 'Permudahkan',
      kenapa: 'Penyebut membahagi keseluruhan pengangka. Memotong satu sebutan sahaja mengubah nilai pecahan.',
      cara: 'Bahagi setiap sebutan pengangka dengan penyebut: $(a + b)/c = a/c + b/c$.',
      buat: function (z) { var k = z.int(2, 6), m = z.int(2, 6), b = 'x + ' + m;
        return { jenis: 'ungkapan', asal: '(' + k + '*x + ' + k * m + ')/' + k, betul: b, salah: [['x + ' + k * m, 'bt'], [k + '*x + ' + m, 'bt'], [k * m + '*x', null]],
          langkah: [k + '*x/' + k + ' + ' + k * m + '/' + k, b] }; } },

    { id: 'pt', nama: 'Tanda tidak bertukar semasa memindah nombor', arah: 'Selesaikan',
      kenapa: 'Untuk mengasingkan $x$, buat operasi yang bertentangan pada kedua-dua belah. Mengulang operasi yang sama menjauhkan lagi $x$.',
      cara: 'Lawan bagi tambah ialah tolak, dan lawan bagi tolak ialah tambah. Buat pada kedua-dua belah.',
      buat: function (z) { var k = z.int(2, 12), x = z.int(k + 1, k + 14), plus = z.r() < 0.5, c = plus ? x + k : x, j = plus ? x : x + k, sl = plus ? c + k : c - k;
        return { jenis: 'persamaan', asal: 'x ' + (plus ? '+ ' : '- ') + k + ' = ' + c, betul: n(j), salah: [[n(sl), 'pt'], [n(c * k), null], [n(plus ? k - c : -j), null]],
          langkah: ['x = ' + c + (plus ? ' - ' : ' + ') + k, 'x = ' + n(j)] }; } },

    { id: 'pb', nama: 'Pekali ditolak, bukan dibahagi', arah: 'Selesaikan',
      kenapa: 'Nombor yang rapat dengan $x$ sedang mendarab $x$, bukan ditambah kepadanya. Lawan bagi darab ialah bahagi.',
      cara: 'Bahagi kedua-dua belah dengan pekali. $4*x = 20$ menjadi $x = 20/4$.',
      buat: function (z) { var k = z.int(2, 9), x = z.int(2, 12), c = k * x;
        return { jenis: 'persamaan', asal: k + '*x = ' + c, betul: n(x), salah: [[n(c - k), 'pb'], [n(c * k), null], [n(c + k), null]],
          langkah: ['x = ' + c + '/' + k, 'x = ' + x] }; } },

    { id: 'ng', nama: 'Kuasa dua nombor negatif dijadikan negatif', arah: 'Hitung nilai',
      kenapa: 'Kurungan menunjukkan tanda negatif turut didarab dua kali. Negatif darab negatif ialah positif.',
      cara: 'Tulis sebagai darab: $(-4)^2 = (-4)*(-4) = 16$.',
      buat: function (z) { var k = z.int(3, 12);
        return { jenis: 'nilai', asal: '(-' + k + ')^2', d: {}, betul: n(k * k), salah: [[n(-k * k), 'ng'], [n(-2 * k), null], [n(2 * k), null]],
          langkah: ['(-' + k + ')*(-' + k + ')', n(k * k)] }; } },

    { id: 'tn', nama: 'Dua tanda negatif terus dijadikan positif', arah: 'Hitung nilai',
      kenapa: 'Peraturan negatif bertemu negatif menjadi positif hanya untuk darab dan bahagi. Di sini anda bermula di bawah sifar dan bergerak lebih jauh ke bawah.',
      cara: 'Bayangkan garis nombor. Mula pada nombor pertama, kemudian gerak ke kiri sebanyak nombor kedua.',
      buat: function (z) { var a = z.int(2, 12), b = z.int(2, 12);
        return { jenis: 'nilai', asal: '-' + a + ' - ' + b, d: {}, betul: n(-(a + b)), salah: [[n(a + b), 'tn'], [n(b - a), null], [n(a - b), null]],
          langkah: [n(-(a + b))] }; } }
  ];

  var ikut = {};
  S.forEach(function (s) { ikut[s.id] = s; });

  /* Satu soalan dengan empat pilihan yang semuanya berbeza */
  function soalan(id, z, sudah) {
    var s = ikut[id];
    for (var i = 0; i < 400; i++) {
      var q = s.buat(z), semua = [q.betul].concat(q.salah.map(function (x) { return x[0]; }));
      var beza = semua.every(function (x, j) { return semua.indexOf(x) === j; });
      if (!beza || (sudah && sudah[q.asal + JSON.stringify(q.d || '')] && i < 300)) continue;
      if (sudah) sudah[q.asal + JSON.stringify(q.d || '')] = 1;
      q.id = id; q.arah = s.arah;
      q.pilihan = z.kocok([{ m: q.betul, betul: true, punca: null }].concat(q.salah.map(function (x) { return { m: x[0], betul: false, punca: x[1] }; })));
      return q;
    }
    throw new Error('Gagal menjana soalan ' + id);
  }

  /* Pusingan kedua: sahkan setiap punca yang muncul, supaya satu kecuaian tidak dianggap salah konsep */
  function perluSah(jawapan) {
    var ids = [];
    jawapan.forEach(function (j) {
      if (j.pilih && j.pilih.betul) return;
      var id = (j.pilih && j.pilih.punca) || j.q.id;
      if (ids.indexOf(id) < 0) ids.push(id);
    });
    return ids;
  }

  function rumusan(jawapan) {
    return S.map(function (s) {
      var bukti = jawapan.filter(function (j) { return j.pilih && j.pilih.punca === s.id; });
      var lain = jawapan.filter(function (j) { return j.q.id === s.id && !(j.pilih && (j.pilih.betul || j.pilih.punca)); });
      return { id: s.id, s: s, tahap: bukti.length >= 2 ? 'dikesan' : bukti.length === 1 ? 'mungkin' : lain.length ? 'lemah' : 'kukuh', bukti: bukti.length ? bukti : lain };
    });
  }

  var X = { S: S, ikut: ikut, soalan: soalan, perluSah: perluSah, rumusan: rumusan };
  if (typeof module !== 'undefined') module.exports = X; else akar.SalahKonsep = X;
})(this);
