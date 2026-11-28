const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Data Dummy Awal (Sesuai dengan Project 1)
let layananList = [
  {
    id: 1,
    judul: "Pengembangan Website Korporat",
    kategori: "Web Development",
    harga: "Rp 4.500.000",
    estimasi: "14 Hari Kerja",
    ringkasan: "Pembuatan website profil perusahaan modern, responsif, dan ramah SEO."
  },
  {
    id: 2,
    judul: "Aplikasi Mobile Android & iOS",
    kategori: "Mobile App",
    harga: "Rp 12.000.000",
    estimasi: "30 Hari Kerja",
    ringkasan: "Solusi aplikasi mobile lintas platform dengan performa tinggi."
  },
  {
    id: 3,
    judul: "Desain UI/UX & Prototyping",
    kategori: "UI/UX Design",
    harga: "Rp 3.000.000",
    estimasi: "7 Hari Kerja",
    ringkasan: "Perancangan pengalaman pengguna dan antarmuka aplikasi menggunakan Figma."
  },
  {
    id: 4,
    judul: "Sistem Informasi & API Backend",
    kategori: "Enterprise System",
    harga: "Rp 8.500.000",
    estimasi: "21 Hari Kerja",
    ringkasan: "Pembangunan RESTful API aman dan terstruktur untuk integrasi data."
  }
];

// Endpoint Root
app.get("/", (req, res) => {
  res.json({
    message: "Selamat datang di REST API PT Fajar Digital Kreatif",
    author: "242011009_Fajar Saputra_TIF RP 24 F"
  });
});

// 1. READ ALL (GET) - Menampilkan semua data layanan
app.get("/api/layanan", (req, res) => {
  res.status(200).json({
    status: "success",
    total: layananList.length,
    data: layananList
  });
});

// 2. READ BY ID (GET) - Menampilkan detail 1 layanan
app.get("/api/layanan/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = layananList.find(l => l.id === id);

  if (!item) {
    return res.status(404).json({ status: "error", message: "Layanan tidak ditemukan" });
  }
  res.status(200).json({ status: "success", data: item });
});

// 3. CREATE (POST) - Menambah layanan baru
app.post("/api/layanan", (req, res) => {
  const { judul, kategori, harga, estimasi, ringkasan } = req.body;

  if (!judul || !kategori || !harga) {
    return res.status(400).json({
      status: "error",
      message: "Field judul, kategori, dan harga wajib diisi!"
    });
  }

  const newId = layananList.length > 0 ? layananList[layananList.length - 1].id + 1 : 1;
  const newItem = {
    id: newId,
    judul,
    kategori,
    harga,
    estimasi: estimasi || "10 Hari Kerja",
    ringkasan: ringkasan || "Layanan baru dari PT Fajar Digital Kreatif"
  };

  layananList.push(newItem);
  res.status(201).json({
    status: "success",
    message: "Data layanan berhasil ditambahkan",
    data: newItem
  });
});

// 4. UPDATE (PUT) - Mengubah data layanan berdasarkan ID
app.put("/api/layanan/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = layananList.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Layanan tidak ditemukan" });
  }

  const { judul, kategori, harga, estimasi, ringkasan } = req.body;
  layananList[index] = {
    ...layananList[index],
    judul: judul || layananList[index].judul,
    kategori: kategori || layananList[index].kategori,
    harga: harga || layananList[index].harga,
    estimasi: estimasi || layananList[index].estimasi,
    ringkasan: ringkasan || layananList[index].ringkasan
  };

  res.status(200).json({
    status: "success",
    message: "Data layanan berhasil diperbarui",
    data: layananList[index]
  });
});

// 5. DELETE (DELETE) - Menghapus layanan berdasarkan ID
app.delete("/api/layanan/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = layananList.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Layanan tidak ditemukan" });
  }

  const deleted = layananList.splice(index, 1);
  res.status(200).json({
    status: "success",
    message: "Data layanan berhasil dihapus",
    data: deleted[0]
  });
});

app.listen(PORT, () => {
  console.log(`Server CRUD API berjalan di http://localhost:${PORT}`);
});