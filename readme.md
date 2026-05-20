````md
# POS TOKO DIMAS

Aplikasi POS (Point of Sale) sederhana berbasis HTML, CSS, dan JavaScript yang responsive untuk Android, tablet, dan desktop.

Aplikasi ini mendukung:
- Keranjang belanja
- Perhitungan pembayaran & kembalian
- Cetak struk Bluetooth menggunakan RawBT
- Penyimpanan transaksi ke Google Sheets
- Responsive di semua device

---

# Fitur

## ✅ Kasir POS
- Tambah produk ke keranjang
- Qty otomatis
- Tombol tambah & kurang produk
- Hitung total otomatis

## ✅ Pembayaran
- Input uang bayar
- Hitung kembalian otomatis
- Validasi pembayaran kurang

## ✅ Cetak Struk
- Support printer thermal Bluetooth
- Menggunakan aplikasi RawBT Android
- Format ESC/POS
- Struk rapi seperti minimarket

## ✅ Google Sheets Integration
- Simpan transaksi otomatis
- Simpan detail item transaksi
- Cocok untuk laporan penjualan

## ✅ Responsive
- Android
- Tablet
- Laptop/Desktop

---

# Teknologi

- HTML5
- CSS3
- JavaScript Vanilla
- Google Apps Script
- Google Sheets
- RawBT

---

# Struktur Project

```bash
project-pos/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── logo.png
│   └── icon.png
│
└── README.md
````

---

# Cara Menjalankan

## 1. Clone / Download Project

```bash
git clone https://github.com/username/project-pos.git
```

atau download ZIP.

---

## 2. Jalankan Local Server

Disarankan menggunakan:

* VS Code
* Extension Live Server

Klik:

```bash
Go Live
```

---

## 3. Buka di Android

Pastikan:

* HP dan laptop satu WiFi

Buka:

```bash
http://IP-LAPTOP:5500
```

Contoh:

```bash
http://192.168.1.5:5500
```

---

# Cara Cetak Struk

## Requirement

### Android

Install aplikasi:

* RawBT

### Printer

Support printer thermal Bluetooth ESC/POS.

Contoh:

* MP-58A1

---

## Setting RawBT

Masuk ke:

```bash
Settings
→ Printer
→ Device specific settings
```

Atur:

```bash
Print mode : ESC/POS
Code page  : CP437
Font size  : Normal
Typeface   : Font A
```

Disarankan:

```bash
Density / Darkness : 15 - 20
```

---

# Integrasi Google Sheets

## Sheet yang Dibutuhkan

### TRANSAKSI

| ID | Tanggal | Total | Bayar | Kembalian |
| -- | ------- | ----- | ----- | --------- |

---

### DETAIL

| ID Transaksi | Produk | Qty | Harga | Subtotal |
| ------------ | ------ | --- | ----- | -------- |

---

# Deploy Google Apps Script

## Langkah

```bash
Extensions
→ Apps Script
```

Deploy:

```bash
Deploy
→ New Deployment
→ Web App
```

Setting:

```bash
Execute as : Me
Who has access : Anyone
```

---

# Deploy Website

Bisa menggunakan:

* Netlify
* Vercel
* GitHub Pages

---

# Roadmap

## Planned Features

* Login kasir
* Dashboard penjualan
* Manajemen stok
* Multi device
* APK Android
* Mode offline
* Pencarian produk
* Kategori produk

---

# Screenshot

Tambahkan screenshot aplikasi di folder:

```bash
/assets
```

---

# License

Free for personal and educational use.

---

# Author

TOKO DIMAS POS

Built with ❤️ using HTML, CSS, and JavaScript.

```
```
