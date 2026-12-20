Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Event & Undangan Digital
- **Bentuk:** Detail acara, jadwal/rundown, peta lokasi, form RSVP, atau pembelian tiket.
- **Alasan:** Mempermudah distribusi undangan dan mendata kehadiran peserta secara otomatis.
- **Cocok Untuk:** Penyelenggara workshop/seminar, konser lokal, pameran, pernikahan.

## ⚠️ Constraints & Rules

- Wajib mendukung **parameter URL nama tamu** (misal `/?to=Budi+Santoso`) agar undangan terasa personal saat dibagikan via WhatsApp.
- Sediakan fitur lengkap acara: countdown hari-H, tombol "Tambah ke Kalender" (`.ics` / Google Calendar), rundown/jadwal interaktif, peta lokasi dengan link navigasi, dan form RSVP / pemilihan tiket.
- Data RSVP / pembelian tiket yang dikirim user wajib tersimpan di state/`localStorage`, langsung muncul pada rekap kehadiran / daftar ucapan (atau generate e-ticket ber-QR code simulasi).
- Pastikan metadata Open Graph (judul, deskripsi, preview) rapi agar tautan undangan terlihat menarik saat dibagikan ke WhatsApp/Media Sosial.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk detail acara, daftar pembicara/pengisi acara, jadwal rundown, tier tiket/kuota, lokasi venue, FAQ acara, dan daftar ucapan/RSVP awal.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`countdown`, `rundown-timeline`, `rsvp-ticket-form`, `eticket-card`, `map-card`, dll)
  3. Buat halaman satu per satu (`/`, `/tiket` atau section RSVP, `/e-ticket/[kode]`)
  4. Polish: animasi halus, transitions, responsive check, dan tes query `?to=`
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
