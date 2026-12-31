# PRD — Roadmap Technical Writer Interaktif

## 1. Ringkasan Produk

Web app pembelajaran interaktif untuk membantu siswi SMK mempelajari dasar-dasar technical writing secara bertahap. Peserta tidak hanya membaca materi, tetapi juga mengerjakan simulasi, kuis, latihan menulis dokumentasi, dan project akhir.

Produk ini ditujukan untuk peserta yang belum memiliki pengalaman technical writing.

## 2. Tujuan Produk

- Mengenalkan profesi dan pekerjaan technical writer.
- Mengajarkan dasar penulisan dokumentasi teknis.
- Membiasakan peserta melakukan praktik langsung.
- Membentuk portfolio dokumentasi yang dapat ditunjukkan kepada tim.
- Membangun kebiasaan belajar melalui sistem streak.
- Membantu mentor memantau progres dan hasil belajar peserta.

## 3. Target Pengguna

### Peserta
Siswi SMK yang masih pemula dan ingin belajar technical writing dari dasar.

### Mentor atau Admin
Anggota tim yang membuat materi, memantau progres, memberi review, dan menilai project peserta.

## 4. Fitur Utama

### 4.1 Roadmap Pembelajaran
Roadmap ditampilkan sebagai jalur modul yang harus diselesaikan secara bertahap. Status modul meliputi terkunci, tersedia, sedang dikerjakan, dan selesai.

### 4.2 Materi Singkat
Setiap materi dapat berisi penjelasan singkat, contoh dokumentasi, gambar atau diagram, video pendek, istilah penting, dan tombol menuju praktik.

### 4.3 Praktik Langsung
Peserta mengerjakan tugas di dalam aplikasi, seperti menyederhanakan kalimat teknis, menyusun langkah tutorial, memperbaiki typo, membuat README Markdown, mendokumentasikan endpoint API, dan menulis troubleshooting guide.

### 4.4 Editor Markdown
Editor menyediakan panel penulisan dan preview, toolbar format, simpan draft, validasi struktur dasar, serta riwayat versi sederhana.

### 4.5 Kuis Interaktif
Jenis kuis meliputi pilihan ganda, benar atau salah, mencocokkan istilah, mengurutkan langkah, dan memilih kalimat dokumentasi terbaik. Feedback muncul setelah jawaban dikirim.

### 4.6 Sistem Streak Belajar
Streak menunjukkan jumlah hari berturut-turut peserta melakukan aktivitas belajar.

#### Aktivitas yang dihitung
- Menyelesaikan materi.
- Menjawab kuis.
- Mengirim latihan.
- Menyelesaikan simulasi.
- Menyimpan atau mengirim tugas project.

Membuka halaman saja tidak dihitung sebagai aktivitas.

#### Aturan streak
- Aktivitas pertama pada suatu hari memulai streak dengan angka 1.
- Aktivitas pada hari berikutnya menambah streak satu angka.
- Aktivitas berulang pada hari yang sama tidak menambah streak dua kali.
- Jika melewatkan satu hari, streak kembali menjadi 0 atau terputus sesuai pengaturan produk.
- Total hari belajar disimpan sebagai statistik terpisah.
- Zona waktu default menggunakan Asia/Jakarta.

#### Streak freeze
Peserta mendapat satu streak freeze setelah mencapai streak tertentu, misalnya 7 hari. Freeze dapat digunakan untuk mempertahankan streak ketika melewatkan satu hari. Fitur ini dapat dibatasi atau dinonaktifkan oleh admin.

#### Tampilan streak
Dashboard menampilkan streak aktif, streak terbaik, total hari belajar, kalender aktivitas bulanan, status aktivitas hari ini, dan pengingat belajar.

#### Milestone streak
- 3 hari — Mulai konsisten
- 7 hari — Streak mingguan
- 14 hari — Dua minggu aktif
- 30 hari — Konsisten sebulan
- 60 hari — Pembelajar tekun
- 100 hari — Technical Writer Explorer

