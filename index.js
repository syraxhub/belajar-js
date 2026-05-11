const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data", "data.json");

// Middleware
app.use(express.json()); // Parse JSON dari request body
app.use(express.static("public")); // Serve file statis dari folder public

// Helper: baca data dari JSON file
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const content = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(content || "[]");
}

// Helper: tulis data ke JSON file
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API: GET semua data
app.get("/api/data", (req, res) => {
  const data = readData();
  res.json(data);
});

// API: POST tambah data baru
app.post("/api/data", (req, res) => {
  const { vendor, material, price } = req.body;

  // Validasi
  if (!vendor || !material || !price) {
    return res.status(400).json({ error: "Semua field harus diisi" });
  }

  // Baca data existing
  const data = readData();

  // Tambah data baru
  data.push({ vendor, material, price });

  // Tulis ke file
  writeData(data);

  res.status(201).json({ message: "Data berhasil ditambahkan" });
});

// API: DELETE hapus data
app.delete("/api/data/:index", (req, res) => {
  const index = parseInt(req.params.index);

  // Baca data
  const data = readData();

  // Validasi index
  if (index < 0 || index >= data.length) {
    return res.status(404).json({ error: "Data tidak ditemukan" });
  }

  // Hapus data
  data.splice(index, 1);

  // Tulis ke file
  writeData(data);

  res.json({ message: "Data berhasil dihapus" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running di http://localhost:${PORT}`);
});
