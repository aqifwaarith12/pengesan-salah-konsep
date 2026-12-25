# Pengesan Salah Konsep Algebra

Ujian Algebra 11 soalan yang memberitahu murid **punca** kesilapan, bukan sekadar markah, kemudian memberi latihan pembetulan.

**Buka online:** https://aqifwaarith12.github.io/pengesan-salah-konsep/

## Simpan dalam laptop

[Muat turun ZIP](https://github.com/aqifwaarith12/pengesan-salah-konsep/archive/refs/heads/main.zip), klik kanan dan pilih **Extract All**, kemudian buka `index.html`. Tiada pemasangan dan tiada internet diperlukan.

## Cara ia berfungsi

1. Murid menjawab 11 soalan. Setiap soalan menguji satu salah konsep, dan setiap set menggunakan nombor baharu.
2. Jika ada kesilapan, soalan pengesahan diberikan. Kesilapan yang berulang dilaporkan sebagai salah konsep; yang berlaku sekali sahaja ditanda mungkin kecuaian.
3. Laporan menunjukkan bukti, sebab dan cara yang betul, diikuti latihan 5 soalan. Lulus ialah 4 betul.

Nama dan jawapan disimpan dalam pelayar murid sahaja, tidak dihantar ke mana-mana. Diagnosis ini ialah alat bantu belajar, bukan pentaksiran rasmi.

## Untuk pembangun

HTML, CSS dan JavaScript biasa tanpa langkah binaan. Ujian memerlukan Node.js:

```
node ujian/uji.js
```

| Fail | Kandungan |
|---|---|
| `js/mate.js` | Baca ungkapan, papar formula, kira nilai |
| `js/salah-konsep.js` | Peta salah konsep, soalan dan logik diagnosis |
| `js/aplikasi.js` | Skrin ujian, laporan dan latihan |
| `ujian/uji.js` | Semakan automatik dan simulasi murid |

## Tambah salah konsep

Tambah satu objek dalam senarai `S` di `js/salah-konsep.js` dan nama kemahirannya dalam `KEMAHIRAN` di `js/aplikasi.js`. Setiap jawapan salah perlu ditanda dengan `id` puncanya, atau `null` jika tiada punca khusus. Kemudian jalankan ujian.

Fon dalam `fon/` menggunakan SIL Open Font License; teks lesen disertakan.