Milestone memberikan badge pada profil peserta.

### 4.7 Gamifikasi
Peserta memperoleh XP dari materi, kuis, praktik, dan project. Level, badge, progress bar, serta papan peringkat opsional dapat digunakan. Papan peringkat harus bisa dinonaktifkan agar fokus tetap pada perkembangan pribadi.

### 4.8 Project Akhir
Peserta membuat dokumentasi lengkap untuk aplikasi absensi, sistem perpustakaan, website portfolio, atau REST API sederhana. Output minimal berupa README, user guide, dokumentasi API bila diperlukan, troubleshooting guide, dan changelog.

### 4.9 Review Mentor
Mentor dapat melihat tugas, memberi komentar dan nilai, meminta revisi, menyetujui tugas, serta melihat riwayat revisi.

### 4.10 Dashboard Mentor
Dashboard berisi jumlah peserta aktif, progres peserta, modul dengan tingkat kegagalan tertinggi, peserta yang streak-nya terputus, tugas yang menunggu review, dan statistik penyelesaian roadmap.

## 5. Struktur Modul Pembelajaran

1. **Mengenal Technical Writer** — definisi, tugas, perbedaan dengan content writer, contoh dokumentasi, dan praktik menyederhanakan penjelasan teknis.
2. **Dasar Dokumentasi** — target pembaca, struktur dokumen, format, bahasa jelas, dan praktik memperbaiki dokumen.
3. **Membuat User Guide** — instruksi langkah demi langkah, prerequisite, screenshot, dan panduan fitur login.
4. **Markdown dan GitHub** — syntax Markdown, README, repository, commit, dan praktik membuat README.
5. **Dokumentasi API** — endpoint, method, parameter, header, response, JSON, status code, Postman, dan praktik dokumentasi endpoint.
6. **Troubleshooting** — pesan error, gejala, penyebab, solusi, dan latihan membuat troubleshooting guide.
7. **Review Dokumentasi** — akurasi teknis, grammar, typo, konsistensi istilah, checklist, dan peer review.
8. **Project Akhir** — menentukan scope, outline, menulis, revisi, mengirim, dan memperbaiki project berdasarkan feedback.

## 6. Alur Pengguna

1. Peserta membuat akun atau masuk.
2. Peserta menyelesaikan onboarding singkat.
3. Peserta membuka roadmap.
4. Peserta mempelajari materi.
5. Peserta menyelesaikan kuis atau praktik.
6. Aktivitas harian tercatat dan streak diperbarui.
7. Peserta memperoleh XP atau badge.
8. Modul berikutnya terbuka setelah syarat terpenuhi.
9. Peserta mengerjakan project akhir.
10. Mentor memberikan review dan nilai.

## 7. Halaman Aplikasi

Landing page, login, onboarding, dashboard peserta, roadmap, detail modul, praktik, editor Markdown, kuis, kalender streak, profil dan badge, project akhir, dashboard mentor, review tugas, serta pengaturan notifikasi.

## 8. Model Data Utama

### users
`id`, `name`, `email`, `role`, `avatar_url`, `created_at`

### modules
`id`, `title`, `description`, `order_index`, `required_module_id`, `is_published`

### lessons
`id`, `module_id`, `title`, `content`, `lesson_type`, `order_index`

### activities
`id`, `lesson_id`, `activity_type`, `instructions`, `answer_config`, `xp_reward`

### user_progress
`id`, `user_id`, `module_id`, `status`, `progress_percent`, `completed_at`

### activity_submissions
`id`, `user_id`, `activity_id`, `answer`, `score`, `feedback`, `submitted_at`

### learning_activity_days
`id`, `user_id`, `activity_date`, `source_activity_id`, `created_at`

### streaks
`user_id`, `current_streak`, `longest_streak`, `total_learning_days`, `last_activity_date`, `streak_freezes`, `updated_at`

