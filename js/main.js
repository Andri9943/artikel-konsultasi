// Kontak resmi. Isi di SATU tempat ini saja; selama kosong, formulir disembunyikan.
// wa: nomor WhatsApp format internasional tanpa + dan spasi, mis. '6281234567890'
// email: alamat email, mis. 'nama@domain.com'
const KONTAK = {
    wa: '',
    email: ''
};

document.addEventListener('DOMContentLoaded', function () {
    const tahun = document.getElementById('tahun');
    if (tahun) tahun.textContent = new Date().getFullYear();

    const adaKontak = Boolean(KONTAK.wa || KONTAK.email);
    document.querySelectorAll('[data-ada-kontak]').forEach(function (el) { el.hidden = !adaKontak; });
    document.querySelectorAll('[data-tanpa-kontak]').forEach(function (el) { el.hidden = adaKontak; });

    const form = document.getElementById('form-kontak');
    if (!form || !adaKontak) return;

    // Pesan tidak dikirim ke server mana pun: dibuka di WhatsApp/email milik pengunjung.
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nama = form.nama.value.trim();
        const pesan = form.pesan.value.trim();
        const teks = 'Halo, saya ' + nama + '.\n\n' + pesan;
        const alamat = KONTAK.wa
            ? 'https://wa.me/' + KONTAK.wa + '?text=' + encodeURIComponent(teks)
            : 'mailto:' + KONTAK.email + '?subject=' + encodeURIComponent('Konsultasi artikel') +
              '&body=' + encodeURIComponent(teks);
        window.open(alamat, '_blank', 'noopener');
    });
});
