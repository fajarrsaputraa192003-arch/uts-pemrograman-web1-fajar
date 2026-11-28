// Data Dummy Informasi Layanan Perusahaan (PT Fajar Digital Kreatif)
const dataLayanan = [
  {
    id: 1,
    judul: "Pengembangan Website Korporat",
    kategori: "Web Development",
    harga: "Rp 4.500.000",
    estimasi: "14 Hari Kerja",
    gambar: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Pembuatan website profil perusahaan modern, responsif, dan ramah mesin pencari (SEO).",
    deskripsi: "Layanan pembuatan website profesional untuk meningkatkan kredibilitas bisnis Anda. Dilengkapi desain responsif di semua perangkat, integrasi formulir kontak, optimasi kecepatan loading, serta panel admin yang mudah digunakan."
  },
  {
    id: 2,
    judul: "Aplikasi Mobile Android & iOS",
    kategori: "Mobile App",
    harga: "Rp 12.000.000",
    estimasi: "30 Hari Kerja",
    gambar: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Solusi aplikasi mobile lintas platform dengan performa tinggi dan tampilan antarmuka intuitif.",
    deskripsi: "Kami merancang dan membangun aplikasi mobile berbasis Android dan iOS sesuai kebutuhan operasional perusahaan maupun layanan pelanggan. Termasuk integrasi REST API, notifikasi push, dan pendampingan rilis ke Play Store."
  },
  {
    id: 3,
    judul: "Desain UI/UX & Prototyping",
    kategori: "UI/UX Design",
    harga: "Rp 3.000.000",
    estimasi: "7 Hari Kerja",
    gambar: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Perancangan pengalaman pengguna dan antarmuka aplikasi yang modern menggunakan Figma.",
    deskripsi: "Riset kebutuhan pengguna, pembuatan wireframe, design system, hingga interactive prototype menggunakan Figma sebelum masuk ke tahap pengembangan kode sehingga meminimalkan revisi."
  },
  {
    id: 4,
    judul: "Sistem Informasi & API Backend",
    kategori: "Enterprise System",
    harga: "Rp 8.500.000",
    estimasi: "21 Hari Kerja",
    gambar: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Pembangunan RESTful API aman dan terstruktur untuk integrasi data internal perusahaan.",
    deskripsi: "Arsitektur backend modern untuk manajemen inventaris, kepegawaian, maupun transaksi bisnis dengan keamanan autentikasi token, dokumentasi endpoint lengkap, dan performa tinggi."
  }
];

