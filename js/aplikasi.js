(function () {
  'use strict';
  var K = SalahKonsep, P = Mate.papar, skrin = document.getElementById('skrin'), KUNCI = 'pengesan-salah-konsep-v1';
  var z = Mate.rawak(String(Date.now()) + Math.random());
  var D; // { nama, sudah, giliran, i, pusingan, jawapan, siap }

  function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(D)); } catch (e) { /* penyimpanan disekat */ } }
  function muat() { try { return JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { return null; } }
  function selamat(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function papar(html) { skrin.innerHTML = html; window.scrollTo(0, 0); skrin.focus({ preventScroll: true }); }
  function klik(sel, f) { var e = skrin.querySelector(sel); if (e) e.onclick = f; }

  /* ---------- Mula ---------- */
  function mula() {
    var lama = muat();
    papar('<div class="mula"><div><h1>Di mana silapnya?</h1>' +
      '<p>Jawab ' + K.S.length + ' soalan Algebra. Anda akan tahu punca setiap kesilapan dan mendapat latihan untuk membetulkannya.</p>' +
      '<label for="nama">Nama (pilihan)</label><input id="nama" type="text" maxlength="60" autocomplete="off">' +
      '<div class="baris"><button class="utama" id="mulai">Mula ujian</button>' +
      (lama && lama.jawapan ? '<button id="sambung">' + (lama.habis ? 'Buka laporan terakhir' : 'Sambung ujian') + '</button>' : '') + '</div>' +
      '<p class="nota">Nama dan jawapan disimpan dalam peranti ini sahaja.</p></div>' + rajah() + '</div>');
    klik('#mulai', function () {
      D = { nama: document.getElementById('nama').value.trim(), sudah: {}, i: 0, pusingan: 1, jawapan: [], siap: {}, habis: false };
      D.giliran = z.kocok(K.S.map(function (s) { return s.id; })).map(function (id) { return K.soalan(id, z, D.sudah); });
      simpan(); tanya();
    });
    klik('#sambung', function () { D = lama; D.habis ? laporan() : tanya(); });
    klik('#buka', function () {
      var s = skrin.querySelector('.segi'), b = s.classList.toggle('buka');
      this.textContent = b ? 'Sorok semula' : 'Tunjuk bahagian yang tertinggal';
      skrin.querySelector('#ungkap').innerHTML = P(b ? '(x + 3)^2 = x^2 + 3*x + 3*x + 9' : '(x + 3)^2') + (b ? '' : ' bukan ' + P('x^2 + 9'));
    });
  }
  function rajah() {
    return '<div class="segi"><p class="ungkap" id="ungkap">' + P('(x + 3)^2') + ' bukan ' + P('x^2 + 9') + '</p>' +
      '<svg viewBox="0 0 330 330" role="img" aria-label="Segi empat sama bersisi x tambah 3. Luas x kuasa dua dan 9 ada, tetapi dua segi empat 3x tertinggal.">' +
      '<rect x="32" y="32" width="190" height="190" fill="#e6e9ec" stroke="#22262e" stroke-width="2"/><rect x="230" y="230" width="84" height="84" fill="#e6e9ec" stroke="#22262e" stroke-width="2"/>' +
      '<g class="tinggal"><rect x="230" y="32" width="84" height="190"/><rect x="32" y="230" width="190" height="84"/>' +
      '<g class="tanya" text-anchor="middle"><text x="272" y="133">?</text><text x="127" y="278">?</text></g><g class="isi" text-anchor="middle"><text x="272" y="133">3x</text><text x="127" y="278">3x</text></g></g>' +
      '<g text-anchor="middle"><text x="127" y="133">x²</text><text x="272" y="278">9</text><text x="127" y="20">x</text><text x="272" y="20">3</text><text x="16" y="133">x</text><text x="16" y="278">3</text></g></svg>' +
      '<p class="bawah"><button class="pautan" id="buka">Tunjuk bahagian yang tertinggal</button></p></div>';
  }

  /* ---------- Soalan ---------- */
  function arahan(q) {
    if (q.jenis === 'nilai') return q.d && 'x' in q.d ? 'Hitung nilai apabila ' + P('x = ' + q.d.x) : 'Hitung nilai';
    return q.jenis === 'persamaan' ? 'Selesaikan, cari nilai ' + P('x') : q.arah;
  }
  function borang(q, taktahu) {
    return '<p class="arahan" id="arahan">' + arahan(q) + '</p><p class="besar" id="ungkapan">' + P(q.asal) + '</p>' +
      '<fieldset class="pilihan" aria-labelledby="arahan ungkapan">' + q.pilihan.map(function (p, i) {
        return '<label><input type="radio" name="j" value="' + i + '"><b>' + 'ABCD'[i] + '</b><span>' + P(p.m) + '</span></label>';
      }).join('') + (taktahu ? '<label class="taktahu"><input type="radio" name="j" value="-1"><b></b><span>Saya tidak pasti</span></label>' : '') + '</fieldset>';
  }
  function dipilih() { var e = skrin.querySelector('[name=j]:checked'); return e ? +e.value : null; }
  function hidupkan(btn) { skrin.querySelector('.pilihan').onchange = function () { btn.disabled = false; }; }

  function tanya() {
    var q = D.giliran[D.i], n = D.giliran.length;
    papar('<div class="kuiz"><div class="maju"><span>' + (D.pusingan === 1 ? 'Soalan ' : 'Soalan pengesahan ') + (D.i + 1) + ' daripada ' + n + '</span></div>' +
      '<div class="bar"><i style="width:' + D.i / n * 100 + '%"></i></div>' + borang(q, true) +
      '<button class="utama" id="terus" disabled>Seterusnya</button></div>');
    var b = document.getElementById('terus'); hidupkan(b);
    b.onclick = function () {
      var v = dipilih(); if (v === null) return;
      D.jawapan.push({ q: q, pilih: v < 0 ? null : q.pilihan[v] }); D.i++;
      if (D.i >= n) {
        var sah = D.pusingan === 1 ? K.perluSah(D.jawapan) : [];
        if (sah.length) { D.pusingan = 2; D.i = 0; D.giliran = sah.map(function (id) { return K.soalan(id, z, D.sudah); }); simpan(); antara(sah.length); return; }
        D.habis = true; simpan(); laporan(); return;
      }
      simpan(); tanya();
    };
  }
  function antara(n) {
    papar('<div class="kuiz"><h1>' + n + ' soalan lagi</h1><p style="margin:18px 0 28px">Soalan ini menyemak sama ada kesilapan tadi berpunca daripada salah konsep atau sekadar kecuaian.</p><button class="utama" id="ok">Teruskan</button></div>');
    klik('#ok', tanya);
  }

  /* ---------- Laporan ---------- */
  var LABEL = { dikesan: 'Salah konsep dikesan', mungkin: 'Mungkin kecuaian', lemah: 'Belum kukuh' };

  /* Bukti nombor: masukkan satu nilai dan bandingkan */
  function ujiSendiri(q, pilih) {
    if (!pilih) return '';
    if (q.jenis === 'persamaan') {
      var bel = q.asal.split('='), v = Mate.nilai(pilih.m, {});
      return 'Masukkan ' + P('x = ' + pilih.m) + ' ke dalam persamaan. Belah kiri menjadi ' + P(teksNilai(Mate.nilai(bel[0], { x: v }))) + ', bukan ' + P(bel[1].trim()) + '.';
    }
    if (q.jenis === 'ungkapan') {
      for (var x = 2; x < 9; x++) {
        var a = Mate.nilai(q.asal, { x: x }), b = Mate.nilai(pilih.m, { x: x });
        if (Math.abs(a - b) > 1e-9 && a === Math.round(a) && b === Math.round(b)) return 'Cuba ' + P('x = ' + x) + '. Soalan asal bernilai ' + P(teksNilai(a)) + ', tetapi jawapan anda bernilai ' + P(teksNilai(b)) + '.';
      }
    }
    return '';
  }
  function teksNilai(v) { return v < 0 ? '-' + (-v) : String(v); }
  function kerja(q) {
    return '<ul class="kerja"><li>' + P(q.asal) + '</li>' + q.langkah.map(function (l) {
      return '<li>' + (q.jenis === 'persamaan' ? P(l) : P(l).replace('<math>', '<math><mo>=</mo>')) + '</li>';
    }).join('') + '</ul>';
  }

  function laporan() {
    var r = K.rumusan(D.jawapan), ada = r.filter(function (x) { return x.tahap !== 'kukuh'; }), kukuh = r.filter(function (x) { return x.tahap === 'kukuh'; });
    var urut = { dikesan: 0, mungkin: 1, lemah: 2 }; ada.sort(function (a, b) { return urut[a.tahap] - urut[b.tahap]; });
    var dik = ada.filter(function (x) { return x.tahap === 'dikesan'; }).length;
    var tajuk = dik ? dik + ' salah konsep dikesan' : ada.length ? 'Tiada salah konsep yang berulang' : 'Tiada salah konsep dikesan';
    var lead = dik ? 'Kesilapan yang sama berlaku lebih daripada sekali. Mulakan dengan latihan yang paling atas.' : ada.length ? 'Ada kesilapan, tetapi ia tidak berulang. Semak bahagian di bawah.' : 'Semua ' + D.jawapan.length + ' jawapan betul.';
    papar('<div class="lap"><h1>' + tajuk + '</h1><p>' + (D.nama ? selamat(D.nama) + '. ' : '') + lead + '</p>' +
      '<div class="baris"><button id="cetak">Cetak laporan</button><button class="pautan" id="semula">Ujian baharu</button></div>' +
      ada.map(function (x) {
        var j = x.bukti[0], q = j.q, u = ujiSendiri(q, j.pilih), siap = D.siap[x.id];
        return '<section class="punca"><header><h2>' + (x.tahap === 'lemah' ? KEMAHIRAN[x.id] : x.s.nama) + '</h2><span class="tahap ' + (siap ? 'siap' : x.tahap) + '">' + (siap ? 'Latihan lulus' : LABEL[x.tahap]) + '</span></header>' +
          '<div class="dua"><div><h3>Bukti daripada jawapan anda</h3><dl class="bukti"><dt>Soalan</dt><dd>' + P(q.asal) + (q.jenis === 'nilai' && 'x' in q.d ? ' apabila ' + P('x = ' + q.d.x) : '') + '</dd><dt>Jawapan anda</dt><dd class="' + (j.pilih ? 'x' : 'td') + '">' + (j.pilih ? P(j.pilih.m) : 'Tidak pasti') + '</dd><dt>Jawapan betul</dt><dd class="y">' + P(q.betul) + '</dd></dl>' +
          (u ? '<h3>Uji dengan nombor</h3><p>' + u + '</p>' : '') + '</div>' +
          '<div><h3>' + (x.tahap === 'lemah' ? 'Perkara yang perlu difahami' : 'Kenapa ini salah') + '</h3><p>' + Mate.teksMate(x.s.kenapa) + '</p><h3>Cara yang betul</h3><p>' + Mate.teksMate(x.s.cara) + '</p>' + kerja(q) + '</div></div>' +
          '<button class="' + (siap ? '' : 'utama') + '" data-latih="' + x.id + '">' + (siap ? 'Latih semula' : 'Latih 5 soalan') + '</button></section>';
      }).join('') +
      (kukuh.length ? '<section class="kukuh"><h2>Betul dalam ujian ini</h2><ul>' + kukuh.map(function (x) { return '<li>' + KEMAHIRAN[x.id] + '</li>'; }).join('') + '</ul></section>' : '') + '</div>');
    klik('#cetak', function () { window.print(); });
    klik('#semula', mula);
    skrin.querySelectorAll('[data-latih]').forEach(function (b) { b.onclick = function () { latih(b.dataset.latih); }; });
  }
  var KEMAHIRAN = { kd: 'Kembangan kuasa dua', ks: 'Mendarab setiap sebutan dalam kurungan', nd: 'Tanda negatif di luar kurungan', sb: 'Menggabungkan sebutan serupa', ix: 'Mendarab indeks dengan asas sama', kk: 'Kuasa dua dan pekali', bt: 'Membahagi setiap sebutan pengangka', pt: 'Memindah nombor dalam persamaan', pb: 'Menyelesaikan persamaan dengan pekali', ng: 'Kuasa dua nombor negatif', tn: 'Menolak daripada nombor negatif' };

  /* ---------- Latihan pembetulan ---------- */
  function latih(id) {
    var no = 0, betul = 0, sudah = {}, s = K.ikut[id];
    function satu() {
      var q = K.soalan(id, z, sudah);
      papar('<div class="kuiz"><div class="maju"><span>' + s.nama + '</span><span>' + (no + 1) + ' daripada 5</span></div><div class="bar"><i style="width:' + no * 20 + '%"></i></div>' + borang(q, false) +
        '<div id="balas" aria-live="polite"></div><button class="utama" id="semak" disabled>Semak jawapan</button></div>');
      var b = document.getElementById('semak'); hidupkan(b);
      b.onclick = function () {
        var v = dipilih(), p = q.pilihan[v]; if (!p) return;
        no++; if (p.betul) betul++;
        skrin.querySelectorAll('.pilihan label').forEach(function (l, i) { l.querySelector('input').disabled = true; if (q.pilihan[i].betul) l.classList.add('ya'); else if (i === v) l.classList.add('tak'); });
        document.getElementById('balas').innerHTML = p.betul ? '<div class="balas ok"><p><strong>Betul.</strong></p></div>' :
          '<div class="balas"><p><strong>Belum betul.</strong> ' + Mate.teksMate(p.punca && p.punca !== id ? K.ikut[p.punca].kenapa : s.cara) + '</p>' + kerja(q) + '</div>';
        b.textContent = no < 5 ? 'Soalan seterusnya' : 'Lihat keputusan'; b.onclick = no < 5 ? satu : tamat;
      };
    }
    function tamat() {
      var lulus = betul >= 4; if (lulus) { D.siap[id] = true; simpan(); }
      papar('<div class="kuiz"><h1>' + betul + ' daripada 5 betul</h1><p style="margin:18px 0 28px">' + (lulus ? 'Anda sudah boleh mengelak kesilapan ini. Kembali ke laporan untuk punca seterusnya.' : 'Dapatkan sekurang-kurangnya 4 betul untuk lulus. Baca semula cara yang betul, kemudian cuba set baharu.') + '</p>' +
        (lulus ? '' : '<p style="margin-bottom:28px">' + Mate.teksMate(s.cara) + '</p>') +
        '<div class="baris">' + (lulus ? '<button class="utama" id="balik">Kembali ke laporan</button>' : '<button class="utama" id="lagi">Cuba 5 soalan baharu</button><button id="balik">Kembali ke laporan</button>') + '</div></div>');
      klik('#balik', laporan); klik('#lagi', function () { latih(id); });
    }
    satu();
  }

  mula();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
