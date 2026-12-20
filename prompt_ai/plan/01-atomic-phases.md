# Atomic Phase Plan — Temu Karya Kreatif 2027 (Event & Undangan Digital)

Dokumen ini memecah pengerjaan website **Event & Undangan Digital** berbasis Next.js 16 (App Router, React 19, TypeScript strict, Tailwind CSS v4, Serwist PWA) menjadi fase-fase atomik yang terverifikasi.

## Fase 1 — Audit, Pembersihan Template & Konfigurasi Inti
- [x] Membaca `prompt_ai/prompt.md`, `prompt_ai/requirement.md`, `GUIDELINE.md`, dan `AGENTS.md`.
- [x] Menghapus rute demo `src/app/demo-encryption/`.
- [x] Menyesuaikan `e2e/app.test.ts` (hapus import & blok test `demo-encryption`, sesuaikan nama manifest ke `"Temu Karya Kreatif 2027"`) dan `playwright/app.browser.ts`.
- [x] Memperbarui `.env`, `src/app/manifest.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`, `src/app/global-error.tsx`, dan `next.config.ts` (konfigurasi aman untuk SVG via `next/image`).
- [x] Memperbarui `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur key identik sambil mempertahankan seluruh key bawaan (`i18n.test.ts`).

## Fase 2 — Design System & Aset Visual SVG
- [x] Mengonfigurasi token tema **Festive Modern Indigo & Coral** (Light & Dark Mode) di `src/app/globals.css`, termasuk utility print e-ticket dan styling `:user-invalid` untuk validasi form modern.
- [x] Memperbarui `src/app/layout.tsx` (`themeColor` selaras palet indigo/dark).
- [x] Membuat library ikon SVG inline kustom `src/app/_components/icons.tsx` (tanpa package tambahan).
- [x] Membuat ilustrasi SVG orisinal di `public/images/`: banner hero festival, peta venue Jakarta Selatan, dan 6 potret editorial pembicara untuk ditampilkan melalui `next/image`.

## Fase 3 — Model Data, Dummy JSON & Utilitas Domain
- [x] Membuat tipe TypeScript ketat di `src/types/event.ts`.
- [x] Menyiapkan dataset dummy JSON di `src/data/` (`event.json`, `speakers.json`, `rundown.json`, `tickets.json`, `faqs.json`, `wishes.json`).
- [x] Membuat utilitas murni:
  - `src/lib/guest.ts` (sanitasi parameter `?to=`).
  - `src/lib/calendar.ts` (generator file `.ics` RFC 5545 & URL Google Calendar).
  - `src/lib/tickets.ts` (perhitungan kuota tiket, total harga, format Rupiah, kode registrasi unik, matriks QR SVG deterministik).
  - `src/lib/rsvp-storage.ts` (persistensi `localStorage` aman untuk RSVP, pengurangan kuota tiket, dan daftar ucapan).
- [x] Menulis unit test di `src/lib/__tests__/` untuk `calendar`, `guest`, dan `tickets`.

## Fase 4 — Komponen UI Reusable
- [x] `src/app/_components/site-header.tsx` & `src/app/_components/site-footer.tsx` (tanpa menampilkan `ThemeSwitcher` dan `LanguageSwitcher` di UI sesuai aturan).
- [x] `src/app/_components/countdown-timer.tsx` (real-time, hydration-safe).
- [x] `src/app/_components/calendar-actions.tsx` & `src/app/_components/share-invite-bar.tsx`.
- [x] `src/app/_components/rundown-timeline.tsx` (tab multi-hari + filter track).
- [x] `src/app/_components/venue-map-card.tsx` (ilustrasi peta + tombol navigasi Google Maps).
- [x] `src/app/_components/ticket-preview-section.tsx` & `src/app/_components/wishes-preview.tsx` (sinkron kuota & ucapan `localStorage`).
- [x] `src/app/_components/faq-accordion.tsx` (semantic `<details>`/`<summary>`).
- [x] `src/app/_components/rsvp-ticket-form.tsx` (validasi `:user-invalid`, pilihan tier, update kuota, simulasi pembayaran berbayar, redirect ke `/tiket/[kode]`).
- [x] `src/app/_components/eticket-card.tsx` (pass digital, QR SVG deterministik, tombol cetak, kalender, petunjuk arah).

## Fase 5 — Implementasi Halaman & Metadata Dinamis
- [x] `src/app/page.tsx` — Undangan & landing acara lengkap dengan sapaan personal `?to=Nama+Tamu`, Open Graph dinamis, dan Event JSON-LD.
- [x] `src/app/rsvp/page.tsx` — Pendaftaran RSVP & pemilihan tiket terdedikasi.
- [x] `src/app/tiket/[kode]/page.tsx` — E-Ticket digital dengan fallback pass contoh `/tiket/TKK-2027-DEMO`.

## Fase 6 — Verifikasi, Format, Test & Push
- [x] Menjalankan `bun run format`.
- [x] Menjalankan `bun run typecheck`.
- [x] Menjalankan `bun run lint`.
- [x] Menjalankan `bun test` (77 pass, 0 fail).
- [x] Menjalankan `bun run build` (sukses + Serwist SW).
- [x] Commit dan push ke `origin master`.
