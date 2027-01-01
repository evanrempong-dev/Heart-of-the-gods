# Asorune — M3 Desa Pemain Hidup (online)

Fantasy real life MMO app. GDD/PRD: `../heart-of-the-gods/GDD-PRD-ASORUNE-v13-MUSIM-TOKO.md`
Palet warna & rasa UI mengikuti Hearthlight (MIT, © 2026 the Hearthlight authors — lihat `../hearthlight-dupe/LICENSE`); kode Asorune ditulis baru, aset prosedural. Original/dupe Hearthlight tidak disentuh.

## Jalan
```
node server.mjs        # http://localhost:8787
node test.mjs          # tes M1+M2+M3 terisolasi (data temp): 64 PASS
```
Tanpa dependency. Data: `data/players.json` + `data/world.json` (save atomik).
Kontrol: WASD/panah/joystick jalan, **E** interaksi, **Q**/tombol Tanda Skill, Enter chat.

## M1 (tetap jalan)
Login nama + 16 role, Desa Awal, multiplayer realtime (SSE) + chat gelembung,
NPC warga, jam WIB 1:1 siang/senja/malam + lampu, 4 musim (14 hari nyata/musim),
tubuh manusia (HP/lapar/haus/ngantuk), mancing + menjala, jual ikan,
persembahan Altar Dewa → blessed, anti-teleport, save progres.

## M2 yang baru jalan
- **Adventurer Guild**: daftar, Rank F→S dari poin, papan quest kebutuhan warga
  (antar ikan/panen, usir slime), bayaran escrow guild.
- **Merchant Guild**: daftar, tingkat Magang→Saudagar Agung, papan pesanan barang
  (penginapan/klinik/pasar), escrow, gudang titipan ikan.
- **Papan Lowongan**: buka lowongan tarif ditentukan sendiri (escrow), pemain lain
  mengambil, konfirmasi → pekerja dibayar; rekrut pekerja NPC (tarif sendiri,
  ikut rombongan, +5 damage, kerja bareng kumpulkan bahan).
- **Tanda Skill**: ikon skill tiap role (tombol + Q), 6 elemen awal
  Api/Air/Tanah/Angin/Alam/Cahaya, mana + cooldown + level naik karena dipakai.
  Petani Semburan Air, Pandai Besi Pukulan Api, Tabib Cahaya Sembuh, dst.
- **Monster berkeliaran**: 5 Slime Hutan di selatan, wander server-side,
  menyerang pemain dekat, kalah → bahan monster (jual 20 koin), respawn.
- **Penyakit & kebersihan**: bar Bersih, mandi di penginapan; begadang/kotor/
  telat makan bisa flu/demam/sakit perut; Klinik Tabib (berobat/obat), pakaian cuaca.
- **Tani musiman**: toko bibit pasar hanya jual bibit musim berjalan, tanam di
  ladang, panen, jual hasil panen. Ikan sungai juga berganti per musim.
- **Toko sewa**: 3 toko dekat pasar, sewa 80 koin/7 hari, isi rak, atur harga
  sendiri, **edit interior bebas** (geser perabot di grid, tambah tanaman/lampu),
  pelanggan NPC membeli (harga wajar + interior rapi = lebih laku).
- **Rumah pertama**: beli 180 koin di Balai Desa, rumah berdiri di selatan,
  tidur gratis. Panel interaksi semua bangunan (penginapan/guild/pasar/klinik/
  lowongan/balai/toko), HUD bersih + mana + sakit + guild.

## M3 yang baru jalan (desa pemain)
- **Dirikan desa** di lahan timur Desa Awal (150 koin jadi kas awal, nama bebas,
  2 slot desa di wilayah slice ini). Kamu kepala desa: atur **pajak 0-20%**
  (di atas 15% warga pindah pergi), bangun **proyek umum** dari kas: sumur,
  lampu jalan, jalan batu, pos penjaga, pasar tetap, cabang Merchant Guild+gudang.
- **NPC pindah jadi warga** kalau layanan cukup: punya nama/role/uang/kebutuhan
  makan, menempati petak tanah, kerja usaha/penjaga, bayar sewa tanah + pajak,
  belanja makan. Ekonomi berputar server-side (1 siklus = 1 hari ekonomi padat
  60 detik): pasar desa ekspor hasil warga ke Desa Awal, upah dibayar dari kas/
  pemain, belanja masuk kas atau **toko pemain**. Tidak ada uang dari nol di
  dalam desa; inflow hanya bekal warga baru + ekspor.
- **Tanah warga**: pemain lain beli petak 60 koin (masuk kas), bangun **rumah**
  80 atau **toko** 50 di jalan pertokoan desa — warga NPC belanja di toko pemain.
- **Karyawan tetap** dari warga: toko (jual rak ke warga), ladang (panen untukmu),
  penjaga (keamanan desa naik); upah/siklus kamu tentukan, bisa diberhentikan.
- **Cabang Merchant Guild**: proyek gudang membuka **asuransi muatan** (premi
  10% nilai) + **kirim muatan** ikan/panen ke Desa Awal (risiko bandit NPC 25%,
  asuransi mengganti kerugian).
- **Naik Kecamatan**: warga 6+, proyek 4+ termasuk pasar & pos, kas 30+ — bukan
  cuma uang. Terbuka kantor kecamatan, patroli, tabib tetap, kapasitas warga 30.
  Kabupaten→Negara menyusul wilayah berikutnya.
- **Harga musiman**: ikan/panen berubah per musim (Dingin mahal, Panas murah),
  tampil di panel pasar dan dipakai jual + kirim muatan.

## Bukti
- `node test.mjs` → **64 PASS, 0 FAIL** (M1+M2 tetap lulus + M3: dirikan desa,
  nama kembar ditolak, proyek dari kas, pajak, warga NPC datang & ekonomi kas
  terisi, tanah+rumah+toko warga, warga belanja di toko pemain, karyawan tetap
  digaji, cabang guild+asuransi+kirim muatan, naik Kecamatan, save login ulang).
- Screenshot: `screenshot-m3.png` (Desa Runia jadi Kecamatan, warga+petak+proyek);
  `screenshot-m2.png` panel Adventurer Guild malam WIB.

## Belum / jujur
- Belum live publik, belum APK. Gate Redmi 13 (FPS/ping/MB-jam 2 akun) butuh
  server publik/APK wrapper — langkah berikut.
- Panen 45 detik + siklus ekonomi 60 detik (demo slice; balancing final menyusul).
- Baru 2 slot desa pemain di peta slice; Kabupaten/Kota/Provinsi/Negara, dungeon
  pertama, 20 elemen penuh, altar per dewa = milestone berikut.
- Pembagian Khristopher Evan (backend/database/keamanan/frontend) belum audit
  build ini; relay hasil M2 ke mereka sebelum publik.
- Berikutnya M4: dungeon pertama + 20 elemen penuh + altar per dewa, wilayah
  kedua (Kabupaten), server publik/APK wrapper buat gate Redmi 13.
