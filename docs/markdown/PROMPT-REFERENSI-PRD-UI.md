# Prompt Referensi PRD dan UI

Gunakan seluruh file yang tersedia di folder `docs` sebagai sumber referensi utama untuk mengembangkan aplikasi ini.

## File yang wajib dibaca

1. `docs/PRD-Roadmap-Technical-Writer-Interaktif.md`
2. Seluruh gambar referensi UI yang berada di folder `docs`
3. File tambahan lain yang memiliki hubungan dengan desain, fitur, atau alur aplikasi

## Prompt

Bertindak sebagai **senior product designer, UI/UX designer, dan frontend engineer**. Buat aplikasi web berdasarkan PRD dan gambar referensi UI yang tersedia di folder `docs`.

Sebelum membuat desain atau kode, baca dan pahami seluruh isi file berikut:

- `docs/PRD-Roadmap-Technical-Writer-Interaktif.md`
- Semua file gambar UI di dalam `docs`

Jadikan PRD sebagai sumber utama untuk fitur, alur pengguna, struktur halaman, sistem pembelajaran, sistem streak, role pengguna, dan kebutuhan data. Jadikan gambar UI sebagai referensi utama untuk visual, layout, komposisi kartu, bentuk navigasi, jarak antar elemen, tipografi, warna, border radius, ikon, progress indicator, kalender, panel notifikasi, dan gaya dashboard.

Jangan menyalin teks atau konten contoh dari gambar. Ambil prinsip desain visualnya dan sesuaikan seluruh konten dengan aplikasi pembelajaran Technical Writer.

## Arah Visual yang harus diikuti

Gunakan gaya visual modern, minimal, terang, lembut, dan elegan seperti dashboard akademi pada gambar referensi.

Gunakan palet berikut:

- Orange utama: `#FF6812`
- Cream: `#F1DFD5`
- Putih: `#FFFFFF`
- Abu muda: `#E7E5E4`
- Abu netral: `#D0CFCB`
- Abu gelap: `#606169`
- Hitam: `#0E0E0F`

Gunakan font **Inter**. Gunakan kartu dengan rounded corner besar, border tipis, shadow lembut, whitespace luas, dan ikon dalam lingkaran. Gunakan warna orange hanya sebagai aksen utama untuk tombol, progress, status aktif, streak, badge, dan highlight.

## Halaman yang harus dibuat

- Landing page
- Login dan registrasi
- Onboarding peserta
- Dashboard peserta
- Roadmap pembelajaran
- Detail modul dan lesson
- Halaman kuis
- Halaman praktik interaktif
- Editor Markdown
- Kalender aktivitas dan streak
- Halaman badge dan profil
- Halaman project akhir
- Dashboard mentor
- Halaman review tugas
- Pengaturan notifikasi

## Dashboard peserta

Buat dashboard dengan sidebar vertikal, header berisi pencarian, notifikasi, dan avatar, lalu area konten utama yang menampilkan:

- Statistik modul selesai
- Course progress
- Nilai rata-rata
- Streak aktif
- Semi-circular progress gauge
- Kalender aktivitas
- Aktivitas berikutnya
- Daftar modul atau block
- Project yang sedang berjalan
- Notifikasi penting

Streak harus terlihat jelas di dashboard. Tampilkan angka hari berturut-turut, streak terbaik, total hari belajar, status aktivitas hari ini, kalender aktivitas, dan milestone badge.

## Interaksi yang harus tersedia

- Klik kartu modul untuk membuka detail modul.
- Modul terkunci tidak dapat dibuka sebelum prasyarat selesai.
- Progress berubah setelah materi, kuis, atau praktik diselesaikan.
- Streak bertambah hanya setelah aktivitas belajar berhasil diselesaikan.
- Aktivitas berulang pada tanggal yang sama tidak menambah streak dua kali.
- Notifikasi memiliki status belum dibaca, sudah dibaca, dan diarsipkan.
- Kuis memberikan feedback setelah jawaban dikirim.
- Editor Markdown memiliki preview langsung.
- Peserta dapat mengirim project untuk direview mentor.
- Mentor dapat memberi nilai, komentar, dan status revisi.

## Ketentuan implementasi

- Gunakan struktur komponen yang rapi dan mudah dikembangkan.
- Gunakan data mock terlebih dahulu apabila backend belum tersedia.
- Jangan menghilangkan fitur penting yang tercantum di PRD.
- Jangan menggunakan lorem ipsum untuk konten utama. Gunakan konten realistis tentang technical writing.
- Pastikan desain responsif untuk desktop, tablet, dan mobile.
- Pastikan kontras teks dan tombol tetap mudah dibaca.
- Gunakan ikon yang konsisten.
- Tambahkan empty state, loading state, error state, dan locked state.
- Gunakan bahasa Indonesia untuk label dan konten antarmuka.

## Hasil yang diharapkan

Hasil akhir harus terasa seperti platform belajar premium, bukan dashboard admin biasa. UI harus memiliki hierarki visual yang jelas, nyaman digunakan oleh pemula, dan mengikuti karakter desain dari gambar referensi tanpa menyalin identitas produk lain.

Sebelum menyelesaikan implementasi, lakukan checklist berikut:

- Apakah semua fitur utama di PRD sudah terwakili?
- Apakah warna dan tipografi mengikuti referensi?
- Apakah dashboard menampilkan progress dan streak dengan jelas?
- Apakah alur belajar dan praktik dapat dilakukan langsung?
- Apakah tampilan mobile tetap nyaman digunakan?
- Apakah komponen memiliki state aktif, selesai, terkunci, kosong, loading, dan error?
