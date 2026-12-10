---
name: PT Media Teknologi Celebes / Aerasea
description: Profil perusahaan dan konsultasi Aquanotes
colors:
  ink: "#101F47"
  text: "#455676"
  blue: "#064BC3"
  deep: "#08328D"
  cyan: "#08B5E8"
  amber: "#FFAE31"
  paper: "#FFFFFF"
  wash: "#F1F8FE"
  pale: "#E6F2FC"
  line: "#CCDDEF"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.038em"
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.65
rounded:
  control: "11px"
  panel: "16px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "50px"
    padding: "9px 19px"
---

# Overview

Foto lapangan berganti di sisi kanan hero. Teks dan aksi utama tetap di bidang biru tua. Parameter pemantauan berada dalam satu panel di bawah hero, dengan ikon dan nama lengkap tiap parameter. Lanjutkan dengan perbandingan SPOT dan Continuous, alur kerja beserta tampilan aplikasi, harga, dokumentasi, profil, konsultasi, dan kontak.

## Colors

Gunakan brosur Aquanotes sebagai sumber warna. Biru utama menandai aksi dan tautan. Biru tua membingkai foto pembuka, panel parameter, alur pemantauan, pemutar video, dan konsultasi. Sian dan amber menandai detail visual. Ikuti token yang dipakai di `app/globals.css`.

## Typography

Gunakan Plus Jakarta Sans lokal. Pertahankan kontras minimal 4,5:1 untuk teks biasa.

## Layout

Lebar konten maksimal 1248 px dengan gutter fluida mulai 20 px. Perbandingan produk dan formulir ditumpuk pada layar sempit.

## Components

Aksi utama berbentuk tombol biru. Tautan sekunder memakai ikon serta perubahan warna latar saat hover dan fokus. Unduhan brosur memakai tombol berbingkai.

Foto bergerak sedikit mengikuti scroll saat masuk ke viewport. Pergantian foto SPOT memakai transisi singkat. Dokumentasi lapangan tampil selebar layar sebagai video HTML5 dari foto Aerasea. Putar tanpa suara saat masuk viewport dan jeda saat keluar layar. Saat pengurangan gerak aktif, tampilkan foto tambak dengan kontrol putar.

Berita dan riset memakai tata letak editorial dengan satu liputan utama dan deretan judul sumber. Cantumkan tanggal jika tersedia. Judul dan gambar membuka sumber asli.

Konsultasi ditampilkan di halaman dan dapat dijalankan dengan keyboard. Tampilkan langkah, opsi kembali, rekomendasi awal, dan aksi WhatsApp. Harga berasal dari tabel brosur dengan keterangan konfirmasi tim. Selalu gunakan isi dokumentasi yang dapat ditelusuri.

Foto udara untuk latar tampilan aplikasi oleh Aleksandr Galichkin, dipotong ke 8:5 pada 1280 × 800 px. [Sumber foto di Unsplash](https://unsplash.com/photos/aerial-view-of-aquaculture-ponds-surrounded-by-greenery-v8k_Q4ZjdpY)
