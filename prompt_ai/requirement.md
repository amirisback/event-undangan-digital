## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh workshop & seminar / konser lokal / pameran / pernikahan)
- **Jenis Website:** Event & Undangan Digital
- **Bentuk:** Detail acara, jadwal/rundown, peta lokasi, form RSVP, atau pembelian tiket.
- **Alasan:** Mempermudah distribusi undangan dan mendata kehadiran peserta secara otomatis.
- **Cocok Untuk:** Penyelenggara workshop/seminar, konser lokal, pameran, pernikahan.
- **Objective:** Membangun website Event & Undangan Digital interaktif yang menyajikan detail acara, rundown lengkap, peta lokasi, serta form RSVP / pemesanan tiket otomatis untuk memudahkan distribusi undangan dan pendataan kehadiran peserta.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Tamu undangan atau calon peserta acara yang menerima tautan undangan lewat WhatsApp, media sosial, atau email.
- **Tujuan Bisnis:** Mempermudah penyebaran undangan secara digital, mengurangi biaya cetak, serta mendata konfirmasi kehadiran (RSVP) atau penjualan tiket secara otomatis dan terstruktur.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Halaman Utama Acara / Undangan** (`/`) — Banner hero acara (mendukung sapaan personal `?to=Nama+Tamu`), countdown menuju hari-H, ringkasan acara, daftar pengisi acara/pembicara, jadwal/rundown, peta venue, dan bagian RSVP/Tiket.
2. **Pendaftaran / Pilih Tiket & RSVP** (`/rsvp` atau section terintegrasi di `/`) — Form konfirmasi kehadiran (Hadir/Tidak Hadir, jumlah tamu, pilihan sesi/tier tiket, catatan/ucapan) beserta simulasi pembayaran tiket jika berbayar.
3. **E-Ticket / Konfirmasi Kehadiran** (`/tiket/[kode]`) — Menampilkan pass/e-ticket digital dengan kode registrasi & QR visual simulasi, tombol simpan ke kalender, dan petunjuk arah ke lokasi.

### Fitur Utama
- [ ] Personalisasi nama tamu otomatis via query parameter URL (`?to=...`)
- [ ] Countdown timer real-time menuju waktu mulai acara
- [ ] Timeline jadwal / rundown acara (mendukung multi-sesi / multi-hari)
- [ ] Kartu lokasi dengan peta & tombol navigasi langsung ke Google Maps
- [ ] Tombol "Simpan ke Google Calendar" / unduh file `.ics`
- [ ] Form RSVP & pemesanan tiket dengan validasi, update kuota otomatis, dan hasil e-ticket/rekap kehadiran

### Desain & UI

- **Style:** Festive Modern / Editorial Event — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Sesuai suasana acara (elegan untuk pernikahan/seminar atau vibrant untuk konser/pameran) — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font display ekspresif dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web
- Platform event microsite & undangan digital modern yang cepat dibuka dari tautan WhatsApp dan nyaman diisi di layar HP.