### badges
`id`, `name`, `description`, `icon`, `requirement_type`, `requirement_value`

### user_badges
`id`, `user_id`, `badge_id`, `awarded_at`

### projects
`id`, `user_id`, `title`, `description`, `content`, `status`, `score`, `mentor_feedback`, `submitted_at`, `reviewed_at`

## 9. Logika Streak

Saat aktivitas berhasil diselesaikan, server mengambil tanggal berdasarkan zona waktu Asia/Jakarta. Jika peserta sudah memiliki aktivitas pada tanggal tersebut, streak tidak berubah. Jika tanggal aktivitas merupakan hari setelah `last_activity_date`, `current_streak` bertambah satu. Jika terdapat jeda, sistem menggunakan streak freeze bila tersedia. Jika tidak ada freeze, streak dimulai kembali dari 1. Sistem memperbarui `longest_streak`, `total_learning_days`, dan badge milestone.

Perhitungan streak dilakukan di sisi server agar tanggal tidak dapat dimanipulasi dari browser.

## 10. Notifikasi

Pengingat belajar harian, peringatan streak belum aktif, notifikasi milestone, notifikasi tugas direview, dan notifikasi project perlu direvisi. Peserta dapat mengaktifkan atau mematikan notifikasi.

## 11. Teknologi yang Disarankan

- Frontend: React, TypeScript, Tailwind CSS.
- Backend: Supabase.
- Database: PostgreSQL melalui Supabase.
- Authentication: Supabase Auth.
- File storage: Supabase Storage.
- Editor: Markdown editor dengan preview.
- Deployment: Vercel atau platform sejenis.

## 12. Kebutuhan Non-Fungsional

- Responsif di laptop dan ponsel.
- Bahasa utama Indonesia.
- Navigasi mudah untuk pemula.
- Data progres dan streak aman.
- Peserta dan mentor memiliki hak akses berbeda.
- Tersedia backup data dan audit sederhana.

## 13. MVP Versi Pertama

Login, dashboard peserta, roadmap 8 modul, materi singkat, kuis pilihan ganda, praktik jawaban teks, editor Markdown sederhana, penyimpanan progres, streak harian, kalender aktivitas, XP, badge dasar, project akhir, dan review mentor sederhana.

Fitur lanjutan meliputi video, drag and drop tingkat lanjut, streak freeze, papan peringkat, peer review, sertifikat otomatis, integrasi GitHub, serta notifikasi email atau WhatsApp.

## 14. Kriteria Keberhasilan

- Peserta menyelesaikan minimal 80% modul.
- Peserta mampu membuat README dan user guide sederhana.
- Peserta mampu mendokumentasikan endpoint API dasar.
- Peserta memiliki minimal satu project akhir.
- Rata-rata peserta belajar minimal tiga hari per minggu.
- Mentor dapat memantau progres tanpa spreadsheet manual.

## 15. Tahapan Pengembangan

### Fase 1 — Perencanaan
Finalisasi materi, wireframe, aturan penilaian, dan struktur database.

### Fase 2 — MVP
Authentication, dashboard, roadmap, modul, kuis, praktik, progres, dan streak.

### Fase 3 — Project dan Review
Editor Markdown, pengiriman project, dashboard mentor, dan review.

### Fase 4 — Gamifikasi
Badge, streak freeze, notifikasi, dan pengujian bersama peserta.

## 16. Risiko dan Solusi

| Risiko | Solusi |
|---|---|
| Peserta hanya mengejar streak | Nilai tetap berdasarkan kualitas praktik dan project |
| Materi terasa terlalu sulit | Membagi materi menjadi unit kecil dan menyediakan contoh |
| Peserta kehilangan motivasi | Memberikan feedback dan milestone realistis |
| Streak memicu tekanan | Sediakan pengaturan pengingat dan streak freeze |
| Mentor kewalahan melakukan review | Gunakan rubric penilaian dan prioritas review |
| Jawaban dimanipulasi | Validasi tugas penting di server dan simpan riwayat submission |

