# artikel-konsultasi
Halaman depan (landing page) layanan konsultasi pembuatan artikel akademik (jurnal nasional & Scopus).

## Isi
- `index.html` — halaman utama
- `css/styles.css` — tampilan (otomatis terang/gelap mengikuti HP/komputer)
- `js/main.js` — kontak & formulir

## Mengisi kontak
Buka `js/main.js`, isi `KONTAK.wa` (mis. `6281234567890`) dan/atau `KONTAK.email`.
Selama kosong, formulir disembunyikan dan muncul tulisan "Kontak resmi segera tersedia".
Setelah diisi, tombol "Kirim Pesan" membuka WhatsApp/email pengunjung; pesan tidak disimpan di situs.

## Perintah
- `npm run serve` — buka situs di komputer (http://localhost:8080)
- `npm run build` — salin file situs ke folder `build/`
