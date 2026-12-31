const modules = [
  ["01", "Mengenal Technical Writer", "4 lesson · 30 menit", "Selesai"],
  ["02", "Dasar Dokumentasi", "5 lesson · 45 menit", "Selesai"],
  ["03", "Membuat User Guide", "6 lesson · 1 jam", "Sedang berjalan"],
  ["04", "Markdown dan GitHub", "5 lesson · 40 menit", "Tersedia"],
  ["05", "Dokumentasi API", "7 lesson · 1 jam", "Terkunci"],
  ["06", "Troubleshooting", "4 lesson · 35 menit", "Terkunci"],
];
const view = document.querySelector("#view");
function moduleHTML(m) {
  return `<div class="module ${m[3] === "Terkunci" ? "locked" : ""}" data-go="${m[3] === "Terkunci" ? "locked" : "practice"}"><div class="module-num">${m[0]}</div><div class="module-info"><strong>${m[1]}</strong><small>${m[2]}</small></div><span class="module-status ${m[3] === "Terkunci" ? "lock" : ""}">${m[3] === "Terkunci" ? "🔒" : m[3]}</span></div>`;
}
function dashboard() {
  view.innerHTML = `<div class="page-head"><div><span class="date-label">RABU, 12 JUNI 2024</span><h1>Selamat pagi, Nadya ✦</h1><p>Lanjutkan perjalananmu menjadi technical writer yang andal.</p></div><span class="link" id="continueBtn">Lanjutkan belajar →</span></div><section class="stats"><div class="stat-card"><small>Modul selesai</small><strong>3 <em>+1 minggu ini</em></strong><span class="stat-icon">◈</span></div><div class="stat-card"><small>Course progress</small><strong>42%</strong><span class="stat-icon">◒</span></div><div class="stat-card"><small>Nilai rata-rata</small><strong>92 <em>↑ 4.2%</em></strong><span class="stat-icon">✦</span></div><div class="stat-card"><small>Streak aktif</small><strong>7 <small>hari</small></strong><span class="stat-icon">♨</span></div></section><section class="dashboard-grid"><div class="card progress-card"><div class="card-title"><h2>Progress belajarmu</h2><span class="link">Detail progress →</span></div><div class="progress-body"><div class="gauge"><div class="gauge-label">42<small>%</small></div></div><div class="progress-list"><p>3 dari 8 modul telah selesai</p><div class="bar"><span style="width:42%"></span></div><p>Target minggu ini <b>2 / 3 aktivitas</b></p><div class="bar"><span style="width:66%"></span></div><p>XP terkumpul <b>1.240 XP</b></p><div class="bar"><span style="width:74%"></span></div></div></div></div><div class="card streak-card"><div class="card-title"><h2>Streak belajarmu 🔥</h2><span>...</span></div><div class="streak-number">7</div><p>hari berturut-turut. Pertahankan konsistensimu!</p><div class="streak-meta"><div><small>Streak terbaik</small><strong>12 hari</strong></div><div><small>Total hari belajar</small><strong>28 hari</strong></div></div></div></section><section class="bottom-grid"><div class="card"><div class="card-title"><h2>Roadmap pembelajaran</h2><span class="link" data-go="roadmap">Lihat semua →</span></div><div class="modules">${modules.slice(0, 4).map(moduleHTML).join("")}</div></div><div class="card"><div class="card-title"><h2>Aktivitas belajarmu</h2><span class="link">Juni 2024⌄</span></div><div class="calendar">${["S", "S", "R", "K", "J", "S", "M"].map((x) => `<div class="calendar-head">${x}</div>`).join("")}${Array.from({ length: 28 }, (_, i) => `<div class="day ${[2, 3, 5, 8, 9, 10, 11, 12, 16, 18].includes(i + 1) ? "done" : ""} ${i + 1 === 12 ? "today" : ""}">${i + 1}</div>`).join("")}</div><div class="next-activity"><div class="play">▶</div><div><small>AKTIVITAS BERIKUTNYA · 15 MENIT</small><strong>Susun langkah user guide</strong></div><span class="link">→</span></div></div></section>`;
  bind();
}
function generic(title, desc, content) {
  view.innerHTML = `<div class="page-head"><div><span class="date-label">WRITEWISE ACADEMY</span><h1>${title}</h1><p>${desc}</p></div></div><div class="card" style="min-height:360px">${content}</div>`;
  bind();
}
function bind() {
  document
    .querySelectorAll("[data-go]")
    .forEach(
      (x) =>
        (x.onclick = () =>
          x.dataset.go === "locked"
            ? toast("Selesaikan modul sebelumnya terlebih dahulu")
            : route(x.dataset.go)),
    );
  document
    .querySelector("#continueBtn")
    ?.addEventListener("click", () => route("practice"));
}
function toast(t) {
  const el = document.querySelector("#toast");
  el.textContent = t;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}
function route(name) {
  document
    .querySelectorAll(".nav-item")
    .forEach((x) => x.classList.toggle("active", x.dataset.view === name));
  if (name === "dashboard") return dashboard();
  if (name === "roadmap")
    return generic(
      "Roadmap pembelajaran",
      "Ikuti jalur belajar yang telah disusun untuk membangun fondasi technical writing.",
      `<div class="modules">${modules.map(moduleHTML).join("")}</div>`,
    );
  if (name === "practice")
    return generic(
      "Praktik interaktif",
      "Asah kemampuanmu lewat latihan singkat dengan feedback langsung.",
      `<h2 style="font-family:'Space Grotesk'">Susun langkah user guide</h2><p>Urutkan langkah berikut agar pengguna baru dapat masuk ke dashboard dengan benar.</p><div class="module"><div class="module-num">1</div><div class="module-info"><strong>Buka halaman login</strong><small>Langkah pertama</small></div></div><div class="module"><div class="module-num">2</div><div class="module-info"><strong>Masukkan email dan kata sandi</strong><small>Langkah kedua</small></div></div><button class="link" onclick="toast('Jawaban tersimpan, bagus!')">Kirim jawaban →</button>`,
    );
  if (name === "project")
    return generic(
      "Project akhir",
      "Buat dokumentasi lengkap untuk project pilihanmu.",
      `<h2 style="font-family:'Space Grotesk'">Dokumentasi aplikasi absensi</h2><p>Lengkapi README, user guide, dan troubleshooting guide untuk project-mu.</p><div class="bar"><span style="width:58%"></span></div><p>Checklist selesai 3 dari 5</p>`,
    );
  if (name === "notifications")
    return generic(
      "Notifikasi",
      "Tetap terhubung dengan progres dan feedback terbaru.",
      `<div class="module"><div class="module-num">!</div><div class="module-info"><strong>Streak hari ini belum selesai</strong><small>Selesaikan satu aktivitas sebelum pukul 23.59</small></div></div><div class="module"><div class="module-num">✓</div><div class="module-info"><strong>Feedback mentor tersedia</strong><small>Project user guide telah direview</small></div></div>`,
    );
  return generic(
    name === "badges" ? "Badge & awards" : "Pengaturan",
    "Kelola pengalaman belajar dan preferensimu.",
    `<h2 style="font-family:'Space Grotesk'">${name === "badges" ? "Koleksi badge" : "Preferensi akun"}</h2><p>Fitur ini siap dikembangkan pada tahap berikutnya.</p>`,
  );
}
document.querySelector("#main-nav").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-view]");
  if (btn) route(btn.dataset.view);
});
document.querySelector("#notifyBtn").onclick = () => route("notifications");
dashboard();