## 17. Rubric Project Akhir

| Aspek | Bobot |
|---|---:|
| Struktur dokumentasi | 20% |
| Kejelasan bahasa | 20% |
| Akurasi teknis | 25% |
| Kelengkapan contoh | 15% |
| Konsistensi format | 10% |
| Hasil revisi berdasarkan feedback | 10% |

Nilai project tidak boleh hanya bergantung pada jumlah streak atau XP.

## 18. Arah Visual dan UI

Desain aplikasi mengikuti referensi dashboard akademi yang diberikan. Gaya visualnya modern, minimal, terang, lembut, dan berfokus pada kartu informasi yang mudah dipindai.

### 18.1 Palet Warna

| Warna | Kode | Penggunaan |
|---|---|---|
| Orange utama | `#FF6812` | Tombol utama, progress, badge aktif, streak, highlight |
| Cream | `#F1DFD5` | Latar panel, kartu sekunder, area dashboard |
| Putih | `#FFFFFF` | Kartu utama, modal, area konten |
| Abu muda | `#E7E5E4` | Border, divider, kartu nonaktif |
| Abu netral | `#D0CFCB` | Latar alternatif, placeholder, elemen sekunder |
| Abu gelap | `#606169` | Teks sekunder dan metadata |
| Hitam | `#0E0E0F` | Heading, teks utama, ikon utama |

### 18.2 Tipografi

- Font utama: Inter.
- Heading menggunakan bobot regular sampai semibold dengan ukuran besar dan ruang putih yang cukup.
- Body text menggunakan ukuran yang nyaman dibaca.
- Label metadata menggunakan ukuran kecil, warna abu gelap, dan huruf kapital seperlunya.
- Angka progres, streak, dan skor dibuat besar agar mudah terlihat.

### 18.3 Karakter Komponen

- Kartu menggunakan sudut rounded besar.
- Gunakan border tipis dan shadow sangat lembut.
- Tombol utama berwarna orange dengan teks gelap atau putih sesuai kontras.
- Tombol sekunder menggunakan putih atau cream dengan border tipis.
- Ikon ditempatkan di dalam lingkaran putih atau cream.
- Gunakan whitespace luas dan hindari tampilan terlalu padat.
- Animasi dibuat halus, seperti hover, progress fill, dan perubahan status modul.

### 18.4 Struktur Dashboard Peserta

Dashboard utama menggunakan sidebar vertikal di sisi kiri dan area konten utama di sisi kanan.

Sidebar berisi:

- Logo produk.
- Home.
- Roadmap.
- Materi.
- Praktik.
- Project.
- Notifikasi.
- Badge atau Awards.
- Profil dan pengaturan.

Header kanan berisi:

- Countdown atau pengingat aktivitas berikutnya.
- Tombol pencarian.
- Tombol notifikasi dengan badge jumlah notifikasi.
- Avatar peserta.

### 18.5 Kartu Statistik Dashboard

Baris statistik menampilkan:

- Modul selesai, misalnya `6/8`.
- Jumlah aktivitas atau tugas selesai.
- Progress course.
- Nilai rata-rata.
- Streak aktif, misalnya `7 hari`.

Setiap kartu menggunakan label kecil, angka besar, dan keterangan singkat.

### 18.6 Visualisasi Progress

Progress utama menggunakan semi-circular gauge berwarna orange dengan angka persentase besar di tengahnya. Progress modul menggunakan bar atau ring kecil yang konsisten dengan warna orange.

Streak ditampilkan menggunakan kartu khusus dengan:

- Ikon api atau simbol streak.
- Angka streak besar.
- Teks `hari berturut-turut`.
- Perbandingan dengan streak terbaik.
- Tombol menuju kalender aktivitas.

### 18.7 Roadmap dalam UI

Roadmap ditampilkan sebagai kumpulan kartu modul atau block yang tersusun vertikal atau grid.

