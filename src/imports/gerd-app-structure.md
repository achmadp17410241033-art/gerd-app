Pasien / Masyarakat

Tenaga Kesehatan (Dokter/Perawat)

Petugas Rekam Medis / Admin

Aku susunkan struktur menu + tampilan fitur (interface) untuk masing-masing user agar bisa langsung kamu jadikan dasar desain di Figma.

🟢 1. USER PASIEN / MASYARAKAT
🎯 Tujuan:

Deteksi dini GERD

Mengelola pola makan & obat

Edukasi kesehatan

Melihat riwayat sendiri

📱 Menu Utama (Bottom Navigation – 5 Menu)
1️⃣ Beranda (Dashboard Pasien)

Tampilan:

Header: “Halo, [Nama]”

Card Status:

Hasil terakhir skrining:
✅ Risiko GERD: Rendah / Sedang / Tinggi

Shortcut menu (4 card):

Skrining GERD

Pola Makan

Pengingat Obat

Riwayat

Banner edukasi:

“Kenali GERD dan Pencegahannya”

2️⃣ Skrining GERD (GERD-Q Digital)

Screen 1 – Form Kuesioner:

Judul: Skrining GERD-Q

Pertanyaan pilihan (radio button):

Nyeri ulu hati?

Regurgitasi?

Sulit tidur?

Mual?

Button: Submit

Screen 2 – Hasil Skrining:

Card hasil:

Risiko GERD: Rendah / Sedang / Tinggi

Warna indikator:

Hijau / Kuning / Merah

Rekomendasi:

“Disarankan konsultasi ke dokter”

Button:

Simpan hasil

Lihat riwayat

3️⃣ Manajemen GERD

(Sub menu / tab)

🍽️ Pola Makan

List makanan:

Aman

Pantangan

Button:

Catat makan hari ini

⏰ Pengingat Obat

List jadwal obat

Button:

Tambah pengingat

Form:

Nama obat

Jam minum

Frekuensi

📘 Edukasi GERD

Artikel:

Apa itu GERD?

Faktor risiko

Cara mencegah GERD

Klik → detail artikel

4️⃣ Riwayat

Tab:

Riwayat skrining

Riwayat gejala

Riwayat pola makan

List berdasarkan tanggal

5️⃣ Profil

Data diri:

Nama

Umur

Jenis kelamin

Button:

Edit profil

Logout

🔵 2. USER TENAGA KESEHATAN (Dokter / Perawat)
🎯 Tujuan:

Monitoring pasien

Melihat hasil skrining

Memberi rekomendasi

Evaluasi perkembangan pasien

💻 Menu Utama (Sidebar / Bottom Nav)
1️⃣ Dashboard Dokter

Tampilan:

Jumlah pasien GERD

Jumlah skrining hari ini

Grafik risiko pasien (rendah/sedang/tinggi)

2️⃣ Data Pasien

List pasien:

Nama

Umur

Status GERD

Klik pasien → Detail pasien

Detail Pasien:

Biodata

Hasil skrining GERD-Q

Riwayat gejala

Grafik perkembangan

3️⃣ Hasil Skrining Pasien

Tabel:

Nama pasien

Tanggal

Risiko GERD

Filter:

Rendah / Sedang / Tinggi

4️⃣ Rekomendasi & Catatan Medis

Form:

Catatan dokter

Saran pola makan

Saran obat

Button:

Simpan rekomendasi

5️⃣ Profil Dokter

Nama

Spesialis

Logout

🟠 3. USER PETUGAS REKAM MEDIS / ADMIN
🎯 Tujuan:

Kelola data

Kelola user

Keamanan sistem

Laporan

🗂️ Menu Utama Admin
1️⃣ Dashboard Admin

Total user:

Pasien

Dokter

Total data skrining

Grafik aktivitas sistem

2️⃣ Manajemen Data Pasien

Tambah pasien

Edit data pasien

Hapus data pasien

Cari pasien

3️⃣ Manajemen User

Kelola akun:

Pasien

Dokter

Admin

Reset password

Aktif/nonaktif akun

4️⃣ Laporan & Rekap Data

Laporan:

Jumlah pasien GERD

Hasil skrining bulanan

Export:

PDF / Excel

5️⃣ Keamanan & Sistem

Backup data

Hak akses user

Log aktivitas

6️⃣ Profil Admin

Data diri

Logout

📐 Jumlah Halaman (Frame) di Figma (Rekomendasi)

Pasien (7–9 frame):

Login

Register

Dashboard pasien

Skrining GERD

Hasil skrining

Manajemen GERD

Riwayat

Edukasi

Profil

Tenaga kesehatan (5–6 frame):

Dashboard dokter

Data pasien

Detail pasien

Hasil skrining

Rekomendasi

Profil

Admin (5–6 frame):

Dashboard admin

Manajemen pasien

Manajemen user

Laporan

Keamanan sistem

Profil

🧠 Ringkasan Singkat (bisa kamu pakai di laporan)

Sistem GerdMobile memiliki tiga jenis pengguna, yaitu pasien, tenaga kesehatan, dan petugas rekam medis (admin). Pasien menggunakan aplikasi untuk melakukan skrining GERD-Q, mengelola pola makan dan pengingat obat, serta melihat riwayat kesehatan. Tenaga kesehatan menggunakan sistem untuk memantau hasil skrining pasien, memberikan rekomendasi medis, dan mengevaluasi perkembangan pasien. Petugas rekam medis berperan dalam pengelolaan data pasien, manajemen pengguna, serta penyusunan laporan dan keamanan sistem.