// 1. Render Daftar Layanan di Halaman Utama (index.html)
function renderHalamanUtama() {
  const container = document.getElementById("daftar-layanan");
  if (!container) return;

  container.innerHTML = dataLayanan.map(item => `
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="card h-100 shadow-sm border-0">
        <img src="${item.gambar}" class="card-img-top" alt="${item.judul}" style="height: 180px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <span class="badge bg-primary mb-2 align-self-start">${item.kategori}</span>
          <h5 class="card-title fw-bold">${item.judul}</h5>
          <p class="card-text text-muted small flex-grow-1">${item.ringkasan}</p>
          <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
            <span class="fw-bold text-primary">${item.harga}</span>
            <a href="detail.html?id=${item.id}" class="btn btn-sm btn-outline-primary">Detail Info</a>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// 2. Render Detail Informasi Berdasarkan Pilihan di Halaman Utama (detail.html)
function renderHalamanDetail() {
  const detailContainer = document.getElementById("detail-konten");
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const idDipilih = parseInt(params.get("id"));
  const layanan = dataLayanan.find(item => item.id === idDipilih);

  if (layanan) {
    detailContainer.innerHTML = `
      <div class="row g-4 align-items-center">
        <div class="col-md-6">
          <img src="${layanan.gambar}" class="img-fluid rounded shadow" alt="${layanan.judul}">
        </div>
        <div class="col-md-6">
          <span class="badge bg-primary fs-6 mb-2">${layanan.kategori}</span>
          <h2 class="fw-bold mb-3">${layanan.judul}</h2>
          <h4 class="text-primary fw-bold mb-3">${layanan.harga}</h4>
          <p class="text-muted mb-4">${layanan.deskripsi}</p>
          <ul class="list-group mb-4">
            <li class="list-group-item"><strong>Estimasi Pengerjaan:</strong> ${layanan.estimasi}</li>
            <li class="list-group-item"><strong>Penanggung Jawab:</strong> Fajar Saputra (Lead Developer)</li>
            <li class="list-group-item"><strong>Status Layanan:</strong> Tersedia</li>
          </ul>
          <a href="index.html" class="btn btn-secondary me-2">Kembali ke Beranda</a>
          <a href="login.html" class="btn btn-primary">Kelola Layanan (Admin)</a>
        </div>
      </div>
    `;
  } else {
    detailContainer.innerHTML = `
      <div class="alert alert-warning text-center">
        <h4>Informasi tidak ditemukan!</h4>
        <p>Silakan pilih salah satu layanan dari Halaman Utama terlebih dahulu.</p>
        <a href="index.html" class="btn btn-primary">Ke Halaman Utama</a>
      </div>
    `;
  }
}

// 3. Fungsi Validasi Login dengan Percabangan IF (login.html)
function validasiLogin(event) {
  event.preventDefault();

  const usernameInput = document.getElementById("username").value.trim();
  const passwordInput = document.getElementById("password").value.trim();
  const alertBox = document.getElementById("login-alert");

  // Ambil akun yang didaftarkan lewat halaman register (jika ada)
  const registeredUser = localStorage.getItem("user_fajar");
  const registeredPass = localStorage.getItem("pass_fajar");

  // Struktur Percabangan IF untuk Validasi Login
  if (
    (usernameInput === "admin" && passwordInput === "admin123") ||
    (usernameInput === "242011009" && passwordInput === "fajar123") ||
    (registeredUser && usernameInput === registeredUser && passwordInput === registeredPass)
  ) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("activeUser", usernameInput);
    alert("Login Berhasil! Selamat datang, " + usernameInput);
    window.location.href = "dashboard.html";
  } else {
    alertBox.classList.remove("d-none");
    alertBox.textContent = "Login Gagal! Username atau Password salah. (Gunakan: admin / admin123)";
  }
}

// 4. Fungsi Registrasi Sederhana (register.html)
function prosesRegistrasi(event) {
  event.preventDefault();
  const nama = document.getElementById("reg-nama").value.trim();
  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (nama && username && password) {
    localStorage.setItem("user_fajar", username);
    localStorage.setItem("pass_fajar", password);
    alert("Registrasi berhasil untuk " + nama + "! Silakan login menggunakan akun Anda.");
    window.location.href = "login.html";
  }
}

// 5. Render Tabel di Halaman Menu Utama (dashboard.html)
function renderDashboard() {
  const tabelBody = document.getElementById("tabel-dashboard");
  if (!tabelBody) return;

  const userDisplay = document.getElementById("nama-admin");
  if (userDisplay) {
    userDisplay.textContent = localStorage.getItem("activeUser") || "Fajar Saputra";
  }

  tabelBody.innerHTML = dataLayanan.map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td class="fw-semibold">${item.judul}</td>
      <td><span class="badge bg-info text-dark">${item.kategori}</span></td>
      <td>${item.harga}</td>
      <td>${item.estimasi}</td>
      <td>
        <a href="detail.html?id=${item.id}" class="btn btn-sm btn-primary">Lihat</a>
      </td>
    </tr>
  `).join("");
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}

// Jalankan fungsi otomatis sesuai halaman yang dibuka
document.addEventListener("DOMContentLoaded", () => {
  renderHalamanUtama();
  renderHalamanDetail();
  renderDashboard();
});