Setiap block berisi:

- Nomor modul.
- Judul modul.
- Deskripsi singkat.
- Status terkunci, tersedia, berjalan, atau selesai.
- Progress mini.
- XP yang akan diperoleh.
- Tombol membuka modul.

Modul aktif menggunakan aksen orange. Modul terkunci menggunakan abu muda dan ikon gembok. Modul selesai memiliki checkmark dan aksen cream-orange.

### 18.8 Kartu Aktivitas dan Kalender

Area tengah dashboard menampilkan kalender aktivitas. Peserta dapat memilih tanggal untuk melihat materi, kuis, dan tugas yang terkait.

Tanggal dengan aktivitas belajar diberi titik atau aksen orange. Tanggal hari ini diberi lingkaran putih dengan outline orange. Tanggal tanpa aktivitas tetap terlihat dengan warna abu netral.

Di sebelah kalender terdapat kartu aktivitas berikutnya yang menampilkan:

- Label modul.
- Jenis aktivitas.
- Judul aktivitas.
- Waktu atau estimasi durasi.
- Ringkasan singkat.
- Tombol buka aktivitas.

### 18.9 Panel Notifikasi

Notifikasi dibuka melalui modal atau drawer besar dengan latar putih transparan dan sudut rounded.

Kategori notifikasi:

- Semua.
- Belum dibaca.
- Sudah dibaca.
- Diarsipkan.

Setiap item notifikasi memiliki ikon, judul, label modul, waktu, ringkasan, dan tombol aksi. Notifikasi penting memiliki garis aksen orange di sisi kiri.

Contoh notifikasi:

- Aktivitas streak hari ini belum selesai.
- Modul baru telah terbuka.
- Tugas telah diberi nilai.
- Mentor meminta revisi project.
- Badge baru berhasil diperoleh.

### 18.10 Halaman Modul dan Materi

Halaman modul menggunakan layout dua kolom.

Kolom utama berisi judul, progress modul, materi, video atau ilustrasi, contoh dokumentasi, serta aktivitas praktik. Kolom samping berisi daftar lesson, status penyelesaian, estimasi waktu, dan tombol lanjut.

Kartu video atau materi menggunakan thumbnail besar, tombol play, label modul, dan deskripsi singkat.

### 18.11 Halaman Project

Halaman project menggunakan kartu besar untuk:

- Instruksi project.
- Deadline jika digunakan.
- Checklist output.
- Area upload file.
- Editor Markdown.
- Status review.
- Nilai dan feedback mentor.

Area upload mengikuti pola drag-and-drop dengan latar bergaris halus dan ikon upload.

### 18.12 Halaman Mentor

Dashboard mentor menggunakan pola visual yang sama. Bagian utama menampilkan:

- Statistik peserta.
- Progress rata-rata.
- Daftar tugas menunggu review.
- Ranking opsional.
- Grafik streak aktif.
- Daftar peserta dengan status perlu perhatian.

Ranking peserta ditampilkan sebagai list dengan avatar bulat, nama, kelas atau kelompok, XP, dan menu tindakan.

### 18.13 Responsif

- Desktop menggunakan sidebar tetap dan dashboard multi-kolom.
- Tablet mengurangi jumlah kolom dan mengecilkan sidebar.
- Mobile mengubah sidebar menjadi bottom navigation atau drawer.
- Kartu statistik disusun satu kolom pada layar kecil.
- Modal notifikasi memenuhi sebagian besar layar mobile.

### 18.14 Prinsip UX

- Satu layar harus memiliki satu fokus utama.
- Tombol aksi utama selalu mudah ditemukan.
- Status modul harus dapat dipahami tanpa membaca banyak teks.
- Progress dan streak terlihat sejak dashboard dibuka.
- Feedback praktik diberikan segera.
- Empty state selalu memiliki penjelasan dan tindakan berikutnya.
- Warna orange digunakan sebagai penekanan, bukan untuk semua elemen.
